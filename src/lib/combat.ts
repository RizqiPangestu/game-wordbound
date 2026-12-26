import { ATTRIBUTES, RANDOM_ATTR_WEIGHTS } from "./attributes";
import { CHARMS, charmChance } from "./charms";
import { HEROES, LUCKY_CRIT_CHANCE, type HeroDef } from "./heroes";
import { getLang, t as tr, td } from "./i18n";
import { lengthMultiplier, letterValue, makeTile, wordOf } from "./letters";
import { PETS, initialPetCooldown } from "./pets";
import type { SfxName } from "./audio";
import type {
  Attribute,
  BattleState,
  CharmId,
  EnemyAbility,
  EquippedCharm,
  EnemyDef,
  HeroId,
  Items,
  Lang,
  PetState,
  PlayerStatus,
  Tile,
} from "./types";

export type Rng = () => number;
export type Actor = "hero" | "enemy" | "pet";
export type ActorAnim = "attack" | "hurt" | "heal" | "cast" | "dodge";

export type Side = "hero" | "enemy";
/** slash: a word landing · venom / frost: poison spewed or cold breath blown from `from` to `target`. */
export type EffectKind = "slash" | "heal" | "drain" | "stone" | "venom" | "frost";

/** How a word's slash looks: each power-up has its own. */
export interface SlashStyle {
  /** Red, with a burst: a critical hit. */
  crit?: boolean;
  /** Two slashes crossing: double damage. */
  double?: boolean;
  /** A thrust straight through: the target's armor is shattered. */
  pierce?: boolean;
}

export type FxEvent =
  | { type: "float"; target: Side; text: string; tone: FloatTone }
  | { type: "fx"; fx: EffectKind; target: Side; from?: Side; slash?: SlashStyle }
  | { type: "anim"; actor: Actor; anim: ActorAnim }
  | { type: "sfx"; name: SfxName }
  | { type: "log"; text: string };

export type FloatTone = "damage" | "crit" | "heal" | "poison" | "freeze" | "info" | "bad" | "charm";

export interface StepResult {
  state: BattleState;
  events: FxEvent[];
}

export const MAX_ITEMS = 9;
/** What a character's passive skill can trigger. Double damage stays something you have to earn. */
const PASSIVE_ATTR_WEIGHTS: [Attribute, number][] = [
  ["crit", 25],
  ["poison", 22],
  ["lifesteal", 20],
  ["shatter", 15],
  ["dodge", 10],
  ["freeze", 8],
];
export const CRIT_MULT = 1.25;
export const LUCKY_CRIT_MULT = 1.5;
const WEAKEN_MULT = 1.3;
/** Extra word damage per Shatter tile while the armor is broken. */
export const SHATTER_BONUS = 0.25;
export const SHATTER_TURNS = 3;
export const POISON_TURNS = 3;
export const LIFESTEAL = 0.4;
export const MAX_DODGE = 2;
/**
 * Several tiles with the same enchantment in one word multiply its effect, counting up to this many:
 * crit 1.25× each, double ×2 each, freeze +1 skipped turn, poison +3 turns, lifesteal +40%,
 * dodge +1 charge, shatter +25% damage. Player-facing text is in `ATTRIBUTES` (attributes.ts).
 */
export const MAX_STACK = 2;
export const ENRAGE_MULT = 1.5;
/** Most stone tiles an enemy can keep on the board, so it stays playable. */
export const MAX_STONES = 5;
/** Status abilities trade some raw damage for their effect. */
const STATUS_HIT_MULT = 0.6;
const DOUBLE_HIT_MULT = 0.65;

export function isEnraged(state: BattleState) {
  return state.enemy.boss && state.enemyHp > 0 && state.enemyHp < state.enemy.hp * 0.5;
}

export const CLEAN_STATUS: PlayerStatus = { poison: null, weaken: 0, dodge: 0, shield: null };

export function createBattle(
  enemy: EnemyDef,
  player: {
    hp: number;
    maxHp: number;
    power: number;
    armor: number;
    crit: number;
    luck: number;
    hero: HeroId;
    charms: EquippedCharm[];
    items: Items;
    pet: PetState | null;
    status: PlayerStatus | null;
  },
  board: Tile[],
  rng: Rng = Math.random,
): BattleState {
  const state: BattleState = {
    enemy,
    enemyHp: enemy.hp,
    enemyStatus: { poison: null, frozen: 0, freezeImmune: 0, shatter: 0, shatterStacks: 0, guard: 0 },
    hp: player.hp,
    maxHp: player.maxHp,
    power: player.power,
    armor: player.armor,
    crit: player.crit,
    luck: player.luck,
    hero: player.hero,
    charms: player.charms,
    // Older saves have no shield field.
    status: { ...CLEAN_STATUS, ...player.status },
    board: board.map((t) => ({ ...t })),
    selected: [],
    items: { ...player.items },
    pet: player.pet,
    petCd: player.pet ? initialPetCooldown(player.pet.id, player.pet.level) : 0,
    turn: 1,
    intent: null,
    stats: { words: 0, longestWord: "", biggestHit: 0 },
  };
  return { ...state, intent: chooseIntent(state, rng) };
}

