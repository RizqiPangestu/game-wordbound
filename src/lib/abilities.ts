import { t } from "./i18n";
import type { AbilityKind, EnemyAbility } from "./types";
import type { IconName } from "../components/art/Icons";

export interface AbilityInfo {
  name: string;
  icon: IconName;
  color: string;
}

export const ABILITY_INFO: Record<AbilityKind, AbilityInfo> = {
  heavy: { name: "Heavy hit", icon: "crit", color: "#f97316" },
  double: { name: "Double strike", icon: "double", color: "#ef4444" },
  lifesteal: { name: "Lifesteal", icon: "lifesteal", color: "#ec4899" },
  poison: { name: "Poison", icon: "poison", color: "#65a30d" },
  freeze: { name: "Freeze tiles", icon: "freeze", color: "#0ea5e9" },
  weaken: { name: "Armor break", icon: "shatter", color: "#14b8a6" },
  guard: { name: "Guard", icon: "shield", color: "#64748b" },
  heal: { name: "Heal", icon: "heart", color: "#22c55e" },
  stone: { name: "Stone letters", icon: "stone", color: "#78716c" },
};

export function describeAbility(a: EnemyAbility): string {
  switch (a.kind) {
    case "heavy":
      return t("Hits for {n}× damage.", { n: a.value ?? 1.7 });
    case "double":
      return t("Attacks twice in one turn.");
    case "lifesteal":
      return t("Heals for {n}% of the damage it deals.", { n: Math.round((a.value ?? 0.5) * 100) });
    case "poison":
      return t("Poisons you: {n} damage per turn for {turns} turns.", { n: a.value ?? 2, turns: a.turns ?? 3 });
    case "freeze":
      return t("Locks {n} of your tiles for {turns} turns.", { n: a.value ?? 2, turns: a.turns ?? 2 });
    case "weaken":
      return t("Breaks your armor: +30% damage taken for {turns} turns.", { turns: a.turns ?? 3 });
    case "guard":
      return t("Blocks {n}% of your next word. Any word breaks it.", { n: Math.round((a.value ?? 0.5) * 100) });
    case "stone": {
      const n = a.value ?? 1;
      return t(n === 1 ? "Turns {n} tile to stone until a Purity Crystal or the land's boss falls." : "Turns {n} tiles to stone until a Purity Crystal or the land's boss falls.", { n });
    }
    case "heal":
      return t("Recovers {n}% of its max HP when hurt.", { n: Math.round((a.value ?? 0.1) * 100) });
  }
}
