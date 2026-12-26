import { useEffect, useRef, useState } from "react";
import { ATTRIBUTES } from "../../lib/attributes";
import { playSfx } from "../../lib/audio";
import { CHARMS } from "../../lib/charms";
import { attackFx, type FxEvent, type Side } from "../../lib/combat";
import { HEROES } from "../../lib/heroes";
import { t, td } from "../../lib/i18n";
import { PETS } from "../../lib/pets";
import { wordOf } from "../../lib/letters";
import { other, type Hp, type MatchEvent, type Seat } from "../../lib/pvp/match";
import { TURN_MS, type ClientMessage, type FighterView, type MatchView, type RoomView } from "../../lib/pvp/protocol";
import type { Attribute, Tile } from "../../lib/types";
import { StageBackground } from "../art/Backgrounds";
import { HeroArt } from "../art/heroes";
import { Icon } from "../art/Icons";
import { PetArt } from "../art/Pets";
import { Bleeding, TravelEffects, Floaters, IceBlock, SideEffects, sleep, useBattleFx, windUp } from "../battle/fx";
import { ActorMotion, LiveActor } from "../battle/LiveActor";
import { LetterGrid, WordBar, useLetterKeys } from "../battle/letters";
import { Chip, HpBar, Modal, SoundToggles, clickSfx } from "../ui";
import { Gold } from "../Shop";
import type { Incoming, RoomLink, Settled } from "./useRoom";

/** Scarf color of the opponent when both players picked the same character. */
const ME = { x: 21, y: 62 };
const FOE = { x: 79, y: 62 };

interface Props {
  initial: { seq: number; at: number; view: RoomView };
  link: RoomLink["link"];
  dict: Set<string> | null;
  paused: boolean;
  send: (m: ClientMessage) => void;
  subscribe: RoomLink["subscribe"];
  onLeave: () => void;
  /** Back to the room, to change character or rules before the next match. */
  onRoom: () => void;
  onHelp: () => void;
  /** The last gold match paid out, if any. */
  settled: Settled | null;
}

/**
 * One round. The server already decided everything; this plays it back: each message is queued, its events are
 * animated one by one, and only then does the new state show. Remounted for every round (`key={match.id}`).
 */
