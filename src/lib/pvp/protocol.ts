import type { CharmId, HeroId, Lang, PetState, StageId, Tile } from "../types";
import type { Hp, Loadout, MatchEvent, Seat } from "./match";

/**
 * Messages between a browser and the PvP server (the game-room-server repo, in Go), as JSON over one WebSocket.
 * The server has its own copy of these messages and numbers: change both together, and raise PROTOCOL.
 * Browsers only say what they want to do; the server decides what happens and sends the result.
 */

export const PROTOCOL = 2;
export const TURN_MS = 30_000;
/** How long a player who lost connection may take to come back. */
export const RECONNECT_MS = 30_000;
/** Missed turns in a row before a player who isn't doing anything loses. */
export const MAX_MISSED_TURNS = 3;
export const MAX_NICKNAME = 14;
export const CODE_LENGTH = 5;

export type BestOf = 1 | 3;

/** Gold a room's host can put on a match. 0 is a free match. Each player puts this in; the winner takes both. */
export const BET_OPTIONS = [0, 25, 50, 100, 250, 500] as const;
export type Bet = (typeof BET_OPTIONS)[number];

/** A logged-in player: the server reads their charms, pet and gold from the account. */
export interface Auth {
  username: string;
  token: string;
}

export type ClientMessage =
  | { type: "create"; v: number; nickname: string; hero: HeroId; lang: Lang; bestOf: BestOf; auth: Auth | null }
  | { type: "join"; v: number; nickname: string; hero: HeroId; code: string; auth: Auth | null }
  /** Back after a lost connection or a page reload. */
  | { type: "rejoin"; v: number; code: string; token: string }
  /** Only the room's host, and only before a match. */
  | { type: "bestOf"; bestOf: BestOf }
  /** Only the room's host, and only before a match. */
  | { type: "bet"; bet: Bet }
  | { type: "hero"; hero: HeroId }
  /** The match starts once both players are ready. Also used for a rematch. */
  | { type: "ready"; ready: boolean }
  | { type: "word"; tiles: number[] }
  | { type: "swap" }
  | { type: "leave" };

export type PvpError =
  | "version"
  | "badRequest"
  | "noRoom"
  | "roomFull"
  | "serverFull"
  | "short"
  | "unknown"
  | "tiles"
  | "notYourTurn"
  /** The login didn't work, or this server can't read accounts. */
  | "account"
  /** A gold match needs both players logged in, with enough gold. */
  | "bet";

/** Why the server closed a room or let a player go. */
export type ByeReason = "left" | "idle" | "restart" | "replaced";

export type ServerMessage =
  | { type: "welcome"; token: string; code: string }
  /** Everything this player may know. Sent after every change; `events` says what led to it. */
  | { type: "room"; room: RoomView; events: MatchEvent[] }
  | { type: "error"; error: PvpError }
  | { type: "bye"; reason: ByeReason }
  /** A gold match was paid out. `gold` is the player's gold now, or null if the account couldn't be updated. */
  | { type: "settled"; gold: number | null; won: boolean; bet: number }
  /** Keeps the connection alive and lets the browser notice a dead one. */
  | { type: "ping" };

export interface PlayerView {
  nickname: string;
  hero: HeroId;
  ready: boolean;
  connected: boolean;
  /** Logged in: brings a loadout and can play for gold. */
  account: boolean;
  /** Gold on the account, or null for a guest. */
  gold: number | null;
  loadout: Loadout;
}

/** lobby: before the first match · playing · break: between two rounds · over: the match has a winner */
export type RoomPhase = "lobby" | "playing" | "break" | "over";
export type RoundEnd = "ko" | "left" | "disconnected" | "idle";

export interface RoomView {
  code: string;
  lang: Lang;
  bestOf: BestOf;
  bet: Bet;
  phase: RoomPhase;
  you: Seat;
  host: Seat;
  players: [PlayerView | null, PlayerView | null];
  match: MatchView | null;
}

/** What both players can see of a fighter. The board is left out on purpose: it's secret. */
export interface FighterView {
  nickname: string;
  hero: HeroId;
  hp: number;
  maxHp: number;
  poison: { perTurn: number; turns: number } | null;
  shatter: number;
  shatterStacks: number;
  frozen: boolean;
  dodge: number;
  charms: { id: CharmId; rank: 1 | 2 | 3 }[];
  pet: PetState | null;
  petCd: number;
  shield: { value: number; turns: number } | null;
  words: number;
  longestWord: string;
  biggestHit: number;
}

export interface MatchView {
  /** Changes with every new match and round, so the browser knows when to start a fresh fight. */
  id: number;
  round: number;
  wins: Hp;
  stage: StageId;
  first: Seat;
  turn: Seat;
  /** Milliseconds until this turn runs out, or until the next round during a break. */
  timeLeft: number;
  fighters: [FighterView, FighterView];
  /** Your own letters. */
  board: Tile[];
  roundWinner: Seat | null;
  roundEnd: RoundEnd | null;
  winner: Seat | null;
}

/** Trims a nickname, drops control and invisible characters, and cuts it to length. Empty = not allowed. */
export function cleanNickname(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const visible = raw.normalize("NFC").replace(/[\p{C}\p{Z}\s]+/gu, " ").trim();
  return [...visible].slice(0, MAX_NICKNAME).join("").trim();
}

export function cleanCode(raw: unknown): string {
  return typeof raw === "string" ? raw.toUpperCase().replace(/[^A-Z]/g, "").slice(0, CODE_LENGTH) : "";
}
