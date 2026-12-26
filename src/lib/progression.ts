import type { IconName } from "../components/art/Icons";
import { CHARMS } from "./charms";
import { t, td, type TextKey } from "./i18n";
import { PETS } from "./pets";
import type { CharmId, CharmRank, EnemyDef, PetId, PetLevel, RunState, StatId } from "./types";

/**
 * Levels, EXP and gold. Every win gives both. Each level needs more EXP than the last, and each one gives
 * a point. Points buy a stat raise, a charm rank or a pet level (`applyUpgrade`); those get dearer as they go up.
 */
export const MAX_LEVEL = 60;
/** Beaten enemies give less, so pushing forward stays the fastest way to grow. Refights are still worth it for grinding. */
export const REFIGHT_EXP = 0.7;
export const REFIGHT_GOLD = 0.7;

/** EXP needed to go from `level` to `level + 1`. Grows a little faster than the rewards, so each level takes longer. */
export function expToNext(level: number) {
  const n = level - 1;
  return Math.round(30 + 14 * n + 1.1 * n * n);
}

/** `g` is the enemy's place on the difficulty curve; bosses and fast enemies pay more. */
function rewardScale(enemy: EnemyDef, refight: number) {
  return (enemy.boss ? 3 : 1) * (enemy.timer ? 1.3 : 1) * refight;
}

export function expReward(enemy: EnemyDef, refight: boolean) {
  const g = enemy.fight;
  return Math.max(1, Math.round((10 + g * 1.8 + g * g * 0.02) * rewardScale(enemy, refight ? REFIGHT_EXP : 1)));
}

export function goldReward(enemy: EnemyDef, refight: boolean) {
  const g = enemy.fight;
  return Math.max(1, Math.round((6 + g * 1.2) * rewardScale(enemy, refight ? REFIGHT_GOLD : 1)));
}

/** Adds EXP. Every level reached adds a point to spend. Returns the levels reached. */
export function gainExp(run: RunState, amount: number): { run: RunState; levelUps: number[] } {
  let { level, exp, points } = run;
  exp += amount;
  const levelUps: number[] = [];
  while (level < MAX_LEVEL && exp >= expToNext(level)) {
    exp -= expToNext(level);
    level++;
    points++;
    levelUps.push(level);
  }
  if (level >= MAX_LEVEL) exp = 0;
  return { run: { ...run, level, exp, points }, levelUps };
}

/* ------------------------------------------------------------------ upgrades */

export interface StatUpgrade {
  id: StatId;
  name: TextKey;
  icon: IconName;
  color: string;
  /** Added per point. */
  step: number;
  /** Highest value this stat can reach from points. */
  cap: number;
  describe: (step: number) => string;
}

const pct = (n: number) => Math.round(n * 100);

export const STAT_UPGRADES: Record<StatId, StatUpgrade> = {
  hp: { id: "hp", name: "Vitality", icon: "heart", color: "#ef4444", step: 12, cap: Infinity, describe: (n) => t("+{n} max HP", { n }) },
  power: { id: "power", name: "Might", icon: "hammer", color: "#f59e0b", step: 0.07, cap: Infinity, describe: (n) => t("+{n}% word damage", { n: pct(n) }) },
  armor: { id: "armor", name: "Toughness", icon: "shield", color: "#64748b", step: 0.03, cap: 0.3, describe: (n) => t("+{n}% armor", { n: pct(n) }) },
  crit: { id: "crit", name: "Precision", icon: "star", color: "#f97316", step: 0.03, cap: 0.3, describe: (n) => t("+{n}% critical chance", { n: pct(n) }) },
  luck: { id: "luck", name: "Fortune", icon: "quill", color: "#a855f7", step: 0.02, cap: 0.1, describe: (n) => t("+{n}% chance for enchanted letters", { n: pct(n) }) },
};

export const STAT_ORDER: StatId[] = ["hp", "power", "armor", "crit", "luck"];

export type Upgrade = { kind: "stat"; id: StatId } | { kind: "charm"; id: CharmId } | { kind: "pet"; id: PetId };

const round2 = (n: number) => Math.round(n * 100) / 100;

function statValue(run: RunState, id: Exclude<StatId, "hp">) {
  return run[id];
}

/**
 * Points an upgrade costs. Each stat gets dearer every {@link STAT_COST_EVERY} raises; a charm rank or a pet
 * level costs its current rank or level (★ → ★★ costs 1, ★★ → ★★★ costs 2).
 */
export const STAT_COST_EVERY = 3;

export function upgradeCost(run: RunState, u: Upgrade): number {
  if (u.kind === "charm") return run.charms[u.id] ?? 1;
  if (u.kind === "pet") return run.pets[u.id] ?? 1;
  return 1 + Math.floor((run.upgrades[u.id] ?? 0) / STAT_COST_EVERY);
}

/** Whether this can still go up: a stat below its cap, an owned charm below ★★★, an owned pet below Lv 3. */
export function isMaxed(run: RunState, u: Upgrade): boolean {
  if (u.kind === "charm") return (run.charms[u.id] ?? 3) >= 3;
  if (u.kind === "pet") return (run.pets[u.id] ?? 3) >= 3;
  if (u.id === "hp") return false;
  return statValue(run, u.id) >= STAT_UPGRADES[u.id].cap - 1e-9;
}

export function canUpgrade(run: RunState, u: Upgrade): boolean {
  return !isMaxed(run, u) && run.points >= upgradeCost(run, u);
}

/** Spends the upgrade's points. */
export function applyUpgrade(run: RunState, u: Upgrade): RunState {
  if (!canUpgrade(run, u)) return run;
  const next = { ...run, points: run.points - upgradeCost(run, u) };
  if (u.kind === "charm") return { ...next, charms: { ...run.charms, [u.id]: ((run.charms[u.id] ?? 0) + 1) as CharmRank } };
  if (u.kind === "pet") return { ...next, pets: { ...run.pets, [u.id]: ((run.pets[u.id] ?? 0) + 1) as PetLevel } };
  const stat = STAT_UPGRADES[u.id];
  const raised = { ...next, upgrades: { ...run.upgrades, [u.id]: (run.upgrades[u.id] ?? 0) + 1 } };
  if (u.id === "hp") return { ...raised, maxHp: run.maxHp + stat.step, hp: run.hp + stat.step };
  return { ...raised, [u.id]: Math.min(stat.cap, round2(statValue(run, u.id) + stat.step)) };
}

/** "Sparky Lv 2 → 3" style label for the upgrade list. */
export function upgradeName(u: Upgrade): string {
  if (u.kind === "stat") return t(STAT_UPGRADES[u.id].name);
  if (u.kind === "charm") return td(CHARMS[u.id].name);
  return PETS[u.id].name;
}