export function selectedTiles(state: BattleState): Tile[] {
  const byId = new Map(state.board.map((t) => [t.id, t]));
  return state.selected.map((id) => byId.get(id)).filter((t): t is Tile => !!t);
}

export type AttrCounts = Partial<Record<Attribute, number>>;

/** How many tiles of each enchantment a word uses, capped at `MAX_STACK`. */
export function countAttrs(tiles: Tile[]): AttrCounts {
  const counts: AttrCounts = {};
  for (const t of tiles) if (t.attr) counts[t.attr] = Math.min(MAX_STACK, (counts[t.attr] ?? 0) + 1);
  return counts;
}

export function baseDamage(tiles: Tile[], power: number, lang: Lang = getLang()) {
  const word = wordOf(tiles);
  const letters = tiles.reduce((sum, t) => sum + letterValue(t.letter, lang), 0);
  return letters * lengthMultiplier(word.length) * power;
}

/** Shatter stacks in force for this word: a fresh shatter, or the one already on the enemy. */
function shatterStacksFor(n: AttrCounts, state: BattleState) {
  return Math.max(n.shatter ?? 0, state.enemyStatus.shatter > 0 ? state.enemyStatus.shatterStacks || 1 : 0);
}

/**
 * A character's passive skill: sometimes a word triggers an enchantment none of its tiles have.
 * Returns that enchantment, or null.
 */
export function passiveAttr(hero: HeroDef, n: AttrCounts, rng: Rng): Attribute | null {
  if (!hero.passiveChance || rng() >= hero.passiveChance) return null;
  const options = PASSIVE_ATTR_WEIGHTS.filter(([attr]) => !n[attr]);
  return options.length ? pickWeighted(options, rng) : null;
}

/** Damage per turn of a poison put on by a word. */
export function poisonPerTurn(wordLength: number, power: number) {
  return Math.max(2, Math.round(2 + wordLength * 0.6 * power));
}

function damageMultipliers(n: AttrCounts, state: BattleState) {
  let mult = 2 ** (n.double ?? 0);
  const shatter = shatterStacksFor(n, state);
  mult *= shatter > 0 ? 1 + SHATTER_BONUS * shatter : 1 - state.enemy.armor;
  // A guard soaks part of the next word, unless the word shatters it.
  const guarded = state.enemyStatus.guard > 0 && !n.shatter;
  if (guarded) mult *= 1 - state.enemyStatus.guard;
  return mult;
}

export function pickWeighted<T>(entries: [T, number][], rng: Rng): T {
  const total = entries.reduce((s, [, w]) => s + w, 0);
  let roll = rng() * total;
  for (const [value, w] of entries) {
    roll -= w;
    if (roll <= 0) return value;
  }
  return entries[entries.length - 1][0];
}

function shuffle<T>(arr: T[], rng: Rng): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Replaces used tiles in place and hands out attribute tiles. */
export function refillBoard(board: Tile[], used: Set<number>, wordLength: number, hero: HeroDef, rng: Rng, lang: Lang = getLang()): Tile[] {
  const next: (Tile | null)[] = board.map((t) => (used.has(t.id) ? null : t));
  const fresh: Tile[] = [];
  for (let i = 0; i < next.length; i++) {
    if (next[i]) continue;
    const tile = makeTile(next.filter((t): t is Tile => !!t), rng, lang);
    next[i] = tile;
    fresh.push(tile);
  }
  const result = next as Tile[];

  let specials = result.filter((t) => t.attr).length;
  for (const tile of fresh) {
    if (specials >= hero.maxTiles) break;
    if (rng() < hero.tileChance) {
      tile.attr = pickWeighted(RANDOM_ATTR_WEIGHTS, rng);
      specials++;
    }
  }

  const rewards: Attribute[] = [];
  if (wordLength >= 5) rewards.push(rng() < 0.5 ? "dodge" : "crit");
  if (wordLength >= 6) rewards.push("double");
  if (wordLength >= 8) rewards.push(pickWeighted(RANDOM_ATTR_WEIGHTS, rng));
  const plain = shuffle(fresh.filter((t) => !t.attr), rng);
  rewards.forEach((attr, i) => {
    if (plain[i]) plain[i].attr = attr;
  });
  return result;
}

