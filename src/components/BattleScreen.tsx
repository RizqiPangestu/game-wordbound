import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ABILITY_INFO, describeAbility } from "../lib/abilities";
import { ATTRIBUTES } from "../lib/attributes";
import { playSfx } from "../lib/audio";
import { equippedCharms } from "../lib/charms";
import {
  activatePet,
  applyHealItem,
  applyPurityItem,
  applySwapItem,
  createBattle,
  enemyTurn,
  hasNegativeEffects,
  ENRAGE_MULT,
  isEnraged,
  rerollBoard,
  resolveWord,
  selectedTiles,
  startPlayerTurn,
  type StepResult,
} from "../lib/combat";
import { HEROES, heroStats } from "../lib/heroes";
import { t, td } from "../lib/i18n";
import { hasPlayableWord, makeBoard, syncTileIds, wordOf } from "../lib/letters";
import { PETS, activePet } from "../lib/pets";
import { expReward, expToNext, gainExp, goldReward } from "../lib/progression";
import { BETWEEN_FIGHT_HEAL, type BattleOutcome } from "../lib/save";
import { STAGES } from "../lib/stages";
import type { BattleState, Items, RunState, StageId, Tile } from "../lib/types";
import { Bag } from "./Bag";
import { Gold } from "./Shop";
import { Points } from "./LevelUp";
import { Bleeding, TravelEffects, Floaters, IceBlock, SideEffects, sleep, useBattleFx, windUp } from "./battle/fx";
import { ActorMotion, LiveActor } from "./battle/LiveActor";
import { LetterGrid, WordBar, useLetterKeys } from "./battle/letters";
import { StageBackground } from "./art/Backgrounds";
import { EnemyArt, FLOATING_ENEMIES } from "./art/Enemy";
import { HeroArt } from "./art/heroes";
import { Icon } from "./art/Icons";
import { PetArt } from "./art/Pets";
import { Chip, HpBar, Modal, SoundToggles } from "./ui";

type Outcome = { type: "won"; exp: number; gold: number; levelUps: number[] } | { type: "lost" } | null;

/** How long Pip walks down the road to the next enemy. The enemy comes into view in the last third. */
const WALK_MS = 3000;
const STEP_MS = 300;

interface Props {
  run: RunState;
  /** Which land, and which of its enemies. A land is fought from its first enemy to its boss in one go. */
  stageIndex: number;
  nodeIndex: number;
  /** This enemy was beaten before: refight rewards. */
  refight: boolean;
  /** The whole land was cleared before. */
  landRefight: boolean;
  /** Pip walks in from the map or from the last fight before this one starts. */
  walkIn: boolean;
  dict: Set<string>;
  /** True while an overlay outside the battle (e.g. How to play) is open; pauses the timer. */
  paused: boolean;
  onWin: (outcome: BattleOutcome) => void;
  onRetry: () => void;
  onExit: () => void;
  onHelp: () => void;
}

/** Reuses the land's carried board when there is one, otherwise deals a fresh playable board. */
function startingBoard(run: RunState, dict: Set<string>): Tile[] {
  if (run.board) {
    syncTileIds(run.board);
    return run.board;
  }
  let board = makeBoard();
  for (let i = 0; i < 6 && !hasPlayableWord(board, dict); i++) board = makeBoard();
  return board;
}

/**
 * The land behind the fight. While walking, two more panes follow on the left side of the travelling layer,
 * so the land scrolls past without a gap. The middle one is mirrored, which makes both seams line up.
 */
function Panes({ stage, walking }: { stage: StageId; walking: boolean }) {
  return (
    <>
      {walking && (
        <>
          <div className="wb-pane" style={{ left: "-200%" }}><StageBackground stage={stage} /></div>
          <div className="wb-pane" data-mirror="true" style={{ left: "-100%" }}><StageBackground stage={stage} /></div>
        </>
      )}
      <div className="absolute inset-0"><StageBackground stage={stage} /></div>
      {walking && <div className="wb-road" aria-hidden />}
    </>
  );
}

