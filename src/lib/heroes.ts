import type { HeroId, RunState } from "./types";

/** Chance for any word to be a critical hit, before character and level bonuses. */
export const LUCKY_CRIT_CHANCE = 0.08;

/**
 * The characters a player can pick, for the adventure and for PvP. Their stats work the same in both.
 * In the adventure they are added on top of what upgrades and bosses give (`heroStats`).
 */
export interface HeroDef {
  id: HeroId;
  name: string;
  species: string;
  /** What this character is best at, in one or two words. */
  role: string;
  /** One sentence on how playing this character feels. */
  description: string;
  /** Color of its scarf or cape, used for its name and stat bars too. */
  color: string;
  /** Max HP at the start of an adventure. */
  hp: number;
  /** Multiplies all word damage. */
  power: number;
  /** Fraction of incoming damage blocked. */
  armor: number;
  /** Added to the critical-hit chance. */
  crit: number;
  /** Chance for each new letter tile to arrive enchanted (a power-up tile). */
  tileChance: number;
  /** Most enchanted tiles that random spawns can put on the board. */
  maxTiles: number;
  /** Chance for a word to trigger a random enchantment without an enchanted tile. */
  passiveChance: number;
  /** Multiplies the trigger chance of charms. */
  charmLuck: number;
}

export const HEROES: Record<HeroId, HeroDef> = {
  pip: {
    id: "pip",
    name: "Pip",
    species: "Fox",
    role: "All-rounder",
    description: "No weak spot, and a lucky streak: lands critical hits more often than anyone.",
    color: "#3fb357",
    hp: 100,
    power: 1,
    armor: 0,
    crit: 0.14,
    tileChance: 0.07,
    maxTiles: 3,
    passiveChance: 0,
    charmLuck: 1,
  },
  bruna: {
    id: "bruna",
    name: "Bruna",
    species: "Bear",
    role: "Heavy hitter",
    description: "Every word lands like a hammer. Fewer HP, so end fights quickly.",
    color: "#dc2626",
    hp: 90,
    power: 1.2,
    armor: 0,
    crit: 0,
    tileChance: 0.05,
    maxTiles: 3,
    passiveChance: 0,
    charmLuck: 1,
  },
  bodo: {
    id: "bodo",
    name: "Bodo",
    species: "Badger",
    role: "Guardian",
    description: "Hides behind a thick dictionary that blocks part of every hit. Hits a little softer.",
    color: "#2563eb",
    hp: 106,
    power: 0.92,
    armor: 0.12,
    crit: 0,
    tileChance: 0.05,
    maxTiles: 3,
    passiveChance: 0,
    charmLuck: 1,
  },
  luma: {
    id: "luma",
    name: "Luma",
    species: "Rabbit",
    role: "Enchanter",
    description: "New letters often arrive as power-up tiles. Save them up for one big word.",
    color: "#9333ea",
    hp: 95,
    power: 0.95,
    armor: 0,
    crit: 0,
    tileChance: 0.16,
    maxTiles: 5,
    passiveChance: 0,
    charmLuck: 1,
  },
  orin: {
    id: "orin",
    name: "Orin",
    species: "Owl",
    role: "Mystic",
    description: "Any word can trigger a power-up by itself, with no special tile. Charms trigger more often too.",
    color: "#0d9488",
    hp: 96,
    power: 0.95,
    armor: 0,
    crit: 0,
    tileChance: 0.05,
    maxTiles: 3,
    passiveChance: 0.28,
    charmLuck: 1.3,
  },
};

export const HERO_ORDER: HeroId[] = ["pip", "bruna", "bodo", "luma", "orin"];

/** The scarf or cape colour of the second player in a duel when both picked the same hero. */
export const TWIN_ACCENT = "#f59e0b";

export function isHeroId(value: unknown): value is HeroId {
  return typeof value === "string" && Object.hasOwn(HEROES, value);
}

/** A run's fighting stats: what it earned so far, plus what its character brings. */
export function heroStats(run: Pick<RunState, "hero" | "power" | "armor" | "crit" | "luck">) {
  const hero = HEROES[run.hero];
  return { power: run.power * hero.power, armor: run.armor + hero.armor, crit: run.crit + hero.crit, luck: run.luck };
}

const pct = (n: number) => `${Math.round(n * 100)}%`;

/** What the character picker compares: a bar (0..1, longest for the best character) and the exact number. */
export function heroRatings(id: HeroId) {
  const all = Object.values(HEROES);
  const hero = HEROES[id];
  const share = (pick: (h: HeroDef) => number) => pick(hero) / Math.max(...all.map(pick));
  /** HP and damage only differ by some percent, so their bars start at the lowest value to make that visible. */
  const spread = (pick: (h: HeroDef) => number) => {
    const values = all.map(pick);
    const min = Math.min(...values);
    return 0.35 + 0.65 * ((pick(hero) - min) / (Math.max(...values) - min));
  };
  return [
    { label: "Health", value: spread((h) => h.hp), text: `${hero.hp} HP` },
    { label: "Word damage", value: spread((h) => h.power), text: `×${hero.power.toFixed(2)}` },
    { label: "Armor", value: share((h) => h.armor), text: pct(hero.armor) },
    { label: "Critical chance", value: share((h) => LUCKY_CRIT_CHANCE + h.crit), text: pct(LUCKY_CRIT_CHANCE + hero.crit) },
    { label: "Power-up tiles", value: share((h) => h.tileChance), text: pct(hero.tileChance) },
    { label: "Passive skill", value: share((h) => h.passiveChance), text: pct(hero.passiveChance) },
  ] as const;
}