export function enchantRandomTiles(board: Tile[], count: number, rng: Rng): Tile[] {
  const plain = shuffle(board.filter((t) => !t.attr && t.frozen === 0 && !t.stone), rng).slice(0, count);
  const ids = new Set(plain.map((t) => t.id));
  return board.map((t) =>
    ids.has(t.id) ? { ...t, attr: pickWeighted(RANDOM_ATTR_WEIGHTS, rng) } : t,
  );
}

/**
 * The look and sound of a word landing, shared by the adventure and PvP: a slash shaped by the power-ups, or,
 * when the word poisons or freezes, a cone of venom or cold breath instead of the slash.
 */
export function attackFx(
  from: Side,
  target: Side,
  p: { crit: boolean; double: boolean; pierce: boolean; poison: boolean; freeze: boolean },
): FxEvent[] {
  const events: FxEvent[] = [];
  if (p.poison) events.push({ type: "fx", fx: "venom", from, target });
  if (p.freeze) events.push({ type: "fx", fx: "frost", from, target });
  // A venom or frost breath is the whole attack: no slash on top of it.
  if (!p.poison && !p.freeze) events.push({ type: "fx", fx: "slash", target, slash: { crit: p.crit, double: p.double, pierce: p.pierce } });
  events.push({ type: "sfx", name: p.crit ? "crit" : p.double ? "double" : p.pierce ? "pierce" : "hit" });
  if (p.crit && p.double) events.push({ type: "sfx", name: "double" });
  if (p.pierce && (p.crit || p.double)) events.push({ type: "sfx", name: "pierce" });
  return events;
}

/** Rolls an equipped charm. On success it announces itself above the hero. */
function charmProc(state: BattleState, id: CharmId, rng: Rng, events: FxEvent[]): number | null {
  const charm = state.charms.find((c) => c.id === id);
  if (!charm || rng() >= charmChance(id, charm.rank, HEROES[state.hero].charmLuck)) return null;
  events.push({ type: "float", target: "hero", text: td(CHARMS[id].name), tone: "charm" });
  events.push({ type: "sfx", name: "charm" });
  return CHARMS[id].value;
}

