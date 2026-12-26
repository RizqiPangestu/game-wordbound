import type { Attribute } from "./types";

export interface AttributeInfo {
  name: string;
  short: string;
  description: string;
  howToGet: string;
  color: string;
}

export const ATTRIBUTES: Record<Attribute, AttributeInfo> = {
  crit: {
    name: "Critical",
    short: "Crit",
    description: "Guaranteed critical hit for 1.25× damage. Two tiles in one word: ×1.56.",
    howToGet: "Appears at random, or from a 5-letter word.",
    color: "#f59e0b",
  },
  double: {
    name: "Double Damage",
    short: "×2",
    description: "Doubles the word's damage. Two tiles in one word make ×4.",
    howToGet: "Earned by spelling a word of 6+ letters.",
    color: "#f97316",
  },
  freeze: {
    name: "Freeze",
    short: "Freeze",
    description: "The enemy skips its next turn; two tiles: its next 2 turns. It can't be frozen again right after thawing.",
    howToGet: "Rare random spawn.",
    color: "#38bdf8",
  },
  poison: {
    name: "Poison",
    short: "Poison",
    description: "Poisons the enemy for 3 turns (two tiles: 6 turns). Damage grows with word length.",
    howToGet: "Appears at random.",
    color: "#84cc16",
  },
  lifesteal: {
    name: "Lifesteal",
    short: "Drain",
    description: "Heals you for 40% of the damage dealt (two tiles: 80%).",
    howToGet: "Appears at random.",
    color: "#ec4899",
  },
  dodge: {
    name: "Dodge",
    short: "Dodge",
    description: "Stores a dodge charge per tile; each evades one enemy attack (max 2).",
    howToGet: "Earned from a 5-letter word.",
    color: "#a78bfa",
  },
  shatter: {
    name: "Shatter",
    short: "Shatter",
    description: "Breaks the enemy's armor for 3 turns: armor ignored, +25% damage (two tiles: +50%).",
    howToGet: "Appears at random.",
    color: "#14b8a6",
  },
};

export const ATTRIBUTE_ORDER: Attribute[] = [
  "crit", "double", "freeze", "poison", "lifesteal", "dodge", "shatter",
];

/** Weights for random spawns; double and dodge are mostly earned. How often they spawn depends on the character (`tileChance` in heroes.ts). */
export const RANDOM_ATTR_WEIGHTS: [Attribute, number][] = [
  ["crit", 30],
  ["poison", 22],
  ["shatter", 18],
  ["lifesteal", 16],
  ["freeze", 12],
];

