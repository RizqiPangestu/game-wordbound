import { useState, type ReactNode } from "react";
import type { Session } from "../../lib/account";
import { equippedCharms } from "../../lib/charms";
import { HEROES, heroStats } from "../../lib/heroes";
import { LANGS, getLang, t, td, type TextKey } from "../../lib/i18n";
import { PETS, activePet } from "../../lib/pets";
import type { AdventureStats, Loadout } from "../../lib/pvp/match";
import { BET_OPTIONS, CODE_LENGTH, MAX_NICKNAME, PROTOCOL, cleanCode, cleanNickname, type BestOf, type ClientMessage, type PlayerView, type PvpError, type RoomView } from "../../lib/pvp/protocol";
import { invitedRoom, inviteLink, loadProfile, saveProfile } from "../../lib/pvp/storage";
import type { HeroId, Lang, RunState } from "../../lib/types";
import { CharmBadge } from "../Bag";
import { HeroArt } from "../art/heroes";
import { Icon } from "../art/Icons";
import { PetArt } from "../art/Pets";
import { HeroPicker } from "../HeroPicker";
import { Gold } from "../Shop";
import { SoundToggles, clickSfx } from "../ui";
import type { Link, Problem } from "./useRoom";

const PROBLEM_TEXT: Record<Problem, TextKey> = {
  noRoom: "No room has that code. Check it with your friend: rooms close when everyone leaves.",
  roomFull: "That room already has two players.",
  serverFull: "The server is full right now. Try again in a few minutes.",
  version: "This page is out of date. Refresh it and try again.",
  unreachable: "Couldn't reach the server. Check your connection and try again.",
  lost: "You were disconnected for too long, so the match is over.",
  idle: "The room closed because nobody did anything for a while.",
  restart: "The server restarted, so the room closed. Sorry! Create a new one to keep playing.",
  replaced: "You opened this match in another tab, so it continues there.",
  badRequest: "Something went wrong. Try again.",
  short: "Something went wrong. Try again.",
  unknown: "Something went wrong. Try again.",
  tiles: "Something went wrong. Try again.",
  notYourTurn: "Something went wrong. Try again.",
  account: "Your login didn't work here. Go back to the title, log in again, and retry.",
  bet: "A gold match needs both players logged in, each with enough gold for the bet.",
};

function Choice({ active, disabled, onClick, children }: { active: boolean; disabled?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      disabled={disabled}
      onClick={() => { clickSfx(); onClick(); }}
      className={`flex-1 rounded-xl border-[3px] px-2 py-2 text-sm font-black disabled:cursor-default ${active ? "border-[#2b1d14] bg-amber-200" : "border-[#2b1d14]/25 bg-black/5 disabled:opacity-40"}`}
    >
      {children}
    </button>
  );
}

function BestOfChoice({ value, disabled, onPick }: { value: BestOf; disabled?: boolean; onPick: (v: BestOf) => void }) {
  return (
    <div className="flex gap-2" role="radiogroup" aria-label={t("Match length")}>
      <Choice active={value === 1} disabled={disabled} onClick={() => onPick(1)}>{t("1 round")}</Choice>
      <Choice active={value === 3} disabled={disabled} onClick={() => onPick(3)}>{t("Best of 3")}</Choice>
    </div>
  );
}

/** A run's stats, as a loadout carries them. */
const statsOf = (run: RunState): AdventureStats => ({ level: run.level, maxHp: run.maxHp, power: run.power, armor: run.armor, crit: run.crit, luck: run.luck });

/** A logged-in player's level and stats, with their hero's own on top, like on the adventure map. */
function StatsRow({ hero, stats, center }: { hero: HeroId; stats: AdventureStats; center: boolean }) {
  const s = heroStats({ hero, ...stats });
  return (
    <span className={`flex w-full flex-wrap gap-x-2 text-[0.65rem] font-bold ${center ? "justify-center" : ""}`}>
      <span>Lv {stats.level}</span>
      <span>{stats.maxHp} HP</span>
      <span title={t("Word damage multiplier")}>{t("Power")} ×{s.power.toFixed(2)}</span>
      <span title={t("Enemy damage blocked")}>{t("Armor")} {Math.round(s.armor * 100)}%</span>
      <span title={t("Extra critical-hit chance")}>{t("Crit")} +{Math.round(s.crit * 100)}%</span>
    </span>
  );
}

