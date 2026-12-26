import { MAX_EQUIPPED } from "./charms";
import { HEROES, isHeroId } from "./heroes";
import { PETS } from "./pets";
import { gainExp } from "./progression";
import { FINAL_LAND, STAGES, isBeaten } from "./stages";
import type { CharmId, HeroId, Items, Lang, PetId, PlayerStatus, RunState, RunStats, Tile } from "./types";

const SETTINGS_KEY = "wordbound.settings.v1";
/** The language of the last account used on this device: the screens before logging in use it. */
const LANG_KEY = "wordbound.lang.v1";

export const BOSS_HP_BONUS = 12;
export const BOSS_POWER_BONUS = 0.2;
export const BETWEEN_FIGHT_HEAL = 0.15;
export const START_GOLD = 0;

export interface Settings {
  sfx: boolean;
  music: boolean;
}

const randomSeed = () => Math.floor(Math.random() * 2 ** 31);

export function newRun(lang: Lang, hero: HeroId): RunState {
  const { hp } = HEROES[hero];
  return {
    version: 7,
    lang,
    hero,
    stage: 0,
    progress: {},
    hp,
    maxHp: hp,
    power: 1,
    armor: 0,
    crit: 0,
    luck: 0,
    level: 1,
    exp: 0,
    points: 0,
    upgrades: {},
    gold: START_GOLD,
    items: { heal: 1, purity: 1, swap: 0 },
    charms: {},
    equipped: [],
    pets: {},
    pet: null,
    mapSeed: randomSeed(),
    stats: { words: 0, longestWord: "", biggestHit: 0, defeated: 0 },
    finished: false,
    board: null,
    status: null,
  };
}

/** Checks a run from an account. Every account is on version 7; anything else isn't a usable run. */
export function parseRun(raw: unknown): RunState | null {
  if (!raw || typeof raw !== "object") return null;
  const run = raw as RunState;
  if (run.version !== 7) return null;
  if (typeof run.stage !== "number" || run.stage < 0 || run.stage >= STAGES.length || !run.progress || typeof run.progress !== "object") return null;
  if (run.pet && !PETS[run.pet]) return null;
  if (!isHeroId(run.hero)) return null;
  return run;
}

export function loadDeviceLang(): Lang {
  try {
    return localStorage.getItem(LANG_KEY) === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

export function saveDeviceLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    // ignore
  }
}

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) return { sfx: true, music: true, ...(JSON.parse(raw) as Partial<Settings>) };
  } catch {
    // fall through
  }
  return { sfx: true, music: true };
}

export function saveSettings(settings: Settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function setEquipped(run: RunState, equipped: CharmId[]): RunState {
  return { ...run, equipped: equipped.filter((id) => run.charms[id]).slice(0, MAX_EQUIPPED) };
}

/** Picks the pet that comes along: an owned one, or none. */
export function setActivePet(run: RunState, pet: PetId | null): RunState {
  return { ...run, pet: pet && run.pets[pet] ? pet : null };
}

export interface BattleOutcome {
  hp: number;
  /** Items left after the battle. */
  items: Items;
  /** What the win pays. */
  exp: number;
  gold: number;
  /** Board and hero statuses at the end of the fight, carried to the next fight in the land. */
  board: Tile[];
  status: PlayerStatus;
  stats: { words: number; longestWord: string; biggestHit: number };
}

export interface AdvanceResult {
  run: RunState;
  /** The land's boss fell for the first time. */
  bossCleared: boolean;
  /** Levels reached with this win; each one gave a point. */
  levelUps: number[];
}

function mergeStats(run: RunState, outcome: BattleOutcome): RunStats {
  return {
    words: run.stats.words + outcome.stats.words,
    longestWord:
      outcome.stats.longestWord.length > run.stats.longestWord.length
        ? outcome.stats.longestWord
        : run.stats.longestWord,
    biggestHit: Math.max(run.stats.biggestHit, outcome.stats.biggestHit),
    defeated: run.stats.defeated + 1,
  };
}

/** Gold and EXP from the win. */
function reward(run: RunState, outcome: BattleOutcome) {
  return gainExp({ ...run, gold: run.gold + outcome.gold }, outcome.exp);
}

/**
 * Applies a won battle to the run. A new enemy moves the land's road on; beating a land's boss for the
 * first time clears it, which opens the lands after it. An enemy beaten before gives its rewards only.
 */
export function winBattle(run: RunState, outcome: BattleOutcome, stage: number, node: number): AdvanceResult {
  const land = STAGES[stage];
  const refight = isBeaten(run, stage, node);
  const bossCleared = !refight && node === land.enemies.length - 1;
  const stats = mergeStats(run, outcome);
  const progress = refight ? run.progress : { ...run.progress, [land.id]: node + 1 };

  if (!bossCleared) {
    const base: RunState = {
      ...run,
      stage,
      progress,
      hp: Math.min(run.maxHp, outcome.hp + Math.round(run.maxHp * BETWEEN_FIGHT_HEAL)),
      items: outcome.items,
      stats,
      // Board and statuses carry on to the next fight in this land.
      board: outcome.board.map((t) => ({ ...t })),
      status: outcome.status,
    };
    const { run: next, levelUps } = reward(base, outcome);
    return { run: next, bossCleared: false, levelUps };
  }

  const base: RunState = {
    ...run,
    stage,
    progress,
    maxHp: run.maxHp + BOSS_HP_BONUS,
    power: Math.round((run.power + BOSS_POWER_BONUS) * 100) / 100,
    items: outcome.items,
    stats,
    finished: run.finished || land.id === FINAL_LAND,
    // The next land starts with a fresh board and a clean hero.
    board: null,
    status: null,
  };
  const { run: next, levelUps } = reward(base, outcome);
  return { run: { ...next, hp: next.maxHp }, bossCleared: true, levelUps };
}