export function resolveWord(state: BattleState, rng: Rng): StepResult {
  const tiles = selectedTiles(state);
  const word = wordOf(tiles);
  const events: FxEvent[] = [];
  const hero = HEROES[state.hero];
  const n = countAttrs(tiles);
  const passive = passiveAttr(hero, n, rng);
  if (passive) n[passive] = 1;
  const mult = damageMultipliers(n, state);
  const stack = (k: number) => (k > 1 ? ` ×${k}` : "");
  let dmg = baseDamage(tiles, state.power) * mult;
  let crit = false;
  const charmEvents: FxEvent[] = [];
  if (n.crit) {
    dmg *= CRIT_MULT ** n.crit;
    crit = true;
  } else if (rng() < LUCKY_CRIT_CHANCE + state.crit) {
    dmg *= LUCKY_CRIT_MULT;
    crit = true;
  } else {
    const eagle = charmProc(state, "eagle", rng, charmEvents);
    if (eagle) {
      dmg *= eagle;
      crit = true;
    }
  }
  const damage = Math.max(1, Math.round(dmg));
  const enemyHp = Math.max(0, state.enemyHp - damage);
  const enemyStatus = { ...state.enemyStatus };
  let hp = state.hp;
  const status = { ...state.status };

  // Venom and Frost charms are rolled further down, so only the tiles' own poison and freeze are drawn here.
  const willFreeze = !!n.freeze && enemyHp > 0 && enemyStatus.freezeImmune === 0;
  events.push(...attackFx("hero", "enemy", { crit, double: !!n.double, pierce: shatterStacksFor(n, state) > 0, poison: !!n.poison && enemyHp > 0, freeze: willFreeze }));
  events.push({ type: "anim", actor: "enemy", anim: "hurt" });
  events.push({ type: "float", target: "enemy", text: crit ? `${damage}!` : `${damage}`, tone: crit ? "crit" : "damage" });
  const boosts = [
    n.crit && n.crit > 1 && tr("crit ×{n}", { n: n.crit }),
    n.double && tr("damage ×{n}", { n: 2 ** n.double }),
  ].filter(Boolean);
  events.push({
    type: "log",
    text: tr("{word} hits for {damage}{extra}.", {
      word: word.toUpperCase(),
      damage,
      extra: (crit ? ` (${tr("critical!")})` : "") + (boosts.length ? ` [${boosts.join(", ")}]` : ""),
    }),
  });
  events.push(...charmEvents);
  if (passive) {
    events.push({ type: "float", target: "hero", text: tr("Passive: {name}", { name: td(ATTRIBUTES[passive].name) }), tone: "charm" });
    events.push({ type: "sfx", name: "charm" });
  }

  if (enemyStatus.guard > 0) {
    enemyStatus.guard = 0;
    events.push({ type: "float", target: "enemy", text: n.shatter ? tr("Guard shattered") : tr("Guard broken"), tone: "info" });
  }
  if (n.shatter) {
    // A weaker shatter never overwrites a stronger one still running.
    enemyStatus.shatterStacks = shatterStacksFor(n, state);
    enemyStatus.shatter = SHATTER_TURNS;
    events.push({ type: "float", target: "enemy", text: tr("Armor shattered") + stack(n.shatter), tone: "info" });
    events.push({ type: "sfx", name: "shatter" });
  }
  const venom = enemyHp > 0 && !n.poison ? charmProc(state, "venom", rng, events) : null;
  if (venom) events.push({ type: "fx", fx: "venom", from: "hero", target: "enemy" });
  if ((n.poison || venom) && enemyHp > 0) {
    const perTurn = poisonPerTurn(word.length, state.power);
    const turns = n.poison ? POISON_TURNS * n.poison : (venom ?? POISON_TURNS);
    enemyStatus.poison = { perTurn, turns };
    events.push({ type: "float", target: "enemy", text: n.poison && n.poison > 1 ? tr("Poisoned {n} turns", { n: turns }) : tr("Poisoned"), tone: "poison" });
    events.push({ type: "sfx", name: "poison" });
  }
  const frost =
    enemyHp > 0 && !n.freeze && enemyStatus.freezeImmune === 0 && enemyStatus.frozen === 0
      ? charmProc(state, "frost", rng, events)
      : null;
  if (frost) events.push({ type: "fx", fx: "frost", from: "hero", target: "enemy" });
  if ((n.freeze || frost) && enemyHp > 0) {
    if (enemyStatus.freezeImmune > 0) {
      events.push({ type: "float", target: "enemy", text: tr("Resists freeze"), tone: "info" });
    } else {
      const turns = Math.max(enemyStatus.frozen, n.freeze ?? 1);
      enemyStatus.frozen = turns;
      events.push({ type: "float", target: "enemy", text: turns > 1 ? tr("Frozen {n} turns", { n: turns }) : tr("Frozen"), tone: "freeze" });
      events.push({ type: "sfx", name: "freeze" });
    }
  }
  const fang = n.lifesteal || hp >= state.maxHp ? null : charmProc(state, "fang", rng, events);
  if (n.lifesteal || fang) {
    const share = n.lifesteal ? LIFESTEAL * n.lifesteal : (fang ?? LIFESTEAL);
    const healed = Math.min(state.maxHp - hp, Math.max(1, Math.round(damage * share)));
    hp += healed;
    if (healed > 0) {
      events.push({ type: "fx", fx: "drain", from: "enemy", target: "hero" });
      events.push({ type: "float", target: "hero", text: `+${healed}`, tone: "heal" });
      events.push({ type: "anim", actor: "hero", anim: "heal" });
      events.push({ type: "sfx", name: "lifesteal" });
    }
  }
  if (n.dodge) {
    const gained = Math.min(n.dodge, MAX_DODGE - status.dodge);
    status.dodge += gained;
    events.push({
      type: "float",
      target: "hero",
      text: gained > 1 ? tr("+{n} dodges", { n: gained }) : gained === 1 ? tr("Dodge ready") : tr("Dodges full"),
      tone: "info",
    });
  }

  const used = new Set(state.selected);
  let board = refillBoard(state.board, used, word.length, { ...hero, tileChance: hero.tileChance + state.luck }, rng);
  if (charmProc(state, "quill", rng, events)) {
    const freshIds = new Set(board.filter((t) => !state.board.some((o) => o.id === t.id)).map((t) => t.id));
    const plain = board.filter((t) => freshIds.has(t.id) && !t.attr);
    if (plain.length) {
      const pick = plain[Math.floor(rng() * plain.length)];
      board = board.map((t) => (t.id === pick.id ? { ...t, attr: pickWeighted(RANDOM_ATTR_WEIGHTS, rng) } : t));
    }
  }
  const stats = {
    words: state.stats.words + 1,
    longestWord: word.length > state.stats.longestWord.length ? word : state.stats.longestWord,
    biggestHit: Math.max(state.stats.biggestHit, damage),
  };

  return {
    state: { ...state, enemyHp, enemyStatus, hp, status, board, selected: [], stats },
    events,
  };
}