/** The stats, charms and pet a player brings, as small badges. */
function LoadoutRow({ hero, loadout, center = false, className = "" }: { hero: HeroId; loadout: Loadout; center?: boolean; className?: string }) {
  if (!loadout.charms.length && !loadout.pet && !loadout.stats) return null;
  return (
    <span className={`flex flex-wrap items-center gap-1 ${center ? "justify-center" : ""} ${className}`}>
      {loadout.stats && <StatsRow hero={hero} stats={loadout.stats} center={center} />}
      {loadout.charms.map((c) => <CharmBadge key={c.id} id={c.id} rank={c.rank} size="sm" />)}
      {loadout.pet && (
        <span className="flex items-center gap-0.5 text-[0.65rem] font-black" title={`${PETS[loadout.pet.id].name} Lv ${loadout.pet.level}`}>
          <span className="w-7"><PetArt id={loadout.pet.id} /></span>Lv {loadout.pet.level}
        </span>
      )}
    </span>
  );
}

/** Nickname and character, then create a room or join one. */
export function PvpHome({ link, problem, account, onEnter, onBack, onHelp }: {
  link: Link;
  problem: Problem | null;
  account: { session: Session; run: RunState } | null;
  onEnter: (hello: Extract<ClientMessage, { type: "create" | "join" }>) => void;
  onBack: () => void;
  onHelp: () => void;
}) {
  const [profile, setProfile] = useState(() => {
    const saved = loadProfile();
    return saved.nickname || !account ? saved : { ...saved, nickname: account.session.username };
  });
  const auth = account ? { username: account.session.username, token: account.session.token } : null;
  const [code, setCode] = useState(invitedRoom);
  const [lang, setRoomLang] = useState<Lang>(getLang());
  const [bestOf, setBestOf] = useState<BestOf>(1);
  const [invited] = useState(() => code.length === CODE_LENGTH);
  const nickname = cleanNickname(profile.nickname);
  const busy = link !== "offline";

  const enter = (hello: Extract<ClientMessage, { type: "create" | "join" }>) => {
    clickSfx();
    saveProfile({ nickname, hero: profile.hero });
    onEnter(hello);
  };
  /** Logged in, the adventure's hero fights; guests pick one. */
  const hero = account ? account.run.hero : profile.hero;
  const create = () => enter({ type: "create", v: PROTOCOL, nickname, hero, lang, bestOf, auth });
  const join = () => enter({ type: "join", v: PROTOCOL, nickname, hero, code, auth });

  const joinPanel = (
    <form
      key="join"
      className="wb-panel flex flex-col gap-2 p-3"
      onSubmit={(e) => {
        e.preventDefault();
        if (nickname && code.length === CODE_LENGTH && !busy) join();
      }}
    >
      <h3 className="text-lg font-black">{invited ? t("You're invited!") : t("Join a friend")}</h3>
      <div className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(cleanCode(e.target.value))}
          placeholder={t("Room code")}
          aria-label={t("Room code")}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          className="min-w-0 flex-1 rounded-xl border-[3px] border-[#2b1d14] bg-white px-3 py-2 text-center text-xl font-black uppercase tracking-[0.25em] text-[#2b1d14] placeholder:text-sm placeholder:font-bold placeholder:normal-case placeholder:tracking-normal"
        />
        <button type="submit" className={`wb-btn ${invited ? "wb-btn-primary" : ""}`} disabled={busy || !nickname || code.length !== CODE_LENGTH}>{t("Join")}</button>
      </div>
    </form>
  );

  const createPanel = (
    <div key="create" className="wb-panel flex flex-col gap-2 p-3">
      <h3 className="text-lg font-black">{t("Create a room")}</h3>
      <div className="flex gap-2" role="radiogroup" aria-label="Language / Bahasa">
        {LANGS.map((l) => <Choice key={l.id} active={lang === l.id} onClick={() => setRoomLang(l.id)}>{l.name}</Choice>)}
      </div>
      <BestOfChoice value={bestOf} onPick={setBestOf} />
      <button type="button" className={`wb-btn ${invited ? "" : "wb-btn-primary"} py-3 text-lg`} disabled={busy || !nickname} onClick={create}>{t("Create room")}</button>
      <p className="text-center text-xs opacity-70">{t("You get a code to send to a friend. Both of you play in the room's language.")}</p>
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 px-3 pb-8 pt-3">
      <div className="flex items-center justify-between">
        <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 text-sm" onClick={() => { clickSfx(); onBack(); }}>{t("Title")}</button>
        <div className="flex gap-1.5">
          <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 font-black" onClick={onHelp} aria-label={t("How to play")}>?</button>
          <SoundToggles />
        </div>
      </div>
      <div className="text-center">
        <h2 className="wb-display text-3xl text-amber-300">{t("Duel a friend")}</h2>
        <p className="text-sm opacity-85">{t("Two players, one word each in turn. Last one standing wins.")}</p>
      </div>

      {problem && <p role="alert" className="rounded-xl bg-red-100 p-3 text-center text-sm font-bold text-red-800">{t(PROBLEM_TEXT[problem])}</p>}

      <label className="wb-panel flex items-center gap-3 p-3 text-sm font-black">
        <span className="shrink-0">{t("Your name")}</span>
        <input
          value={profile.nickname}
          onChange={(e) => setProfile({ ...profile, nickname: e.target.value })}
          maxLength={MAX_NICKNAME}
          placeholder={t("Nickname")}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-xl border-[3px] border-[#2b1d14] bg-white px-3 py-2 text-base font-bold text-[#2b1d14]"
        />
      </label>
      {!account && <HeroPicker picked={profile.hero} onPick={(hero) => setProfile({ ...profile, hero })} />}
      <div className="wb-panel flex flex-col gap-1 p-3 text-sm">
        {account ? (
          <>
            <div className="flex items-center gap-2 font-black">
              <span className="w-10 shrink-0"><HeroArt id={account.run.hero} /></span>
              <span className="min-w-0 flex-1">
                {t("Playing as {name}", { name: account.session.username })}
                <span className="block text-xs font-bold opacity-75">{t("{hero}, your adventure's hero", { hero: HEROES[account.run.hero].name })}</span>
              </span>
              <Gold amount={account.run.gold} />
            </div>
            <LoadoutRow hero={account.run.hero} loadout={{ charms: equippedCharms(account.run), pet: activePet(account.run), stats: statsOf(account.run) }} />
            <p className="text-xs opacity-75">{t("Your hero, stats, equipped charms and pet come along; items stay behind. Change charms and pet in the Bag on the adventure map.")}</p>
          </>
        ) : (
          <p className="text-xs opacity-80">{t("Playing as a guest: pick any hero. Log in on the title screen to bring your own hero, stats, charms and pet, and to play for gold.")}</p>
        )}
      </div>

      {!nickname && <p className="text-center text-xs opacity-70">{t("Type a name to continue.")}</p>}
      {busy && (
        <p role="status" className="text-center text-sm font-bold text-amber-200">
          {link === "waking" ? t("Waking up the server. The first match of the day can take some seconds…") : t("Connecting…")}
        </p>
      )}
      {invited ? [joinPanel, createPanel] : [createPanel, joinPanel]}
    </div>
  );
}

