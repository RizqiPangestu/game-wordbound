import type { PetId, PetState, RunState } from "./types";

export interface PetLevel {
  cooldown: number;
  /** sparky: damage · bloom: fraction of enemy damage blocked · pocket: unused */
  value: number;
  /** bloom: turns the shield lasts */
  turns?: number;
  description: string;
}

export interface PetDef {
  id: PetId;
  name: string;
  role: string;
  skill: string;
  levels: [PetLevel, PetLevel, PetLevel];
}

export const PETS: Record<PetId, PetDef> = {
  sparky: {
    id: "sparky",
    name: "Sparky",
    role: "Attacker",
    skill: "Fire Breath",
    levels: [
      { cooldown: 5, value: 12, description: "Breathes fire for 12 damage. Ignores armor." },
      { cooldown: 4, value: 18, description: "Breathes fire for 18 damage. Ignores armor." },
      { cooldown: 4, value: 26, description: "Breathes fire for 26 damage and poisons the enemy." },
    ],
  },
  pocket: {
    id: "pocket",
    name: "Pocket",
    role: "Treasure finder",
    skill: "Rummage",
    levels: [
      { cooldown: 7, value: 0, description: "Finds a random item: Heal Potion, Purity Crystal or (rarely) Swap Letters." },
      { cooldown: 6, value: 0, description: "Finds a random item and enchants one letter tile." },
      { cooldown: 5, value: 0, description: "Finds a random item and enchants two letter tiles." },
    ],
  },
  bloom: {
    id: "bloom",
    name: "Bloom",
    role: "Protector",
    skill: "Petal Shield",
    levels: [
      { cooldown: 5, value: 0.35, turns: 3, description: "Shields you for 3 turns: enemy hits deal 30% less." },
      { cooldown: 5, value: 0.4, turns: 4, description: "Shields you for 4 turns: enemy hits deal 35% less." },
      { cooldown: 5, value: 0.45, turns: 4, description: "Shields you for 4 turns: enemy hits deal 40% less. Also cures poison." },
    ],
  },
};

export const PET_ORDER: PetId[] = ["sparky", "pocket", "bloom"];

/** Pets start each battle half charged so they cannot open every fight. They act on their own when ready. */
export function initialPetCooldown(id: PetId, level: 1 | 2 | 3) {
  return Math.ceil(PETS[id].levels[level - 1].cooldown / 2);
}

/** The pet that comes along, with its level. */
export function activePet(run: Pick<RunState, "pet" | "pets">): PetState | null {
  const level = run.pet ? run.pets[run.pet] : undefined;
  return run.pet && level ? { id: run.pet, level } : null;
}