/** Rerolls every usable tile's letter. Frozen and stone tiles stay put; enchantments are kept. */
export function rerollBoard(state: BattleState, rng: Rng): BattleState {
  const board = [...state.board];
  const fixed = (t: Tile) => t.frozen > 0 || t.stone;
  for (let i = 0; i < board.length; i++) {
    const tile = board[i];
    if (fixed(tile)) continue;
    const others = board.filter((t, j) => j < i || fixed(t));
    board[i] = { ...makeTile(others, rng), attr: tile.attr };
  }
  return { ...state, board, selected: [] };
}

/** The Swap Letters item: rerolls the board without costing the turn. */
export function applySwapItem(state: BattleState, rng: Rng): StepResult | null {
  if (state.items.swap <= 0) return null;
  const next = rerollBoard(state, rng);
  return {
    state: { ...next, items: { ...state.items, swap: state.items.swap - 1 } },
    events: [
      { type: "sfx", name: "scramble" },
      { type: "log", text: tr("Swap Letters gives you fresh tiles. Frozen and stone tiles stay.") },
    ],
  };
}

function rollInt([min, max]: [number, number], rng: Rng) {
  return min + Math.floor(rng() * (max - min + 1));
}

/** Picks the move the enemy telegraphs for its next turn (null = basic attack). */
export function chooseIntent(state: BattleState, rng: Rng): EnemyAbility | null {
  for (const ability of state.enemy.abilities) {
    if (ability.kind === "heal" && state.enemyHp > state.enemy.hp * 0.6) continue;
    if (ability.kind === "guard" && state.enemyStatus.guard > 0) continue;
    if (ability.kind === "stone" && state.board.filter((t) => t.stone).length >= MAX_STONES) continue;
    if (rng() < ability.chance) return ability;
  }
  return null;
}

