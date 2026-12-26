import { Bodo } from "./heroes/bodo";
import { Bruna } from "./heroes/bruna";
import { Luma } from "./heroes/luma";
import { Orin } from "./heroes/orin";
import { Pip } from "./heroes/pip";

/**
 * The five heroes: sculpted animals (sculpt.tsx) in real clothes. Each faces the camera; the stage turns it to the right.
 * `accent` is the scarf, cape or robe colour, which a duel changes when both players pick the same hero.
 */
export interface HeroModelProps {
  accent: string;
}

export const HERO_MODELS = { pip: Pip, bruna: Bruna, bodo: Bodo, luma: Luma, orin: Orin };