export function PvpMatch({ initial, link, dict, paused, send, subscribe, onLeave, onRoom, onHelp, settled }: Props) {
  const [room, setRoom] = useState(initial.view);
  /** Messages up to here came before this match; a payout after it belongs to it. `initial` itself keeps changing. */
  const [startSeq] = useState(initial.seq);
  const match = room.match as MatchView;
  const you = room.you;
  const me = match.fighters[you];
  const foe = match.fighters[other(you)];
  const sideOf = (seat: Seat): Side => (seat === you ? "hero" : "enemy");

  const [log, setLog] = useState(() => {
    if (me.words + foe.words > 0) return ""; // back in a round that was already going
    return match.first === you ? t("You go first. Spell a word!") : t("{name} goes first. One of your tiles got a power-up to make up for it.", { name: foe.nickname });
  });
  const sceneRef = useRef<HTMLDivElement>(null);
  const { anims, floaters, effects, animate, playEvents, aliveRef } = useBattleFx(sceneRef, setLog);
  const [selected, setSelected] = useState<number[]>([]);
  const [invalidPulse, setInvalidPulse] = useState(0);
  /** A word or swap was sent and the server hasn't answered yet. */
  const [pending, setPending] = useState(false);
  const [busy, setBusy] = useState(false);
  const [iced, setIced] = useState<Side | null>(null);
  const [showEnd, setShowEnd] = useState(match.roundWinner !== null);
  const [deadline, setDeadline] = useState(initial.at + match.timeLeft);
  const [now, setNow] = useState(initial.at);
  const [confirm, setConfirm] = useState(false);
  /** Bumps when a pet acts, to replay its pop animation. */
  const [petPop, setPetPop] = useState<Record<Side, number>>({ hero: 0, enemy: 0 });

  /* ------------------------------------------------------------ playing back what the server sends */

  /** Applies one event's outcome before the final state of its message shows. */
  const patchHp = (hp: Hp) =>
    setRoom((r) => r.match && ({ ...r, match: { ...r.match, fighters: r.match.fighters.map((f, i) => ({ ...f, hp: hp[i] })) as MatchView["fighters"] } }) || r);

  const wordFx = (e: Extract<MatchEvent, { type: "word" }>, view: MatchView): FxEvent[] => {
    const by = sideOf(e.by);
    const target = sideOf(other(e.by));
    const fx: FxEvent[] = [];
    const float = (side: Side, text: string, tone: Extract<FxEvent, { type: "float" }>["tone"]) => fx.push({ type: "float", target: side, text, tone });
    const sound = (name: Extract<FxEvent, { type: "sfx" }>["name"]) => fx.push({ type: "sfx", name });
    const stack = (n?: number) => (n && n > 1 ? ` ×${n}` : "");
    const who = view.fighters[e.by].nickname;
    const word = e.word.toUpperCase();

    float(by, word, "info");
    if (e.passive) {
      float(by, t("Passive: {name}", { name: td(ATTRIBUTES[e.passive].name) }), "charm");
      sound("charm");
    }
    for (const id of e.charms) {
      float(by, td(CHARMS[id].name), "charm");
      sound("charm");
    }
    for (const id of e.guards) {
      float(target, td(CHARMS[id].name), "charm");
      sound("charm");
    }
    if (e.dodged) {
      fx.push({ type: "anim", actor: target, anim: "dodge" });
      float(target, t("Dodged!"), "info");
      sound("dodge");
      fx.push({ type: "log", text: by === "hero" ? t("{name} dodges your {word}!", { name: view.fighters[other(e.by)].nickname, word }) : t("You dodge {word}!", { word }) });
    } else {
      // A word on an already shattered target pierces it, like one that shatters it now.
      const shattered = !!e.attrs.shatter || (shownRef.current.match?.fighters[other(e.by)].shatter ?? 0) > 0;
      const hit = attackFx(by, target, { crit: e.crit, double: !!e.attrs.double, pierce: shattered, poison: e.poisoned > 0, freeze: e.freeze === "frozen" });
      // A plain hit on you sounds like being hurt.
      fx.push(...hit.map((x) => (x.type === "sfx" && x.name === "hit" && by === "enemy" ? { ...x, name: "playerHurt" as const } : x)));
      fx.push({ type: "anim", actor: target, anim: "hurt" });
      float(target, e.crit ? `${e.damage}!` : `${e.damage}`, e.crit ? "crit" : "damage");
      if (e.shielded) float(target, t("Shielded"), "info");
      if (e.attrs.shatter) {
        float(target, t("Armor shattered") + stack(e.attrs.shatter), "info");
        sound("shatter");
      }
      if (e.poisoned) {
        float(target, t("Poisoned {n} turns", { n: e.poisoned }), "poison");
        sound("poison");
      }
      if (e.freeze) {
        float(target, e.freeze === "frozen" ? t("Frozen") : t("Resists freeze"), "freeze");
        if (e.freeze === "frozen") sound("freeze");
      }
      if (e.healed > 0) {
        fx.push({ type: "fx", fx: "drain", from: target, target: by }, { type: "anim", actor: by, anim: "heal" });
        float(by, `+${e.healed}`, "heal");
        sound("lifesteal");
      }
      if (e.reflected > 0) {
        fx.push({ type: "fx", fx: "slash", target: by }, { type: "anim", actor: by, anim: "hurt" });
        float(by, `${e.reflected}`, "damage");
      }
      const extra = [e.crit && t("critical!"), e.attrs.double && t("damage ×{n}", { n: 2 ** e.attrs.double })].filter(Boolean).join(", ");
      fx.push({ type: "log", text: t("{name}: {word} hits for {damage}{extra}.", { name: by === "hero" ? t("You") : who, word, damage: e.damage, extra: extra && ` (${extra})` }) });
    }
    if (e.dodgeGained) float(by, e.dodgeGained > 1 ? t("+{n} dodges", { n: e.dodgeGained }) : t("Dodge ready"), "info");
    return fx;
  };

  const playEvent = async (e: MatchEvent, next: RoomView) => {
    const view = next.match as MatchView;
    if (e.type === "word") {
      const by = sideOf(e.by);
      playEvents([{ type: "anim", actor: by, anim: "attack" }]);
      await windUp(aliveRef);
      if (!aliveRef.current) return;
      patchHp(e.hp);
      if (by === "hero") {
        // New letters right away, so the next word can be planned during the opponent's turn.
        setRoom((r) => (r.match ? { ...r, match: { ...r.match, board: view.board } } : r));
        setSelected([]);
      }
      if (e.freeze === "frozen") setIced(sideOf(other(e.by)));
      playEvents(wordFx(e, view));
      await sleep(750);
    } else if (e.type === "poison") {
      const target = sideOf(e.target);
      patchHp(e.hp);
      playEvents([
        { type: "float", target, text: `${e.damage}`, tone: "poison" },
        { type: "anim", actor: target, anim: "hurt" },
        { type: "sfx", name: "poisonTick" },
        ...(e.hp[e.target] <= 0 ? [{ type: "log" as const, text: t("{name} succumbs to poison!", { name: view.fighters[e.target].nickname }) }] : []),
      ]);
      await sleep(550);
    } else if (e.type === "charm") {
      const side = sideOf(e.by);
      patchHp(e.hp);
      playEvents([
        { type: "float", target: side, text: td(CHARMS[e.charm].name), tone: "charm" },
        ...(e.healed > 0
          ? [
              { type: "fx" as const, fx: "heal" as const, target: side },
              { type: "float" as const, target: side, text: `+${e.healed}`, tone: "heal" as const },
              { type: "sfx" as const, name: "heal" as const },
            ]
          : [{ type: "sfx" as const, name: "purify" as const }]),
      ]);
      await sleep(550);
    } else if (e.type === "pet") {
      const side = sideOf(e.by);
      const foeSide = sideOf(other(e.by));
      const pet = PETS[e.pet];
      const who = e.by === you ? t("Your {pet}", { pet: pet.name }) : t("{name}'s {pet}", { name: view.fighters[e.by].nickname, pet: pet.name });
      patchHp(e.hp);
      setPetPop((k) => ({ ...k, [side]: k[side] + 1 }));
      if (e.pet === "sparky") {
        playEvents([
          { type: "sfx", name: "fire" },
          { type: "fx", fx: "slash", target: foeSide, slash: { crit: true } },
          { type: "anim", actor: foeSide, anim: "hurt" },
          { type: "float", target: foeSide, text: `${e.damage}`, tone: "crit" },
          ...(e.burn ? [{ type: "float" as const, target: foeSide, text: t("Burning"), tone: "poison" as const }] : []),
          { type: "log", text: t("{who}: {skill} for {n} damage.", { who, skill: td(pet.skill), n: e.damage }) },
        ]);
      } else if (e.pet === "pocket") {
        playEvents([
          { type: "sfx", name: "item" },
          { type: "float", target: side, text: t("+{n} power-ups", { n: e.enchanted }), tone: "info" },
          { type: "log", text: t("{who} enchants {n} letter(s).", { who, n: e.enchanted }) },
        ]);
      } else {
        playEvents([
          { type: "sfx", name: "shield" },
          { type: "anim", actor: side, anim: "heal" },
          { type: "float", target: side, text: t("Shield {n}%", { n: Math.round(e.shield * 100) }), tone: "info" },
          { type: "log", text: t("{who}: {skill}.", { who, skill: td(pet.skill) }) },
        ]);
      }
      await sleep(700);
    } else if (e.type === "skip") {
      const target = sideOf(e.target);
      const name = view.fighters[e.target].nickname;
      playEvents([
        { type: "float", target, text: e.reason === "frozen" ? t("Frozen solid") : t("Time's up!"), tone: e.reason === "frozen" ? "freeze" : "bad" },
        { type: "log", text: e.reason === "frozen" ? t("{name} is frozen and loses its turn.", { name }) : t("{name} ran out of time.", { name }) },
      ]);
      await sleep(700);
      setIced(null);
    } else if (e.type === "swap") {
      const by = sideOf(e.by);
      playEvents([
        { type: "sfx", name: "scramble" },
        { type: "float", target: by, text: t("New letters"), tone: "info" },
        { type: "log", text: by === "hero" ? t("You trade your turn for new letters.") : t("{name} trades a turn for new letters.", { name: view.fighters[e.by].nickname }) },
      ]);
      await sleep(500);
    } else {
      playEvents([{ type: "sfx", name: "scramble" }, { type: "log", text: t("No words were possible, so the free letters reshuffled.") }]);
      await sleep(400);
    }
  };

  const finishRound = async (view: RoomView) => {
    const m = view.match as MatchView;
    const won = m.roundWinner === view.you;
    if (m.roundEnd === "ko") animate(won ? "enemy" : "hero", "die");
    playSfx(won ? "victory" : "defeat");
    await sleep(m.roundEnd === "ko" ? 1_000 : 300);
    if (aliveRef.current) setShowEnd(true);
  };

  const playMessage = async (m: Incoming) => {
    if (m.type === "error") {
      setPending(false);
      if (m.error === "notYourTurn") return;
      playSfx("invalid");
      setInvalidPulse((k) => k + 1);
      setLog(m.error === "short" ? t("Words need at least 3 letters.") : m.error === "unknown" ? t("That word isn't in the dictionary.") : t("Something went wrong. Try again."));
      return;
    }
    // The next round, or a new match: this screen is about to be replaced.
    if (m.room.match?.id !== match.id) return;
    const wasOver = shownRef.current.match?.roundWinner !== null;
    const wasMyTurn = shownRef.current.match?.turn === you;
    if (m.events.length) {
      setPending(false);
      setBusy(true);
      for (const e of m.events) {
        await playEvent(e, m.room);
        if (!aliveRef.current) return;
      }
      setBusy(false);
    }
    shownRef.current = m.room;
    setRoom(m.room);
    setDeadline(m.at + m.room.match.timeLeft);
    const board = new Set(m.room.match.board.map((tile) => tile.id));
    setSelected((ids) => ids.filter((id) => board.has(id)));
    if (m.room.match.roundWinner !== null) {
      if (!wasOver) await finishRound(m.room);
    } else if (m.events.length && m.room.match.turn === you && (!wasMyTurn || m.events.length > 1)) {
      playSfx("item");
    }
  };

  const shownRef = useRef(initial.view);
  const queueRef = useRef<Incoming[]>([]);
  const runningRef = useRef(false);
  const playRef = useRef(playMessage);
  useEffect(() => {
    playRef.current = playMessage;
  });
  useEffect(() => {
    const run = async () => {
      if (runningRef.current) return;
      runningRef.current = true;
      while (queueRef.current.length && aliveRef.current) await playRef.current(queueRef.current.shift() as Incoming);
      runningRef.current = false;
    };
    return subscribe(initial.seq, (m) => {
      queueRef.current.push(m);
      void run();
    });
    // Once per round; `initial` is where this round's messages start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subscribe]);

  // The "ready" button sits at the bottom of the room screen, so the page may still be scrolled down.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* ------------------------------------------------------------ clock */

  const playing = room.phase === "playing" && match.roundWinner === null;
  const myTurn = playing && match.turn === you;
  const canAct = myTurn && !busy && !pending && link === "online";
  const secondsLeft = Math.max(0, Math.ceil((deadline - now) / 1000));
  useEffect(() => {
    let last = -1;
    const id = setInterval(() => {
      const at = Date.now();
      setNow(at);
      const left = Math.ceil((deadline - at) / 1000);
      if (myTurn && left !== last && left <= 5 && left > 0) playSfx("tick");
      last = left;
    }, 200);
    return () => clearInterval(id);
  }, [deadline, myTurn]);

  /* ------------------------------------------------------------ spelling */

  const tiles = selected.map((id) => match.board.find((tile) => tile.id === id)).filter((tile): tile is Tile => !!tile);
  const word = wordOf(tiles);
  const valid = word.length >= 3 && !!dict?.has(word);
  const locked = !playing;

  const toggle = (tile: Tile) => {
    if (locked || pending) return;
    const picked = selected.includes(tile.id);
    playSfx(picked ? "deselect" : "select");
    setSelected(picked ? selected.filter((id) => id !== tile.id) : [...selected, tile.id]);
  };
  const keep = (ids: number[]) => {
    if (pending || !selected.length) return;
    playSfx("deselect");
    setSelected(ids);
  };
  const attack = () => {
    if (!canAct) {
      if (playing && !myTurn) setLog(t("Wait for your turn. You can already pick your letters."));
      return;
    }
    if (word.length < 3 || (dict && !valid)) {
      playSfx("invalid");
      setInvalidPulse((k) => k + 1);
      setLog(word.length < 3 ? t("Words need at least 3 letters.") : t("\"{word}\" isn't in the dictionary.", { word: word.toUpperCase() }));
      return;
    }
    playSfx("attack");
    setPending(true);
    send({ type: "word", tiles: tiles.map((tile) => tile.id) });
  };
  const swap = () => {
    if (!canAct) return;
    setPending(true);
    send({ type: "swap" });
  };
  useLetterKeys({
    board: () => match.board,
    selected: () => selected,
    paused: () => paused || confirm || showEnd,
    onToggle: toggle,
    onAttack: attack,
    onRemoveLast: () => keep(selected.slice(0, -1)),
    onClear: () => keep([]),
  });

  // A reconnect means the answer to the last move may have been lost.
  useEffect(() => {
    if (link !== "online") setPending(false);
  }, [link]);

  const foePlayer = room.players[other(you)];
  const twin = me.hero === foe.hero;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-2 px-3 pb-4 pt-2">
      <div className="flex items-center justify-between gap-2">
        <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 text-sm" onClick={() => { clickSfx(); setConfirm(true); }} disabled={showEnd}>{t("Leave")}</button>
        <div className="min-w-0 text-center">
          <div className="text-xs font-bold uppercase tracking-wider opacity-70">
            {room.bestOf === 1 ? t("Duel") : t("Round {n} · {a}–{b}", { n: match.round, a: match.wins[you], b: match.wins[other(you)] })}
          </div>
          <div className={`truncate text-sm font-black ${myTurn ? "text-amber-300" : ""}`} aria-live="polite">
            {!playing ? t("Round over") : myTurn ? t("Your turn") : t("{name}'s turn", { name: foe.nickname })}
          </div>
        </div>
        <div className="flex gap-1.5">
          <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 font-black" onClick={onHelp} aria-label={t("How to play")}>?</button>
          <SoundToggles />
        </div>
      </div>

      <div className="flex items-center gap-2" aria-hidden={!playing}>
        <div className="wb-timer flex-1" data-danger={myTurn && secondsLeft <= 5} role="timer" aria-label={t("{n} seconds left in this turn", { n: secondsLeft })}>
          <span style={{ width: playing ? `${Math.min(100, ((deadline - now) / TURN_MS) * 100)}%` : "0%", ...(myTurn ? {} : { background: "#94a3b8" }) }} />
        </div>
        <span className="w-7 text-right text-xs font-black tabular-nums">{playing ? `${Math.min(TURN_MS / 1000, secondsLeft)}s` : ""}</span>
      </div>

      <div ref={sceneRef} className="relative aspect-[16/9] max-h-[30dvh] w-full overflow-hidden rounded-2xl border-[3px] border-[#2b1d14]">
        <div className="absolute inset-0"><StageBackground stage={match.stage} /></div>
        <FighterHud fighter={me} side="hero" active={myTurn} />
        <FighterHud fighter={foe} side="enemy" active={playing && !myTurn} />

        {([["hero", me], ["enemy", foe]] as const).map(([side, f]) => (
          <div key={side} className={`wb-actor absolute bottom-[3%] aspect-square h-[64%] ${side === "hero" ? "left-[3%]" : "wb-actor-enemy right-[3%]"}`}>
            <div className={f.poison ? "wb-poisoned" : undefined}>
              <ActorMotion anim={anims[side]}>
                <div className={side === "enemy" ? "-scale-x-100" : undefined}>
                  <LiveActor file={`hero/${f.hero}${side === "enemy" && twin ? "-twin" : ""}`} anim={anims[side]} still={iced === side}>
                    <HeroArt id={f.hero} twin={side === "enemy" && twin} />
                  </LiveActor>
                </div>
              </ActorMotion>
            </div>
            {f.shatter > 0 && <Bleeding />}
            {iced === side && f.hp > 0 && <IceBlock />}
            <SideEffects effects={effects} side={side} />
          </div>
        ))}
        {([["hero", me], ["enemy", foe]] as const).map(([side, f]) =>
          f.pet ? (
            <div
              key={`pet-${side}`}
              className={`wb-actor absolute bottom-[3%] aspect-square h-[26%] ${side === "hero" ? "left-[30%]" : "right-[30%] -scale-x-100"} ${f.pet.id === "sparky" ? "wb-floating" : ""}`}
              title={`${PETS[f.pet.id].name} Lv ${f.pet.level}`}
            >
              <ActorMotion anim={{ name: petPop[side] ? "cast" : null, id: petPop[side] }}>
                <LiveActor file={`pet/${f.pet.id}`} anim={{ name: petPop[side] ? "cast" : null, id: petPop[side] }}><PetArt id={f.pet.id} /></LiveActor>
              </ActorMotion>
            </div>
          ) : null,
        )}

        <TravelEffects effects={effects} hero={ME} enemy={FOE} />
        <Floaters floaters={floaters} />

        {initial.view.match?.roundWinner === null && (
          <div className="wb-banner pointer-events-none absolute inset-0 z-30 grid place-items-center">
            <div className="max-w-[90%] rounded-xl bg-black/60 px-5 py-2 text-center">
              <div className="text-xs font-black uppercase tracking-[0.3em] text-amber-300">{room.bestOf === 1 ? t("Duel") : t("Round {n}", { n: match.round })}</div>
              <div className="wb-display truncate text-2xl">{me.nickname} vs {foe.nickname}</div>
            </div>
          </div>
        )}

        {playing && (link !== "online" || (foePlayer && !foePlayer.connected)) && (
          <div role="status" className="absolute inset-x-0 bottom-0 z-30 bg-red-700/90 px-2 py-1 text-center text-xs font-black text-white">
            {link !== "online" ? t("Connection lost. Reconnecting…") : t("{name} lost connection and has 30 seconds to come back.", { name: foe.nickname })}
          </div>
        )}
      </div>

      <p className="flex min-h-[2.6em] items-center justify-center text-center text-xs leading-snug opacity-85" aria-live="polite">{log}</p>
      <WordBar tiles={tiles} valid={valid} invalidPulse={invalidPulse} onRemove={toggle} />
      <LetterGrid board={match.board} selected={selected} locked={locked} onToggle={toggle} />

      <div className="mt-1 grid grid-cols-[1fr_1fr_2fr] gap-2">
        <button type="button" className="wb-btn" onClick={() => keep([])} disabled={!selected.length || pending}>{t("Clear")}</button>
        <button type="button" className="wb-btn !px-2 text-sm leading-tight" onClick={swap} disabled={!canAct} title={t("Skip this turn and get 16 new letters. Power-up tiles keep their power.")}>
          <Icon name="swap" className="h-4 w-4 shrink-0" /> {t("Swap")}
        </button>
        <button type="button" className={`wb-btn wb-btn-primary text-lg ${valid && canAct ? "wb-pulse" : ""}`} onClick={attack} disabled={!canAct || word.length < 3}>
          {myTurn || !playing ? t("Attack!") : t("Wait…")}
        </button>
      </div>
      <p className="text-center text-[0.7rem] opacity-60">{t("Only you can see these letters. Swap trades your turn for new ones.")}</p>

      {showEnd && <RoundEndModal room={room} secondsLeft={secondsLeft} send={send} onLeave={onLeave} onRoom={onRoom} settled={settled && settled.seq > startSeq ? settled : null} />}

      {confirm && !showEnd && (
        <Modal onClose={() => setConfirm(false)}>
          <h2 className="text-xl font-black">{t("Leave the match?")}</h2>
          <p className="mt-2 text-sm">{t("{name} wins if you leave now.", { name: foe.nickname })}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className="wb-btn" onClick={() => setConfirm(false)}>{t("Stay")}</button>
            <button type="button" className="wb-btn wb-btn-danger" onClick={onLeave}>{t("Leave")}</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function FighterHud({ fighter: f, side, active }: { fighter: FighterView; side: Side; active: boolean }) {
  const hero = HEROES[f.hero];
  const chip = (attr: Attribute, text: string, title: string) => <Chip color={ATTRIBUTES[attr].color} icon={attr} title={title}>{text}</Chip>;
  return (
    <div className={`absolute top-2 z-10 w-[44%] rounded-xl bg-black/50 p-1.5 ${side === "hero" ? "left-2" : "right-2"} ${active ? "outline outline-2 outline-amber-300" : ""}`} data-testid={`hud-${side}`}>
      <div className="flex items-center justify-between gap-1 text-[0.7rem] font-black">
        <span className="truncate">{f.nickname}</span>
        <span>{f.hp}/{f.maxHp}</span>
      </div>
      <HpBar hp={f.hp} max={f.maxHp} color={side === "hero" ? undefined : "#ef5a4c"} />
      <div className={`mt-1 flex flex-wrap gap-1 ${side === "hero" ? "" : "justify-end"}`}>
        {hero.armor > 0 && (
          <Chip color={f.shatter > 0 ? "#6b7280" : "#64748b"} icon="shield" title={t("Armor reduces word damage")}>
            {f.shatter > 0 ? <s>{Math.round(hero.armor * 100)}%</s> : `${Math.round(hero.armor * 100)}%`}
          </Chip>
        )}
        {f.poison && chip("poison", `${f.poison.perTurn}×${f.poison.turns}`, t("Poisoned"))}
        {f.shatter > 0 && chip("shatter", `${f.shatter}`, t("Armor shattered: +{n}% damage for {turns} turn(s)", { n: f.shatterStacks * 25, turns: f.shatter }))}
        {f.dodge > 0 && chip("dodge", `${f.dodge}`, t("Dodge charges"))}
        {f.shield && (
          <Chip color="#ec4899" icon="shield" title={t("Shield: blocks {n}% of word damage", { n: Math.round(f.shield.value * 100) })}>
            {Math.round(f.shield.value * 100)}%
          </Chip>
        )}
      </div>
    </div>
  );
}

function RoundEndModal({ room, secondsLeft, send, onLeave, onRoom, settled }: {
  room: RoomView;
  secondsLeft: number;
  send: (m: ClientMessage) => void;
  onLeave: () => void;
  onRoom: () => void;
  settled: Settled | null;
}) {
  const match = room.match as MatchView;
  const foeSeat = other(room.you);
  const foeName = match.fighters[foeSeat].nickname;
  const foe = room.players[foeSeat];
  const me = room.players[room.you];
  const won = match.roundWinner === room.you;
  const final = match.winner !== null;
  const reason = {
    ko: null,
    left: won ? t("{name} left the match.", { name: foeName }) : null,
    disconnected: won ? t("{name} lost connection and didn't come back in time.", { name: foeName }) : t("You were disconnected for too long."),
    idle: won ? t("{name} missed three turns in a row.", { name: foeName }) : t("You missed three turns in a row."),
  }[match.roundEnd ?? "ko"];
  const stats = [
    [t("Words spelled"), (f: FighterView) => f.words],
    [t("Longest word"), (f: FighterView) => f.longestWord.toUpperCase() || "–"],
    [t("Biggest hit"), (f: FighterView) => f.biggestHit],
  ] as const;

  return (
    <Modal>
      <h2 className={`wb-display text-center text-3xl ${won ? "text-amber-400" : "text-red-500"}`}>
        {final ? (won ? t("You win!") : t("You lose")) : won ? t("Round {n} is yours!", { n: match.round }) : t("{name} takes round {n}", { name: foeName, n: match.round })}
      </h2>
      {reason && <p className="mt-1 text-center text-sm">{reason}</p>}
      {room.bestOf > 1 && <p className="mt-1 text-center text-2xl font-black tabular-nums" aria-label={t("Score")}>{match.wins[room.you]} – {match.wins[foeSeat]}</p>}
      {final && settled && (
        <div className={`mt-2 flex items-center justify-center gap-2 rounded-xl p-2 text-sm font-black ${settled.won ? "bg-amber-100 text-amber-900" : "bg-red-100 text-red-800"}`} role="status">
          {settled.won ? t("You win {n} gold!", { n: settled.bet * 2 }) : t("You lose your {n} gold bet.", { n: settled.bet })}
          {settled.gold !== null ? <span className="text-xs opacity-75">({t("now")} <Gold amount={settled.gold} />)</span> : <span className="text-xs">{t("The account couldn't be updated.")}</span>}
        </div>
      )}

      <table className="mt-3 w-full table-fixed rounded-xl bg-black/5 text-center text-sm">
        <thead>
          <tr className="text-xs">
            <th className="truncate p-2 font-black">{t("You")}</th>
            <th aria-label={t("This round")} />
            <th className="truncate p-2 font-black">{foeName}</th>
          </tr>
        </thead>
        <tbody>
          {stats.map(([label, pick]) => (
            <tr key={label}>
              <td className="truncate px-1 pb-2 font-black">{pick(match.fighters[room.you])}</td>
              <td className="px-1 pb-2 text-[0.7rem] leading-tight opacity-60">{label}</td>
              <td className="truncate px-1 pb-2 font-black">{pick(match.fighters[foeSeat])}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {!final ? (
        <p className="mt-4 text-center text-sm font-bold" role="timer">{t("Next round in {n}…", { n: secondsLeft })}</p>
      ) : foe ? (
        <div className="mt-4 flex flex-col gap-2">
          <button type="button" className="wb-btn wb-btn-primary py-3 text-lg" disabled={me?.ready || !foe.connected} onClick={() => { clickSfx(); send({ type: "ready", ready: true }); }}>
            {me?.ready ? t("Waiting for {name}…", { name: foeName }) : t("Rematch")}
          </button>
          {foe.ready && !me?.ready && <p className="text-center text-xs font-bold text-green-700">{t("{name} wants a rematch!", { name: foeName })}</p>}
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className="wb-btn text-sm" onClick={() => { clickSfx(); send({ type: "ready", ready: false }); onRoom(); }}>{t("Change character")}</button>
            <button type="button" className="wb-btn text-sm" onClick={onLeave}>{t("Leave")}</button>
          </div>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-2">
          <button type="button" className="wb-btn text-sm" onClick={onLeave}>{t("Leave")}</button>
          <button type="button" className="wb-btn wb-btn-primary text-sm" onClick={() => { clickSfx(); onRoom(); }}>{t("Back to the room")}</button>
        </div>
      )}
    </Modal>
  );
}