export function enemyTurn(state: BattleState, rng: Rng): StepResult {
  const events: FxEvent[] = [];
  const enemyStatus = { ...state.enemyStatus };
  let enemyHp = state.enemyHp;
  const name = td(state.enemy.name);

  if (enemyStatus.poison) {
    enemyHp = Math.max(0, enemyHp - enemyStatus.poison.perTurn);
    events.push({ type: "float", target: "enemy", text: `${enemyStatus.poison.perTurn}`, tone: "poison" });
    events.push({ type: "anim", actor: "enemy", anim: "hurt" });
    events.push({ type: "sfx", name: "poisonTick" });
    const turns = enemyStatus.poison.turns - 1;
    enemyStatus.poison = turns > 0 ? { ...enemyStatus.poison, turns } : null;
    if (enemyHp <= 0) {
      events.push({ type: "log", text: tr("{name} succumbs to poison!", { name }) });
      return { state: { ...state, enemyHp, enemyStatus }, events };
    }
  }
  if (enemyStatus.freezeImmune > 0) enemyStatus.freezeImmune--;
  if (enemyStatus.shatter > 0) enemyStatus.shatter--;
  if (enemyStatus.shatter === 0) enemyStatus.shatterStacks = 0;

  if (enemyStatus.frozen > 0) {
    // The telegraphed move is delayed, not cancelled. Immunity starts once the ice melts.
    enemyStatus.frozen--;
    if (enemyStatus.frozen === 0) enemyStatus.freezeImmune = 1;
    events.push({ type: "float", target: "enemy", text: tr("Frozen solid"), tone: "freeze" });
    events.push({ type: "log", text: tr("{name} is frozen and loses its turn.", { name }) });
    return { state: { ...state, enemyHp, enemyStatus }, events };
  }

  const ability = state.intent;
  const move = ability ? td(ability.label) : "";
  let { hp, board } = state;
  const status = { ...state.status };
  const enraged = isEnraged(state);
  const finish = (next: Partial<BattleState>): StepResult => {
    const usable = new Set(board.filter((t) => t.frozen === 0 && !t.stone).map((t) => t.id));
    const selected = state.selected.filter((id) => usable.has(id));
    const merged = { ...state, enemyHp, enemyStatus, hp, status, board, selected, ...next };
    return { state: { ...merged, intent: chooseIntent(merged, rng) }, events };
  };

  if (ability?.kind === "heal") {
    const healed = Math.min(state.enemy.hp - enemyHp, Math.round(state.enemy.hp * (ability.value ?? 0.1)));
    enemyHp += healed;
    events.push({ type: "anim", actor: "enemy", anim: "cast" });
    events.push({ type: "fx", fx: "heal", target: "enemy" });
    events.push({ type: "float", target: "enemy", text: `+${healed}`, tone: "heal" });
    events.push({ type: "sfx", name: "enemyHeal" });
    events.push({ type: "log", text: tr("{name} uses {move} and recovers {n} HP.", { name, move, n: healed }) });
    return finish({});
  }

  if (ability?.kind === "guard") {
    enemyStatus.guard = ability.value ?? 0.5;
    events.push({ type: "anim", actor: "enemy", anim: "cast" });
    events.push({ type: "float", target: "enemy", text: move, tone: "info" });
    events.push({ type: "sfx", name: "guard" });
    events.push({ type: "log", text: tr("{name} uses {move}: your next word deals {n}% less. A short word can break it.", { name, move, n: Math.round(enemyStatus.guard * 100) }) });
    return finish({});
  }

  // Every move that hits is a lunge + slash; ability names pop up above the enemy.
  events.push({ type: "anim", actor: "enemy", anim: "attack" });
  if (ability) events.push({ type: "float", target: "enemy", text: move, tone: "bad" });

  const feather = status.dodge > 0 ? null : charmProc(state, "feather", rng, events);
  if (status.dodge > 0 || feather) {
    if (!feather) status.dodge--;
    events.push({ type: "anim", actor: "hero", anim: "dodge" });
    events.push({ type: "float", target: "hero", text: tr("Dodged!"), tone: "info" });
    events.push({ type: "sfx", name: "dodge" });
    events.push({ type: "log", text: ability ? tr("You dodge {move}!", { move }) : tr("You dodge the attack!") });
    return finish({});
  }

  const buckler = charmProc(state, "buckler", rng, events);
  const hitMult =
    (ability?.kind === "heavy" ? ability.value ?? 1.7 : ability?.kind === "double" ? DOUBLE_HIT_MULT : ability && ability.kind !== "lifesteal" ? STATUS_HIT_MULT : 1) *
    (status.weaken > 0 ? WEAKEN_MULT : 1) *
    (enraged ? ENRAGE_MULT : 1) *
    (1 - state.armor) *
    (1 - (status.shield?.value ?? 0)) *
    (1 - (buckler ?? 0));
  const hits = ability?.kind === "double" ? 2 : 1;
  let damage = 0;
  for (let i = 0; i < hits; i++) {
    const dmg = Math.max(1, Math.round(rollInt(state.enemy.atk, rng) * hitMult));
    damage += dmg;
    events.push({ type: "float", target: "hero", text: `-${dmg}`, tone: "damage" });
  }
  hp = Math.max(0, hp - damage);
  events.push({ type: "fx", fx: "slash", target: "hero" });
  const thorn = hp > 0 ? charmProc(state, "thorn", rng, events) : null;
  if (thorn) {
    const reflected = Math.max(1, Math.round(damage * thorn));
    enemyHp = Math.max(0, enemyHp - reflected);
    events.push({ type: "float", target: "enemy", text: `${reflected}`, tone: "damage" });
    events.push({ type: "log", text: tr("Thorn Ring reflects {n} damage.", { n: reflected }) });
  }
  events.push({ type: "anim", actor: "hero", anim: "hurt" });
  events.push({ type: "sfx", name: ability?.kind === "heavy" ? "heavyHit" : ability?.kind === "double" ? "foeDouble" : "playerHurt" });

  let effectText = "";
  if (ability?.kind === "poison") {
    status.poison = { perTurn: ability.value ?? 2, turns: ability.turns ?? 3 };
    events.push({ type: "float", target: "hero", text: tr("Poisoned"), tone: "poison" });
    events.push({ type: "sfx", name: "foePoison" });
    effectText = tr("You are poisoned.");
  } else if (ability?.kind === "weaken") {
    status.weaken = ability.turns ?? 3;
    events.push({ type: "float", target: "hero", text: tr("Armor down"), tone: "bad" });
    events.push({ type: "sfx", name: "foeShatter" });
    effectText = tr("Your armor is broken.");
  } else if (ability?.kind === "freeze") {
    const targets = shuffle(board.filter((t) => t.frozen === 0 && !t.stone), rng).slice(0, ability.value ?? 2);
    const ids = new Set(targets.map((t) => t.id));
    board = board.map((t) => (ids.has(t.id) ? { ...t, frozen: ability.turns ?? 2 } : t));
    events.push({ type: "float", target: "hero", text: tr("{n} tiles locked", { n: targets.length }), tone: "freeze" });
    events.push({ type: "sfx", name: "foeFreeze" });
    effectText = tr("{n} tiles are locked.", { n: targets.length });
  } else if (ability?.kind === "stone") {
    const room = MAX_STONES - board.filter((t) => t.stone).length;
    const targets = shuffle(board.filter((t) => !t.stone), rng).slice(0, Math.min(room, ability.value ?? 1));
    const ids = new Set(targets.map((t) => t.id));
    board = board.map((t) => (ids.has(t.id) ? { ...t, stone: true, frozen: 0, attr: null } : t));
    events.push({ type: "fx", fx: "stone", target: "hero" });
    events.push({ type: "float", target: "hero", text: tr("{n} turned to stone", { n: targets.length }), tone: "bad" });
    events.push({ type: "sfx", name: "stone" });
    effectText = tr(targets.length === 1 ? "{n} tile turns to stone until a Purity Crystal or the boss falls." : "{n} tiles turn to stone until a Purity Crystal or the boss falls.", { n: targets.length });
  } else if (ability?.kind === "lifesteal") {
    const healed = Math.min(state.enemy.hp - enemyHp, Math.round(damage * (ability.value ?? 0.5)));
    if (healed > 0) {
      enemyHp += healed;
      events.push({ type: "fx", fx: "drain", from: "hero", target: "enemy" });
      events.push({ type: "float", target: "enemy", text: `+${healed}`, tone: "heal" });
      events.push({ type: "sfx", name: "foeLifesteal" });
      effectText = tr("It drains {n} HP.", { n: healed });
    }
  }
  const hitText = !ability ? "{name} attacks for {n}." : hits > 1 ? "{name} uses {move} for {n} in two hits." : "{name} uses {move} for {n}.";
  const log = [tr(hitText, { name, move, n: damage }), effectText, enraged && tr("(Enraged!)")];
  events.push({ type: "log", text: log.filter(Boolean).join(" ") });

  return finish({});
}