function PlayerCard({ player, you, host }: { player: PlayerView | null; you: boolean; host: boolean }) {
  if (!player) {
    return (
      <div className="grid min-h-44 place-items-center rounded-2xl border-[3px] border-dashed border-white/40 p-3 text-center text-sm opacity-80">
        {t("Waiting for your friend…")}
      </div>
    );
  }
  return (
    <div className="wb-panel flex min-h-44 flex-col items-center p-3 text-center">
      <div className={`wb-actor w-24 ${you ? "" : "-scale-x-100"} ${player.connected ? "" : "opacity-40"}`}><HeroArt id={player.hero} /></div>
      <div className="mt-1 max-w-full truncate text-lg font-black">{player.nickname}</div>
      <div className="text-[0.7rem] font-bold opacity-60">
        {[you && t("You"), host && t("Host"), `${HEROES[player.hero].name}, ${td(HEROES[player.hero].role)}`].filter(Boolean).join(" · ")}
      </div>
      <span className={`mt-1.5 rounded-md px-2 py-0.5 text-xs font-black ${!player.connected ? "bg-red-600 text-white" : player.ready ? "bg-green-600 text-white" : "bg-black/10"}`}>
        {!player.connected ? t("Disconnected") : player.ready ? t("Ready") : t("Not ready")}
      </span>
      {player.account ? (
        <LoadoutRow hero={player.hero} loadout={player.loadout} center className="mt-1.5" />
      ) : (
        <span className="mt-1.5 text-[0.65rem] font-bold opacity-60">{t("Guest")}</span>
      )}
      {player.gold !== null && <Gold amount={player.gold} className="mt-1 text-xs" />}
    </div>
  );
}

