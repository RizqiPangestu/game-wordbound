/** The language of a run: its words, letters and on-screen text. */
export type Lang = "en" | "id";

/** Playable characters; stats are in `heroes.ts`. */
export type HeroId = "pip" | "bruna" | "bodo" | "luma" | "orin";

export type Attribute =
  | "crit"
  | "double"
  | "freeze"
  | "poison"
  | "lifesteal"
  | "dodge"
  | "shatter";

export interface Tile {
  id: number;
  /** Lowercase letter, or "qu" for the combined Qu tile. */
  letter: string;
  attr: Attribute | null;
  /** Turns this tile stays frozen by an enemy (0 = usable). */
  frozen: number;
  /** Turned to stone by an enemy: unusable until a Purity Crystal or the land's boss falls. */
  stone: boolean;
}

export type StageId =
  | "jungle"
  | "graveyard"
  | "pirates"
  | "desert"
  | "greek"
  | "bacteria"
  | "castle"
  | "frost"
  | "candy"
  | "volcano"
  | "abyss"
  | "clockwork"
  | "neon"
  | "sky"
  | "gotham";

export type AbilityKind =
  | "poison"
  | "freeze"
  | "weaken"
  | "heal"
  | "heavy"
  | "lifesteal"
  | "double"
  | "guard"
  | "stone";

export interface EnemyAbility {
  kind: AbilityKind;
  /** Chance (0..1) this ability is used on a given enemy turn. */
  chance: number;
  label: string;
  /**
   * poison: damage per turn · freeze: tiles frozen · heavy: damage multiplier ·
   * heal: fraction of max HP · lifesteal: fraction of damage healed ·
   * guard: fraction of the next word's damage blocked · stone: tiles turned to stone ·
   * weaken/double: unused
   */
  value?: number;
  turns?: number;
}

export interface EnemyDef {
  id: string;
  name: string;
  art: string;
  flavor: string;
  hp: number;
  atk: [number, number];
  /** Fraction of incoming word damage blocked (0..1). */
  armor: number;
  abilities: EnemyAbility[];
  boss: boolean;
  /** Seconds between attacks for a timed enemy; null = normal turn-based enemy. */
  timer: number | null;
  /** Position on the difficulty curve (0 = first fight of the game). */
  fight: number;
}

export interface StageDef {
  id: StageId;
  name: string;
  subtitle: string;
  /** Five regular enemies (easiest first) followed by the boss. */
  enemies: EnemyDef[];
}

export type PetId = "sparky" | "pocket" | "bloom";

export type PetLevel = 1 | 2 | 3;

export interface PetState {
  id: PetId;
  level: PetLevel;
}

export interface Items {
  heal: number;
  purity: number;
  swap: number;
}

/** Passive "stats items". Each one triggers by chance. Bought in the shop, ranked up with level-up points. */
export type CharmId =
  | "eagle"
  | "buckler"
  | "fang"
  | "quill"
  | "thorn"
  | "feather"
  | "venom"
  | "frost"
  | "sun"
  | "bell";

export type CharmRank = 1 | 2 | 3;

export interface EquippedCharm {
  id: CharmId;
  rank: CharmRank;
}

export interface RunStats {
  words: number;
  longestWord: string;
  biggestHit: number;
  defeated: number;
}

/** What a level-up point can raise besides charms and pets. See `STAT_UPGRADES` in progression.ts. */
export type StatId = "hp" | "power" | "armor" | "crit" | "luck";

export interface RunState {
  version: 7;
  /** Picked when the account is made. It stays for the whole adventure. */
  lang: Lang;
  /** Picked when the account is made, like the language. */
  hero: HeroId;
  /** The land the hero is in now (index in `STAGES`). The carried board and statuses belong to it. */
  stage: number;
  /** Enemies beaten in each land, in road order. A land is cleared when its boss is beaten. */
  progress: Partial<Record<StageId, number>>;
  hp: number;
  maxHp: number;
  /** Word damage multiplier earned so far. The character's own stats come on top: see `heroStats`. */
  power: number;
  /** Fraction of enemy damage the hero blocks (from upgrades). */
  armor: number;
  /** Extra critical-hit chance (from upgrades). */
  crit: number;
  /** Extra chance for a new letter to arrive enchanted (from upgrades). */
  luck: number;
  level: number;
  /** EXP collected towards the next level. */
  exp: number;
  /** Level-up points not spent yet. They raise a stat, rank up a charm or level up a pet. */
  points: number;
  /** How many times each stat was raised. Each raise costs more points than the one before. */
  upgrades: Partial<Record<StatId, number>>;
  /** Earned from every win, spent in the shop. */
  gold: number;
  items: Items;
  /** Charms owned, with their rank. */
  charms: Partial<Record<CharmId, CharmRank>>;
  /** Charms taken into battle (max 3). */
  equipped: CharmId[];
  /** Pets owned, with their level. */
  pets: Partial<Record<PetId, PetLevel>>;
  /** The pet that comes along (one of `pets`), or none. */
  pet: PetId | null;
  /** Seeds where the lands sit on the world map. */
  mapSeed: number;
  stats: RunStats;
  /** The last land is cleared. The adventure stays playable: every land can still be fought. */
  finished: boolean;
  /** Letter board carried between fights of the same land (null = deal a new one). */
  board: Tile[] | null;
  /** Hero statuses carried between fights of the same land (null = clean). */
  status: PlayerStatus | null;
}

export interface DotStatus {
  perTurn: number;
  turns: number;
}

export interface PlayerStatus {
  poison: DotStatus | null;
  /** Turns the hero takes extra damage (armor reduced). */
  weaken: number;
  /** Stored dodge charges; each one fully evades one enemy action. */
  dodge: number;
  /** Bloom's Petal Shield: blocks a fraction of enemy damage for some turns. */
  shield: { value: number; turns: number } | null;
}

export interface EnemyStatus {
  poison: DotStatus | null;
  /** Turns the enemy will skip (0 = not frozen). Each Freeze tile in a word adds one. */
  frozen: number;
  /** Turns during which freeze cannot be applied again. */
  freezeImmune: number;
  /** Turns the enemy's armor is shattered. */
  shatter: number;
  /** Shatter tiles behind the current shatter: each adds `SHATTER_BONUS` damage. */
  shatterStacks: number;
  /** Fraction of the next word's damage blocked (0 = no guard). */
  guard: number;
}

export interface BattleStats {
  words: number;
  longestWord: string;
  biggestHit: number;
}

export interface BattleState {
  enemy: EnemyDef;
  enemyHp: number;
  enemyStatus: EnemyStatus;
  hp: number;
  maxHp: number;
  power: number;
  armor: number;
  crit: number;
  /** Extra chance for a new letter to arrive enchanted. */
  luck: number;
  charms: EquippedCharm[];
  /** Which character is fighting: decides power-up tiles and passive skills. */
  hero: HeroId;
  status: PlayerStatus;
  board: Tile[];
  /** Tile ids in the order they were picked. */
  selected: number[];
  items: Items;
  pet: PetState | null;
  petCd: number;
  turn: number;
  /** The enemy's telegraphed next move; null means a basic attack. */
  intent: EnemyAbility | null;
  stats: BattleStats;
}