/** Ticks the hero's statuses at the start of their turn. */
export function startPlayerTurn(state: BattleState, rng: Rng = Math.random): StepResult {
  const events: FxEvent[] = [];
  const status = { ...state.status };
  let hp = state.hp;
  if (status.poison) {
    hp = Math.max(0, hp - status.poison.perTurn);
    events.push({ type: "float", target: "hero", text: `-${status.poison.perTurn}`, tone: "poison" });
    events.push({ type: "anim", actor: "hero", anim: "hurt" });
    events.push({ type: "sfx", name: "poisonTick" });
    const turns = status.poison.turns - 1;
    status.poison = turns > 0 ? { ...status.poison, turns } : null;
  }
  if (status.weaken > 0) status.weaken--;
  if (status.shield) status.shield = status.shield.turns > 1 ? { ...status.shield, turns: status.shield.turns - 1 } : null;
  if (hp > 0) {
    const ailing = !!status.poison || status.weaken > 0;
    if (ailing && charmProc(state, "bell", rng, events)) {
      if (status.poison) status.poison = null;
      else status.weaken = 0;
      events.push({ type: "sfx", name: "purify" });
    }
    const missing = state.maxHp - hp;
    const sun = missing > 0 ? charmProc(state, "sun", rng, events) : null;
    if (sun) {
      const healed = Math.min(missing, Math.max(1, Math.round(state.maxHp * sun)));
      hp += healed;
      events.push({ type: "fx", fx: "heal", target: "hero" });
      events.push({ type: "float", target: "hero", text: `+${healed}`, tone: "heal" });
      events.push({ type: "sfx", name: "heal" });
    }
  }
  const board = state.board.map((t) => (t.frozen > 0 ? { ...t, frozen: t.frozen - 1 } : t));
  const frozenIds = new Set(board.filter((t) => t.frozen > 0).map((t) => t.id));
  return {
    state: {
      ...state,
      hp,
      status,
      board,
      selected: state.selected.filter((id) => !frozenIds.has(id)),
      petCd: Math.max(0, state.petCd - 1),
      turn: state.turn + 1,
    },
    events,
  };
}