/** The room before a match: share the code, pick characters, get ready. */
export function PvpRoom({ room, error, send, onLeave, onHelp }: {
  room: RoomView;
  error: { seq: number; error: PvpError } | null;
  send: (m: ClientMessage) => void;
  onLeave: () => void;
  onHelp: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const me = room.players[room.you];
  const foe = room.players[room.you === 0 ? 1 : 0];
  const isHost = room.host === room.you;
  if (!me) return null;

  const share = async () => {
    clickSfx();
    const url = inviteLink(room.code);
    try {
      if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ title: "Wordbound", text: t("Duel me in Wordbound! Room code: {code}", { code: room.code }), url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2_000);
    } catch {
      // Share sheet dismissed, or no clipboard access: the code is on screen anyway.
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 px-3 pb-8 pt-3">
      <div className="flex items-center justify-between">
        <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 text-sm" onClick={() => { clickSfx(); onLeave(); }}>{t("Leave room")}</button>
        <div className="flex gap-1.5">
          <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 font-black" onClick={onHelp} aria-label={t("How to play")}>?</button>
          <SoundToggles />
        </div>
      </div>

      <div className="wb-panel flex flex-col items-center gap-2 p-3">
        <div className="text-xs font-bold uppercase opacity-60">{t("Room code")}</div>
        <div className="text-4xl font-black tracking-[0.2em]" data-testid="room-code">{room.code}</div>
        {!foe && (
          <button type="button" className="wb-btn wb-btn-primary" onClick={share}>
            {copied ? <><Icon name="check" className="h-4 w-4" /> {t("Link copied")}</> : t("Invite a friend")}
          </button>
        )}
        <div className="text-xs font-bold opacity-70">{LANGS.find((l) => l.id === room.lang)?.name}</div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <PlayerCard player={me} you host={isHost} />
        <PlayerCard player={foe} you={false} host={!isHost} />
      </div>

      <div className="wb-panel p-3">
        <div className="mb-2 text-sm font-black">{t("Match length")}{!isHost && <span className="ml-1 font-bold opacity-60">({t("the host decides")})</span>}</div>
        <BestOfChoice value={room.bestOf} disabled={!isHost} onPick={(bestOf) => send({ type: "bestOf", bestOf })} />
        <div className="mb-2 mt-3 text-sm font-black">{t("Gold bet")}{!isHost && <span className="ml-1 font-bold opacity-60">({t("the host decides")})</span>}</div>
        <div className="grid grid-cols-6 gap-1.5" role="radiogroup" aria-label={t("Gold bet")}>
          {BET_OPTIONS.map((bet) => (
            <Choice key={bet} active={room.bet === bet} disabled={!isHost || (bet > 0 && !me.account)} onClick={() => send({ type: "bet", bet })}>
              {bet === 0 ? t("Free") : bet}
            </Choice>
          ))}
        </div>
        <p className="mt-2 text-xs opacity-75">
          {room.bet > 0
            ? t("Each player puts in {n} gold. The winner takes all {total}.", { n: room.bet, total: room.bet * 2 })
            : t("A free match: no gold changes hands.")}
        </p>
      </div>
      {error?.error === "bet" && <p role="alert" className="rounded-xl bg-red-100 p-3 text-center text-sm font-bold text-red-800">{t(PROBLEM_TEXT.bet)}</p>}

      {!me.ready && !me.account && <HeroPicker picked={me.hero} onPick={(hero) => { saveProfile({ nickname: me.nickname, hero }); send({ type: "hero", hero }); }} />}

      <button
        type="button"
        className={`wb-btn py-3 text-xl ${me.ready ? "" : "wb-btn-primary"}`}
        disabled={!foe}
        onClick={() => { clickSfx(); send({ type: "ready", ready: !me.ready }); }}
      >
        {me.ready ? t("Not ready yet") : t("I'm ready!")}
      </button>
      <p className="text-center text-xs opacity-75" aria-live="polite">
        {!foe ? t("The match can start once a friend joins.") : me.ready ? t("Waiting for {name} to get ready…", { name: foe.nickname }) : foe.ready ? t("{name} is ready and waiting for you!", { name: foe.nickname }) : t("The match starts when you're both ready.")}
      </p>
    </div>
  );
}
