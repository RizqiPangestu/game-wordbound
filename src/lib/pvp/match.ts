import type { AttrCounts } from "../combat";
import type { Attribute, CharmId, EquippedCharm, PetId, PetState } from "../types";

/**
 * What the browser needs to show a PvP match. The rules run on the PvP server (the game-room-server repo, in Go),
 * which sends these events; each browser turns them into its own words.
 */

/** Player 1 or player 2. */
export type Seat = 0 | 1;
export const other = (seat: Seat): Seat => (seat === 0 ? 1 : 0);

/** A logged-in player's stats as their adventure saved them. The hero's own stats come on top (`heroStats`). */
export interface AdventureStats {
  level: number;
  maxHp: number;
  power: number;
  armor: number;
  crit: number;
  luck: number;
}

/** What a player brings from their adventure: stats, charms and pet, but no items. Guests bring nothing. */
export interface Loadout {
  charms: EquippedCharm[];
  pet: PetState | null;
  /** Null (or missing, from an older server) for a guest. */
  stats?: AdventureStats | null;
}

export type Hp = [number, number];

/** What happened, in order. `hp` is both players' HP right after the event. */
export type MatchEvent =
  | {
      type: "word";
      by: Seat;
      word: string;
      damage: number;
      crit: boolean;
      /** Enchantments that took part, with how many tiles stacked. */
      attrs: AttrCounts;
      /** The enchantment added by the character's passive skill. */
      passive: Attribute | null;
      /** The other player dodged: no damage, and no effects on them. */
      dodged: boolean;
      healed: number;
      poisoned: number;
      freeze: "frozen" | "resisted" | null;
      dodgeGained: number;
      /** The attacker's charms that triggered with this word. */
      charms: CharmId[];
      /** The other player's charms that triggered against it (Swift Feather, Iron Buckler, Thorn Ring). */
      guards: CharmId[];
      /** Damage Thorn Ring sent back to the attacker. */
      reflected: number;
      /** Bloom's shield softened the hit. */
      shielded: boolean;
      hp: Hp;
    }
  /** A start-of-turn charm: Sun Amulet heals, Cleansing Bell cures poison and broken armor. */
  | { type: "charm"; by: Seat; charm: CharmId; healed: number; hp: Hp }
  /** A pet acting at the start of its player's turn. */
  | { type: "pet"; by: Seat; pet: PetId; damage: number; burn: boolean; enchanted: number; shield: number; hp: Hp }
  | { type: "poison"; target: Seat; damage: number; hp: Hp }
  | { type: "skip"; target: Seat; reason: "frozen" | "timeout" }
  /** Passed the turn for new letters. */
  | { type: "swap"; by: Seat }
  /** Their board had no possible word, so it was reshuffled for free. Only sent to that player. */
  | { type: "reshuffle"; by: Seat };