export function applyHealItem(state: BattleState): StepResult | null {
  if (state.items.heal <= 0 || state.hp >= state.maxHp) return null;
  const healed = Math.min(state.maxHp - state.hp, Math.round(state.maxHp * 0.25));
  return {
    state: { ...state, hp: state.hp + healed, items: { ...state.items, heal: state.items.heal - 1 } },
    events: [
      { type: "anim", actor: "hero", anim: "heal" },
      { type: "fx", fx: "heal", target: "hero" },
      { type: "float", target: "hero", text: `+${healed}`, tone: "heal" },
      { type: "sfx", name: "heal" },
      { type: "log", text: tr("Heal Potion restores {n} HP.", { n: healed }) },
    ],
  };
}

export function hasNegativeEffects(state: BattleState) {
  return (
    !!state.status.poison ||
    state.status.weaken > 0 ||
    state.board.some((t) => t.frozen > 0 || t.stone)
  );
}

function cleanse(state: BattleState): BattleState {
  return {
    ...state,
    status: { ...state.status, poison: null, weaken: 0 },
    board: state.board.map((t) => (t.frozen > 0 || t.stone ? { ...t, frozen: 0, stone: false } : t)),
  };
}

export function applyPurityItem(state: BattleState): StepResult | null {
  if (state.items.purity <= 0 || !hasNegativeEffects(state)) return null;
  const next = cleanse(state);
  return {
    state: { ...next, items: { ...state.items, purity: state.items.purity - 1 } },
    events: [
      { type: "anim", actor: "hero", anim: "heal" },
      { type: "fx", fx: "heal", target: "hero" },
      { type: "float", target: "hero", text: tr("Purified"), tone: "info" },
      { type: "sfx", name: "purify" },
      { type: "log", text: tr("Purity Crystal cleanses poison, broken armor, locked tiles and stones.") },
    ],
  };
}

export function activatePet(state: BattleState, rng: Rng): StepResult | null {
  if (!state.pet || state.petCd > 0) return null;
  const def = PETS[state.pet.id];
  const level = def.levels[state.pet.level - 1];
  const events: FxEvent[] = [{ type: "anim", actor: "pet", anim: state.pet.id === "sparky" ? "attack" : "cast" }];
  const next: BattleState = { ...state, petCd: level.cooldown };

  if (def.id === "sparky") {
    const damage = level.value;
    next.enemyHp = Math.max(0, state.enemyHp - damage);
    events.push(
      { type: "sfx", name: "fire" },
      { type: "fx", fx: "slash", target: "enemy" },
      { type: "anim", actor: "enemy", anim: "hurt" },
      { type: "float", target: "enemy", text: `${damage}`, tone: "crit" },
    );
    if (state.pet.level === 3 && next.enemyHp > 0) {
      next.enemyStatus = { ...next.enemyStatus, poison: { perTurn: 4, turns: 3 } };
      events.push({ type: "float", target: "enemy", text: tr("Burning"), tone: "poison" });
    }
    events.push({ type: "log", text: tr("Sparky's {skill} deals {n} damage.", { skill: td(def.skill), n: damage }) });
  } else if (def.id === "pocket") {
    const roll = rng();
    const item: keyof Items = roll < 0.5 ? "heal" : roll < 0.85 ? "purity" : "swap";
    const items = { ...state.items, [item]: Math.min(MAX_ITEMS, state.items[item] + 1) };
    next.items = items;
    const enchant = state.pet.level - 1;
    if (enchant > 0) next.board = enchantRandomTiles(state.board, enchant, rng);
    const name = { heal: tr("a Heal Potion"), purity: tr("a Purity Crystal"), swap: tr("a Swap Letters scroll") }[item];
    events.push(
      { type: "sfx", name: "item" },
      { type: "float", target: "hero", text: { heal: tr("+Potion"), purity: tr("+Crystal"), swap: tr("+Swap") }[item], tone: "info" },
      { type: "log", text: tr(enchant ? "Pocket finds {name} and enchants your letters!" : "Pocket finds {name}!", { name }) },
    );
  } else {
    const turns = level.turns ?? 3;
    next.status = {
      ...next.status,
      shield: { value: level.value, turns },
      poison: state.pet.level === 3 ? null : next.status.poison,
    };
    events.push(
      { type: "sfx", name: "shield" },
      { type: "anim", actor: "hero", anim: "heal" },
      { type: "float", target: "hero", text: tr("Shield {n}%", { n: Math.round(level.value * 100) }), tone: "info" },
      { type: "log", text: tr("Bloom's {skill} blocks {n}% of enemy damage for {turns} turns.", { skill: td(def.skill), n: Math.round(level.value * 100), turns }) },
    );
  }
  return { state: next, events };
}