export function BattleScreen({ run, stageIndex, nodeIndex, refight, landRefight, walkIn, dict, paused, onWin, onRetry, onExit, onHelp }: Props) {
  const stage = STAGES[stageIndex];
  const enemy = stage.enemies[nodeIndex];
  const lastInLand = nodeIndex === stage.enemies.length - 1;
  const timerMs = enemy.timer ? enemy.timer * 1000 : 0;
  const [state, setState] = useState<BattleState>(() =>
    createBattle(enemy, { ...run, ...heroStats(run), pet: activePet(run), charms: equippedCharms(run) }, startingBoard(run, dict)),
  );
  const stateRef = useRef(state);
  const [busy, setBusyState] = useState(walkIn);
  const busyRef = useRef(walkIn);
  const [walking, setWalking] = useState(walkIn);
  const [outcome, setOutcomeState] = useState<Outcome>(null);
  const outcomeRef = useRef<Outcome>(null);
  const heroName = HEROES[run.hero].name;
  const enemyName = td(enemy.name);
  const landName = td(stage.name);
  const introLog =
    (refight ? `${t("Rematch!")} ` : "") +
    (enemy.timer
      ? t("{name} is fast! It strikes every {n} seconds, however many words you spell.", { name: enemyName, n: enemy.timer })
      : `${t("{name} appears!", { name: enemyName })} ${td(enemy.flavor)}`);
  const [log, setLog] = useState(
    walkIn ? (nodeIndex === 0 ? t("{hero} sets off into {name}...", { hero: heroName, name: landName }) : t("{hero} walks on down the road...", { hero: heroName })) : introLog,
  );
  const sceneRef = useRef<HTMLDivElement>(null);
  const { anims, floaters, effects, animate, playEvents, aliveRef } = useBattleFx(sceneRef, setLog);
  const [invalidPulse, setInvalidPulse] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const [pauseMenu, setPauseMenu] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timerMs);
  const timeLeftRef = useRef(timerMs);
  const pausedRef = useRef(false);

  // Walk down the road until the enemy is in front, then the fight starts.
  useEffect(() => {
    const arrive = () => {
      setWalking(false);
      setLog(introLog);
      playSfx(enemy.boss ? "boss" : "encounter");
      busyRef.current = false;
      setBusyState(false);
    };
    if (!walkIn) {
      if (enemy.boss) playSfx("boss");
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 400 : WALK_MS;
    const steps = reduce ? null : setInterval(() => playSfx("step"), STEP_MS);
    const done = setTimeout(() => {
      if (steps) clearInterval(steps);
      arrive();
    }, duration);
    return () => {
      if (steps) clearInterval(steps);
      clearTimeout(done);
    };
    // Runs once per battle; the screen is remounted for every fight.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    pausedRef.current = paused || confirmExit || pauseMenu || bagOpen;
  }, [paused, confirmExit, pauseMenu, bagOpen]);

  const commit = useCallback((next: BattleState) => {
    stateRef.current = next;
    setState(next);
  }, []);

  const setBusy = (value: boolean) => {
    busyRef.current = value;
    setBusyState(value);
  };

  const setOutcome = (value: Outcome) => {
    outcomeRef.current = value;
    setOutcomeState(value);
  };

  /**
   * Applies a step. If someone attacks in it, their dash plays first and the rest
   * (slash, damage, numbers) lands when the dash reaches the target.
   */
  const apply = async (result: StepResult) => {
    const lunge = result.events.find((e) => e.type === "anim" && e.anim === "attack");
    if (lunge) {
      playEvents([lunge]);
      await windUp(aliveRef);
      if (!aliveRef.current) return;
    }
    commit(result.state);
    playEvents(result.events.filter((e) => e !== lunge));
  };

  const win = async () => {
    setBusy(true);
    animate("enemy", "die");
    playSfx("victory");
    const exp = expReward(enemy, refight);
    const gold = goldReward(enemy, refight);
    // Same calculation the run applies on Continue, used here to show the level-ups.
    const { levelUps } = gainExp(run, exp);
    setLog(t("{name} is defeated!", { name: enemyName }));
    await sleep(1000);
    if (!aliveRef.current) return;
    if (levelUps.length) playSfx("levelUp");
    setOutcome({ type: "won", exp, gold, levelUps });
  };

  const lose = async () => {
    setBusy(true);
    animate("hero", "die");
    playSfx("defeat");
    setLog(t("{hero} has fallen...", { hero: heroName }));
    await sleep(1000);
    if (aliveRef.current) setOutcome({ type: "lost" });
  };

  const ensurePlayable = () => {
    let s = stateRef.current;
    let shuffled = false;
    for (let i = 0; i < 5 && !hasPlayableWord(s.board, dict); i++) {
      s = rerollBoard(s, Math.random);
      shuffled = true;
    }
    if (shuffled) {
      commit(s);
      playSfx("scramble");
      setLog(t("No words were possible, so the free letters reshuffled."));
    }
  };

  /** A pet whose skill is ready uses it straight away. Returns true if that won the fight. */
  const petAct = async () => {
    const s = stateRef.current;
    if (!s.pet || s.petCd > 0 || s.enemyHp <= 0 || s.hp <= 0) return false;
    await sleep(200);
    if (!aliveRef.current) return false;
    const result = activatePet(stateRef.current, Math.random);
    if (!result) return false;
    await apply(result);
    await sleep(650);
    if (!aliveRef.current) return false;
    if (result.state.enemyHp <= 0) {
      await win();
      return true;
    }
    return false;
  };

  /** The enemy acts, then the hero's statuses tick. Ends with the board unlocked. */
  const enemyPhase = async () => {
    const turn = enemyTurn(stateRef.current, Math.random);
    await apply(turn);
    await sleep(800);
    if (!aliveRef.current) return;
    if (turn.state.enemyHp <= 0) return win();
    if (turn.state.hp <= 0) return lose();

    const start = startPlayerTurn(stateRef.current);
    await apply(start);
    if (start.events.length) await sleep(500);
    if (!aliveRef.current) return;
    if (start.state.hp <= 0) return lose();
    if (await petAct()) return;
    ensurePlayable();
    timeLeftRef.current = timerMs;
    setTimeLeft(timerMs);
    setBusy(false);
  };

  const attack = async () => {
    if (busyRef.current || outcomeRef.current) return;
    const s = stateRef.current;
    const word = selectedTiles(s).map((t) => t.letter).join("");
    if (word.length < 3 || !dict.has(word)) {
      playSfx("invalid");
      setInvalidPulse((k) => k + 1);
      setLog(word.length < 3 ? t("Words need at least 3 letters.") : t("\"{word}\" isn't in the dictionary.", { word: word.toUpperCase() }));
      return;
    }
    setBusy(true);
    playSfx("attack");
    animate("hero", "attack");
    await windUp(aliveRef);
    if (!aliveRef.current) return;
    const result = resolveWord(stateRef.current, Math.random);
    commit(result.state);
    playEvents(result.events);
    await sleep(700);
    if (!aliveRef.current) return;
    if (result.state.enemyHp <= 0) return win();
    if (enemy.timer) {
      // Timed enemies ignore turns: keep spelling until the countdown runs out.
      ensurePlayable();
      setBusy(false);
      return;
    }
    await enemyPhase();
  };

  // Countdown for timed enemies. Pauses during animations, overlays and hidden tabs.
  const enemyPhaseRef = useRef(enemyPhase);
  useEffect(() => {
    enemyPhaseRef.current = enemyPhase;
  });
  useEffect(() => {
    if (!timerMs) return;
    const id = setInterval(() => {
      if (busyRef.current || outcomeRef.current || pausedRef.current || document.hidden) return;
      const prev = timeLeftRef.current;
      const next = Math.max(0, prev - 100);
      timeLeftRef.current = next;
      setTimeLeft(next);
      if (next <= 3000 && Math.ceil(next / 1000) < Math.ceil(prev / 1000) && next > 0) playSfx("tick");
      if (next === 0) {
        setBusy(true);
        void enemyPhaseRef.current();
      }
    }, 100);
    return () => clearInterval(id);
  }, [timerMs]);

  const toggleTile = (tile: Tile) => {
    if (busyRef.current || outcomeRef.current || pausedRef.current || tile.frozen > 0 || tile.stone) return;
    const s = stateRef.current;
    if (s.selected.includes(tile.id)) {
      playSfx("deselect");
      commit({ ...s, selected: s.selected.filter((id) => id !== tile.id) });
    } else {
      playSfx("select");
      commit({ ...s, selected: [...s.selected, tile.id] });
    }
  };

  const removeLast = () => {
    const s = stateRef.current;
    if (busyRef.current || !s.selected.length) return;
    playSfx("deselect");
    commit({ ...s, selected: s.selected.slice(0, -1) });
  };

  const clear = () => {
    const s = stateRef.current;
    if (busyRef.current || !s.selected.length) return;
    playSfx("deselect");
    commit({ ...s, selected: [] });
  };

  /** Items and pet skills: no turn cost. */
  const instant = async (fn: (s: BattleState) => StepResult | null) => {
    if (busyRef.current || outcomeRef.current) return;
    const result = fn(stateRef.current);
    if (!result) {
      playSfx("invalid");
      return;
    }
    setBusy(true);
    await apply(result);
    if (!aliveRef.current) return;
    if (result.state.enemyHp <= 0) {
      await sleep(600);
      if (aliveRef.current) void win();
      return;
    }
    ensurePlayable();
    setBusy(false);
  };

  useLetterKeys({
    board: () => stateRef.current.board,
    selected: () => stateRef.current.selected,
    paused: () => pausedRef.current,
    onToggle: toggleTile,
    onAttack: () => void attack(),
    onRemoveLast: removeLast,
    onClear: clear,
  });

  const tiles = selectedTiles(state);
  const word = wordOf(tiles);
  const valid = word.length >= 3 && dict.has(word);
  const petDef = state.pet ? PETS[state.pet.id] : null;
  const petLevel = petDef && state.pet ? petDef.levels[state.pet.level - 1] : null;
  const locked = busy || !!outcome;
  const charms = equippedCharms(run);
  const stones = state.board.filter((t) => t.stone).length;

  const finishWin = () => {
    if (outcome?.type !== "won") return;
    const s = stateRef.current;
    onWin({
      hp: s.hp,
      items: s.items,
      exp: outcome.exp,
      gold: outcome.gold,
      board: s.board,
      status: s.status,
      stats: s.stats,
    });
  };

  // Centre points (in % of the scene) for effects that travel between characters.
  const heroCenter = { x: 21, y: 62 };
  const enemyCenter = { x: enemy.boss ? 77 : 80, y: enemy.boss ? 58 : 62 };
  const pause = () => {
    if (outcomeRef.current) return;
    playSfx("pause");
    setPauseMenu(true);
  };

  const useItem = (item: keyof Items) => {
    setBagOpen(false);
    if (item === "heal") void instant(applyHealItem);
    else if (item === "purity") void instant(applyPurityItem);
    else void instant((s) => applySwapItem(s, Math.random));
  };
  const canUse = (item: keyof Items) => {
    if (locked || state.items[item] <= 0) return false;
    if (item === "heal") return state.hp < state.maxHp;
    if (item === "purity") return hasNegativeEffects(state);
    return true;
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-2 px-3 pb-4 pt-2">
      {/* top bar */}
      <div className="flex items-center justify-between gap-2">
        <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 text-sm" onClick={pause} disabled={!!outcome} aria-label={t("Pause")}>
          <Icon name="pause" className="h-4 w-4" /> {t("Pause")}
        </button>
        <div className="min-w-0 text-center">
          <div className="truncate text-xs font-bold uppercase tracking-wider opacity-70">{landName}</div>
          <div className="flex items-center justify-center gap-1 whitespace-nowrap text-sm font-black">
            {walking ? (
              t("On the road")
            ) : enemy.boss ? (
              <span className="text-amber-300">{enemy.timer ? t("BOSS") : t("BOSS BATTLE")}</span>
            ) : (
              t("Battle {n}", { n: `${nodeIndex + 1}/${stage.enemies.length}` })
            )}
            {enemy.timer && !walking && (
              <span className="inline-flex items-center gap-0.5 rounded-md bg-red-500 px-1 text-[0.65rem] text-white">
                <Icon name="timer" className="h-3 w-3" /> {t("TIMED")}
              </span>
            )}
          </div>
          {/* the road through the land: one dot per enemy */}
          <div className="mt-0.5 flex items-center justify-center gap-1" aria-label={t("Enemy {n} of {total}", { n: nodeIndex + 1, total: stage.enemies.length })}>
            {stage.enemies.map((e, i) => (
              <span
                key={e.id}
                className={`rounded-full border border-[#2b1d14] ${e.boss ? "h-2.5 w-2.5" : "h-2 w-2"} ${i < nodeIndex ? "bg-green-400" : i === nodeIndex ? "bg-amber-300" : "bg-white/25"}`}
              />
            ))}
            {landRefight && <span className="ml-1 text-[0.6rem] font-black uppercase leading-none text-sky-300">{t("Refight")}</span>}
          </div>
        </div>
        <div className="flex gap-1.5">
          <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 font-black" onClick={onHelp} aria-label={t("How to play")}>?</button>
          <SoundToggles />
        </div>
      </div>

      {/* scene */}
      <div
        ref={sceneRef}
        className="relative aspect-[16/9] max-h-[30dvh] w-full overflow-hidden rounded-2xl border-[3px] border-[#2b1d14]"
        style={{ "--wb-walk-ms": `${WALK_MS}ms` } as CSSProperties}
      >
        {/* Pip walks on the spot while the land scrolls past; the enemy layer below travels with it */}
        <div className={`absolute inset-0 ${walkIn ? "wb-travel" : ""}`}>
          <Panes stage={stage.id} walking={walking} />
        </div>

        {/* hero HUD */}
        <div className="absolute left-2 top-2 z-10 w-[42%] rounded-xl bg-black/45 p-1.5 backdrop-blur-[2px]">
          <div className="flex items-center justify-between text-[0.7rem] font-black">
            <span>{heroName} <span className="opacity-70">Lv {run.level}</span></span>
            <span>{state.hp}/{state.maxHp}</span>
          </div>
          <HpBar hp={state.hp} max={state.maxHp} />
          {/* EXP towards the next level, as it was when the battle started */}
          <div className="mt-0.5 flex items-center gap-1">
            <div className="wb-hp !h-1.5 flex-1" role="meter" aria-label="EXP" aria-valuemin={0} aria-valuemax={expToNext(run.level)} aria-valuenow={run.exp}>
              <span style={{ width: `${Math.min(100, (run.exp / expToNext(run.level)) * 100)}%`, background: "#60a5fa" }} />
            </div>
            <span className="shrink-0 text-[0.55rem] font-bold leading-none opacity-80">EXP</span>
          </div>
          <div className="mt-1 flex flex-wrap gap-1">
            {state.status.poison && <Chip color={ATTRIBUTES.poison.color} icon="poison" title={t("Poisoned")}>{state.status.poison.perTurn}×{state.status.poison.turns}</Chip>}
            {state.status.weaken > 0 && <Chip color="#ef4444" icon="shatter" title={t("Armor down: +30% damage taken")}>{state.status.weaken}</Chip>}
            {state.status.dodge > 0 && <Chip color={ATTRIBUTES.dodge.color} icon="dodge" title={t("Dodge charges")}>{state.status.dodge}</Chip>}
            {state.status.shield && (
              <Chip color="#db2777" icon="shield" title={t("Petal Shield: enemy hits deal {n}% less", { n: Math.round(state.status.shield.value * 100) })}>
                {Math.round(state.status.shield.value * 100)}%·{state.status.shield.turns}
              </Chip>
            )}
            {stones > 0 && <Chip color={ABILITY_INFO.stone.color} icon="stone" title={t("Stone tiles: only a Purity Crystal or beating this land's boss clears them")}>{stones}</Chip>}
          </div>
        </div>

        {/* enemy HUD */}
        <div className={`absolute right-2 top-2 z-10 w-[52%] rounded-xl bg-black/45 p-1.5 text-right backdrop-blur-[2px] transition-opacity duration-300 ${walking ? "opacity-0" : ""}`}>
          <div className="flex items-center justify-between gap-1 text-[0.7rem] font-black">
            <span className="truncate">{enemy.boss && <Icon name="crown" className="mr-0.5 inline h-3 w-3 text-amber-300" />}{enemyName}</span>
            <span>{state.enemyHp}/{enemy.hp}</span>
          </div>
          <HpBar hp={state.enemyHp} max={enemy.hp} color="#ef5a4c" />
          {/* one line when it fits, so the box doesn't cover a boss's face */}
          <div className="mt-1 flex flex-wrap items-center justify-end gap-1">
            {enemy.armor > 0 && (
              <Chip color={state.enemyStatus.shatter > 0 ? "#6b7280" : "#64748b"} icon="shield" title={t("Armor reduces word damage")}>
                {state.enemyStatus.shatter > 0 ? <s>{Math.round(enemy.armor * 100)}%</s> : `${Math.round(enemy.armor * 100)}%`}
              </Chip>
            )}
            {state.enemyStatus.shatter > 0 && (
              <Chip color={ATTRIBUTES.shatter.color} icon="shatter" title={t("Armor shattered: +{n}% damage for {turns} turn(s)", { n: (state.enemyStatus.shatterStacks || 1) * 25, turns: state.enemyStatus.shatter })}>
                {state.enemyStatus.shatterStacks > 1 ? `×${state.enemyStatus.shatterStacks} · ` : ""}{state.enemyStatus.shatter}
              </Chip>
            )}
            {state.enemyStatus.poison && <Chip color={ATTRIBUTES.poison.color} icon="poison" title={t("Poisoned")}>{state.enemyStatus.poison.perTurn}×{state.enemyStatus.poison.turns}</Chip>}
            {state.enemyStatus.frozen > 0 && (
              <Chip color={ATTRIBUTES.freeze.color} icon="freeze" title={t("Frozen: skips its next {n} attack(s)", { n: state.enemyStatus.frozen })}>
                {t("Frozen")}{state.enemyStatus.frozen > 1 ? ` ×${state.enemyStatus.frozen}` : ""}
              </Chip>
            )}
            {state.enemyStatus.guard > 0 && <Chip color="#475569" icon="shield" title={t("Guard: blocks part of your next word. Any word breaks it.")}>{t("Guard")} {Math.round(state.enemyStatus.guard * 100)}%</Chip>}
            {isEnraged(state) && <Chip color="#dc2626" icon="skull" title={t("Enraged: +{n}% damage", { n: Math.round((ENRAGE_MULT - 1) * 100) })}>{t("Enraged")}</Chip>}
            {state.enemyHp > 0 && (
              <div
                className="flex min-w-0 max-w-full items-center justify-end gap-1 text-[0.68rem] font-black"
                title={state.intent ? describeAbility(state.intent) : t("A normal attack.")}
              >
                <span className="shrink-0 opacity-70">{t("Next:")}</span>
                {state.intent ? (
                  <span className="inline-flex min-w-0 items-center gap-0.5 rounded-md px-1" style={{ background: ABILITY_INFO[state.intent.kind].color }}>
                    <Icon name={ABILITY_INFO[state.intent.kind].icon} className="h-3 w-3 shrink-0" />
                    <span className="truncate">{td(state.intent.label)}</span>
                  </span>
                ) : (
                  <span className="rounded-md bg-white/20 px-1">{t("Attack")}</span>
                )}
              </div>
            )}
          </div>
          {enemy.timer && state.enemyHp > 0 && (
            <div className="mt-1 flex items-center gap-1">
              <div className="wb-timer flex-1" data-danger={timeLeft <= 3000} role="timer" aria-label={t("{n} seconds until the enemy attacks", { n: Math.ceil(timeLeft / 1000) })}>
                <span style={{ width: `${(timeLeft / timerMs) * 100}%` }} />
              </div>
              <span className="w-6 text-right text-[0.68rem] font-black tabular-nums">{Math.ceil(timeLeft / 1000)}s</span>
            </div>
          )}
        </div>

        {/* hero + pet */}
        <div className="wb-actor absolute bottom-[3%] left-[3%] aspect-square h-[64%]">
          {walking && <span className="wb-dust" aria-hidden />}
          <div className={`${walking ? "wb-walk" : ""} ${state.status.poison ? "wb-poisoned" : ""}`}>
            <ActorMotion anim={anims.hero}>
              <LiveActor file={`hero/${run.hero}`} anim={anims.hero} walking={walking}><HeroArt id={run.hero} /></LiveActor>
            </ActorMotion>
          </div>
          {state.status.weaken > 0 && <Bleeding />}
          {state.status.shield && state.hp > 0 && <div className="wb-shield" data-kind="petal" aria-hidden />}
          <SideEffects effects={effects} side="hero" />
        </div>
        {/* the bag sits on the ground behind Pip */}
        <button
          type="button"
          onClick={() => {
            playSfx("click");
            setBagOpen(true);
          }}
          disabled={!!outcome}
          className="absolute bottom-[4%] left-[1.5%] z-[6] grid h-10 w-10 place-items-center rounded-full border-[3px] border-[#2b1d14] bg-[#c98a4b] text-[#5a3414] shadow-[0_3px_0_#2b1d14] active:translate-y-[2px] active:shadow-[0_1px_0_#2b1d14] disabled:opacity-60"
          aria-label={t("Open bag: items and charms")}
          title={t("Bag: items and charms")}
        >
          <Icon name="bag" className="h-6 w-6" />
          {state.items.heal + state.items.purity + state.items.swap > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-[#2b1d14] bg-amber-300 px-0.5 text-[0.62rem] font-black text-[#2b1d14]">
              {state.items.heal + state.items.purity + state.items.swap}
            </span>
          )}
        </button>
        {state.pet && petDef && petLevel && (
          <div className={`wb-actor absolute bottom-[2%] left-[34%] aspect-square h-[32%] ${state.pet.id === "sparky" ? "wb-floating" : ""}`}>
            <div className={walking ? "wb-walk wb-walk-pet" : undefined}>
              <ActorMotion anim={anims.pet}>
                <LiveActor file={`pet/${state.pet.id}`} anim={anims.pet} walking={walking}><PetArt id={state.pet.id} /></LiveActor>
              </ActorMotion>
            </div>
            <span
              className={`absolute -top-1 left-1/2 grid h-5 min-w-5 -translate-x-1/2 place-items-center rounded-full border-2 border-[#2b1d14] px-1 text-[0.6rem] font-black ${state.petCd === 0 ? "bg-green-400 text-[#2b1d14]" : "bg-black/60 text-white"}`}
              title={`${td(petDef.skill)} (Lv ${state.pet.level}): ${td(petLevel.description)} ${t("Acts on its own when ready.")}`}
              aria-label={state.petCd > 0 ? t("{name} acts in {n} turns", { name: petDef.name, n: state.petCd }) : t("{name} is ready", { name: petDef.name })}
            >
              {state.petCd > 0 ? state.petCd : <Icon name="paw" className="h-3 w-3" />}
            </span>
          </div>
        )}

        {/* enemy: waits further down the road, outside the scene, until Pip gets there */}
        <div className={`pointer-events-none absolute inset-0 ${walkIn ? "wb-travel wb-travel-enemy" : ""}`}>
          <div
            className={`wb-actor wb-actor-enemy absolute bottom-[3%] right-[3%] aspect-square ${enemy.boss ? "h-[70%]" : "h-[62%]"} ${FLOATING_ENEMIES.has(enemy.art) ? "wb-floating" : ""}`}
          >
            <div className={state.enemyStatus.poison ? "wb-poisoned" : undefined}>
              <ActorMotion anim={anims.enemy}>
                <LiveActor file={`enemy/${enemy.art}`} anim={anims.enemy} still={state.enemyStatus.frozen > 0}><EnemyArt art={enemy.art} /></LiveActor>
              </ActorMotion>
            </div>
            {state.enemyStatus.shatter > 0 && <Bleeding />}
            {state.enemyStatus.guard > 0 && state.enemyHp > 0 && <div className="wb-shield" aria-hidden />}
            {state.enemyStatus.frozen > 0 && state.enemyHp > 0 && <IceBlock />}
            <SideEffects effects={effects} side="enemy" />
          </div>
        </div>

        <TravelEffects effects={effects} hero={heroCenter} enemy={enemyCenter} />
        <Floaters floaters={floaters} />

        {/* who it is: only once the enemy is here and ready to fight */}
        {!walking && (
          <div className="wb-banner pointer-events-none absolute inset-0 z-30 grid place-items-center">
            <div className="rounded-xl bg-black/60 px-5 py-2 text-center">
              <div className="text-xs font-black uppercase tracking-[0.3em] text-amber-300">
                {enemy.boss ? t("Boss") : t("Battle {n}", { n: `${nodeIndex + 1}/${stage.enemies.length}` })}
              </div>
              <div className="wb-display text-2xl">{enemyName}</div>
            </div>
          </div>
        )}
      </div>

      <p className="flex min-h-[2.6em] items-center justify-center text-center text-xs leading-snug opacity-85" aria-live="polite">{log}</p>

      <WordBar tiles={tiles} valid={valid} invalidPulse={invalidPulse} onRemove={toggleTile} />
      <LetterGrid board={state.board} selected={state.selected} locked={locked} onToggle={toggleTile} />

      {/* actions */}
      <div className="mt-1 grid grid-cols-[1fr_2fr] gap-2">
        <button type="button" className="wb-btn" onClick={clear} disabled={locked || !state.selected.length}>{t("Clear")}</button>
        <button type="button" className={`wb-btn wb-btn-primary text-lg ${valid && !locked ? "wb-pulse" : ""}`} onClick={attack} disabled={locked || word.length < 3}>
          {t("Attack!")}
        </button>
      </div>

      {outcome?.type === "won" && (
        <Modal>
          <h2 className="wb-display text-center text-3xl text-amber-400">{t("Victory!")}</h2>
          <p className="mt-1 text-center text-sm">{t("{name} is defeated.", { name: enemyName })}</p>
          <ExpGain run={run} exp={outcome.exp} levelUps={outcome.levelUps} refight={refight} />
          <div className="mt-3 rounded-xl bg-black/5 p-3 text-sm">
            <div className="flex items-center justify-between font-black">
              <span>{t("Gold")}</span>
              <span className="flex items-center gap-2"><Gold amount={outcome.gold} className="text-amber-700" /><span className="text-xs opacity-60">({t("now {n}", { n: run.gold + outcome.gold })})</span></span>
            </div>
            {!enemy.boss || refight ? (
              <div className="mt-2 text-xs opacity-70">
                {t("You rest and recover {n}% HP. Your letters and any effects on you carry into the next battle.", { n: Math.round(BETWEEN_FIGHT_HEAL * 100) })}
              </div>
            ) : null}
          </div>
          <button type="button" className="wb-btn wb-btn-primary mt-4 w-full" onClick={finishWin}>
            {!lastInLand ? t("Onward!") : landRefight ? t("Back to the map") : t("Continue")}
          </button>
        </Modal>
      )}

      {outcome?.type === "lost" && (
        <Modal>
          <h2 className="wb-display text-center text-3xl text-red-500">{t("Defeated")}</h2>
          <p className="mt-2 text-center text-sm">{t("{name} wins this round. Retry this battle with full HP. Your items and letters are back to how they were when it started.", { name: enemyName })}</p>
          {nodeIndex > 0 && (
            <p className="mt-2 text-center text-xs opacity-70">
              {t("If you go back to the map, {name} starts again from its first enemy. What you won so far is kept.", { name: landName })}
            </p>
          )}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className="wb-btn" onClick={onExit}>{t("Map")}</button>
            <button type="button" className="wb-btn wb-btn-primary" onClick={onRetry}>{t("Retry")}</button>
          </div>
        </Modal>
      )}

      {(pauseMenu || confirmExit) && <div className="wb-paused-veil" aria-hidden />}

      {pauseMenu && !confirmExit && !paused && (
        <Modal onClose={() => setPauseMenu(false)}>
          <h2 className="wb-display text-center text-3xl">{t("Paused")}</h2>
          <p className="mt-1 text-center text-xs opacity-70">{enemy.timer ? t("The countdown is stopped.") : t("Take a breath.")}</p>
          <div className="mt-4 flex flex-col gap-2">
            <button type="button" className="wb-btn wb-btn-primary" onClick={() => { playSfx("click"); setPauseMenu(false); }}>
              <Icon name="play" className="h-4 w-4" /> {t("Resume")}
            </button>
            <button type="button" className="wb-btn" onClick={onHelp}>{t("How to play")}</button>
            <button type="button" className="wb-btn wb-btn-danger" onClick={() => setConfirmExit(true)} disabled={busy && !walking}>
              <Icon name="map" className="h-4 w-4" /> {t("Retreat to map")}
            </button>
          </div>
        </Modal>
      )}

      {confirmExit && (
        <Modal onClose={() => setConfirmExit(false)}>
          <h2 className="text-xl font-black">{t("Retreat to the map?")}</h2>
          <p className="mt-2 text-sm">
            {t("This battle resets: your HP, items and letters go back to how they were before it started. Next time, {name} starts again from its first enemy.", { name: landName })}
            {nodeIndex > 0 ? ` ${t("EXP and gold from the enemies you beat are kept.")}` : ""}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className="wb-btn" onClick={() => setConfirmExit(false)}>{t("Stay")}</button>
            <button type="button" className="wb-btn wb-btn-danger" onClick={onExit}>{t("Retreat")}</button>
          </div>
        </Modal>
      )}

      {bagOpen && (
        <Bag
          hero={{ id: run.hero, level: run.level, hp: state.hp, maxHp: state.maxHp, power: state.power, armor: state.armor, crit: state.crit, luck: state.luck }}
          charms={run.charms}
          equipped={charms.map((c) => c.id)}
          items={state.items}
          luck={HEROES[run.hero].charmLuck}
          onClose={() => setBagOpen(false)}
          onUse={useItem}
          canUse={canUse}
        />
      )}
    </div>
  );
}

