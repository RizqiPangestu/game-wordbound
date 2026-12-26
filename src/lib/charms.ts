import type { IconName } from "../components/art/Icons";
import { t, type TextKey } from "./i18n";
import type { CharmId, CharmRank, EquippedCharm, RunState } from "./types";

/** How many charms can be taken into one battle. */
export const MAX_EQUIPPED = 3;

export type CharmTrigger = "word" | "hit" | "turn";

export interface CharmDef {
  id: CharmId;
  name: string;
  icon: IconName;
  color: string;
  /** When the charm rolls: on your word, when an enemy hits you, or at the start of your turn. */
  trigger: CharmTrigger;
  /** Chance to trigger at rank 1, 2 and 3. */
  chance: [number, number, number];
  /** Effect size; see `describe`. */
  value: number;
  describe: (value: number) => string;
}

const pct = (n: number) => `${Math.round(n * 100)}%`;

export const CHARMS: Record<CharmId, CharmDef> = {
  eagle: {
    id: "eagle",
    icon: "crit",
    name: "Eagle Eye",
    color: "#f59e0b",
    trigger: "word",
    chance: [0.1, 0.14, 0.18],
    value: 1.5,
    describe: (v) => t("your word becomes a critical hit (×{v}).", { v }),
  },
  fang: {
    id: "fang",
    icon: "lifesteal",
    name: "Vampire Fang",
    color: "#ec4899",
    trigger: "word",
    chance: [0.2, 0.27, 0.35],
    value: 0.3,
    describe: (v) => t("heal for {v} of your word's damage.", { v: pct(v) }),
  },
  venom: {
    id: "venom",
    icon: "poison",
    name: "Venom Vial",
    color: "#84cc16",
    trigger: "word",
    chance: [0.18, 0.24, 0.3],
    value: 3,
    describe: (v) => t("your word poisons the enemy for {v} turns.", { v }),
  },
  frost: {
    id: "frost",
    icon: "freeze",
    name: "Frost Shard",
    color: "#38bdf8",
    trigger: "word",
    chance: [0.08, 0.11, 0.14],
    value: 1,
    describe: () => t("your word freezes the enemy: it skips its next attack."),
  },
  quill: {
    id: "quill",
    icon: "quill",
    name: "Enchanter's Quill",
    color: "#a855f7",
    trigger: "word",
    chance: [0.25, 0.35, 0.45],
    value: 1,
    describe: () => t("a new letter tile arrives enchanted."),
  },
  buckler: {
    id: "buckler",
    icon: "shield",
    name: "Iron Buckler",
    color: "#64748b",
    trigger: "hit",
    chance: [0.25, 0.32, 0.4],
    value: 0.4,
    describe: (v) => t("block {v} of an enemy hit.", { v: pct(v) }),
  },
  thorn: {
    id: "thorn",
    icon: "thorn",
    name: "Thorn Ring",
    color: "#16a34a",
    trigger: "hit",
    chance: [0.25, 0.32, 0.4],
    value: 0.5,
    describe: (v) => t("reflect {v} of the damage you take back at the enemy.", { v: pct(v) }),
  },
  feather: {
    id: "feather",
    icon: "dodge",
    name: "Swift Feather",
    color: "#a78bfa",
    trigger: "hit",
    chance: [0.08, 0.11, 0.14],
    value: 1,
    describe: () => t("dodge an enemy attack completely."),
  },
  sun: {
    id: "sun",
    icon: "sun",
    name: "Sun Amulet",
    color: "#facc15",
    trigger: "turn",
    chance: [0.25, 0.32, 0.4],
    value: 0.06,
    describe: (v) => t("recover {v} of your max HP.", { v: pct(v) }),
  },
  bell: {
    id: "bell",
    icon: "bell",
    name: "Cleansing Bell",
    color: "#22d3ee",
    trigger: "turn",
    chance: [0.25, 0.32, 0.4],
    value: 1,
    describe: () => t("cure poison or broken armor."),
  },
};

export const CHARM_ORDER: CharmId[] = [
  "eagle", "fang", "venom", "frost", "quill", "buckler", "thorn", "feather", "sun", "bell",
];

const TRIGGER_TEXT: Record<CharmTrigger, TextKey> = {
  word: "When you attack",
  hit: "When an enemy hits you",
  turn: "At the start of your turn",
};

/** `luck` comes from the character (`charmLuck` in heroes.ts). */
export function charmChance(id: CharmId, rank: CharmRank, luck = 1) {
  return Math.min(1, CHARMS[id].chance[rank - 1] * luck);
}

/** "When you attack, 14% chance: your word becomes a critical hit (×1.5)." */
export function describeCharm(id: CharmId, rank: CharmRank, luck = 1) {
  const c = CHARMS[id];
  return t("{when}, {chance} chance: {effect}", {
    when: t(TRIGGER_TEXT[c.trigger]),
    chance: pct(charmChance(id, rank, luck)),
    effect: c.describe(c.value),
  });
}

export function equippedCharms(run: Pick<RunState, "charms" | "equipped">): EquippedCharm[] {
  return run.equipped
    .filter((id) => run.charms[id])
    .slice(0, MAX_EQUIPPED)
    .map((id) => ({ id, rank: run.charms[id] as CharmRank }));
}