/** EXP bar on the victory screen: fills from the old total to the new one. */
function ExpGain({ run, exp, levelUps, refight }: { run: RunState; exp: number; levelUps: number[]; refight: boolean }) {
  const after = gainExp(run, exp).run;
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setFilled(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const startPct = (run.exp / expToNext(run.level)) * 100;
  const endPct = levelUps.length ? (after.exp / expToNext(after.level)) * 100 : ((run.exp + exp) / expToNext(run.level)) * 100;
  return (
    <div className="mt-3 rounded-xl bg-black/5 p-3 text-sm">
      <div className="flex items-center justify-between font-black">
        <span>+{exp} EXP{refight ? <span className="ml-1 text-xs font-bold opacity-60">({t("refight")})</span> : null}</span>
        <span className="text-xs">Lv {after.level} · {after.exp}/{expToNext(after.level)}</span>
      </div>
      <div className="wb-hp mt-1" role="meter" aria-valuemin={0} aria-valuemax={expToNext(after.level)} aria-valuenow={after.exp}>
        <span style={{ width: `${filled ? endPct : levelUps.length ? 0 : startPct}%`, background: "#60a5fa", transition: "width 900ms ease-out" }} />
      </div>
      {levelUps.length > 0 && (
        <div className="wb-pop mt-2 flex items-center gap-2 rounded-lg bg-amber-100 p-2 text-xs">
          <Icon name="star" className="h-5 w-5 shrink-0 text-amber-500" />
          <span>
            <b className="text-sm">{t("Level {n}!", { n: after.level })}</b>{" "}
            <span className="inline-flex items-center gap-1 align-middle rounded-full bg-white/70 px-1.5"><Points amount={levelUps.length} /></span>{" "}
            {t("Spend them to raise a stat, rank up a charm or level up a pet.")}
          </span>
        </div>
      )}
    </div>
  );
}
