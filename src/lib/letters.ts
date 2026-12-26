import { getLang } from "./i18n";
import type { Lang, Tile } from "./types";

export const BOARD_SIZE = 16;
export const VOWELS = new Set(["a", "e", "i", "o", "u"]);

type Tier = 1 | 2 | 3;

interface LetterSet {
  /** Relative chance of each letter, roughly the language's letter frequency tuned for play. */
  weights: Record<string, number>;
  /** Only one of each of these may be on the board at a time. */
  rare: Set<string>;
  /** Most copies of a letter on the board, where it differs from 3 per vowel and 2 per consonant. */
  maxSame: Record<string, number>;
  /** Letter value tiers: 1 = bronze, 2 = silver, 3 = gold. Shown as a coin on each tile. */
  value: Record<string, Tier>;
}

const LETTERS: Record<Lang, LetterSet> = {
  en: {
    weights: {
      e: 12, a: 9, i: 8, o: 8, u: 4,
      t: 8, n: 7, s: 7, r: 7, l: 5, d: 4, h: 4, c: 3.5, m: 3, p: 3, g: 3,
      b: 2.2, f: 2.2, y: 2, w: 2, k: 1.4, v: 1.2, x: 0.5, j: 0.4, qu: 0.5, z: 0.4,
    },
    rare: new Set(["qu", "x", "j", "z", "k", "v"]),
    maxSame: {},
    value: {
      a: 1, e: 1, i: 1, o: 1, u: 1, l: 1, n: 1, s: 1, t: 1, r: 1, d: 1, g: 1,
      b: 2, c: 2, m: 2, p: 2, h: 2, f: 2, w: 2, y: 2, v: 2, k: 2,
      j: 3, x: 3, qu: 3, z: 3,
    },
  },
  // Indonesian: lots of A, N and K; no Q or X tiles, since almost no words use them.
  id: {
    weights: {
      a: 15, e: 9, i: 8, u: 6.5, o: 4,
      n: 8, r: 6, k: 6, t: 5.5, s: 5.5, l: 4.5, m: 4.5, g: 4, p: 3.5, b: 3.2, d: 3,
      h: 2.2, c: 1.4, j: 1.3, y: 1, w: 1, f: 0.6, z: 0.3, v: 0.3,
    },
    rare: new Set(["c", "j", "y", "w", "f", "z", "v"]),
    maxSame: { a: 4, n: 3 },
    value: {
      a: 1, e: 1, i: 1, o: 1, u: 1, n: 1, r: 1, k: 1, t: 1, s: 1, l: 1, m: 1,
      g: 2, p: 2, b: 2, d: 2, h: 2, c: 2, j: 2, y: 2, w: 2,
      f: 3, z: 3, v: 3,
    },
  },
};

export function letterValue(letter: string, lang: Lang = getLang()): Tier {
  return LETTERS[lang].value[letter] ?? 1;
}

export const TIER_NAME = { 1: "bronze", 2: "silver", 3: "gold" } as const;

let nextTileId = 1;
export function newTileId() {
  return nextTileId++;
}

/** Keeps new tile ids unique after a saved board is restored. */
export function syncTileIds(board: Tile[]) {
  for (const t of board) nextTileId = Math.max(nextTileId, t.id + 1);
}

export function displayLetter(letter: string) {
  return letter === "qu" ? "Qu" : letter.toUpperCase();
}

/** Picks a letter that keeps the board balanced, given the tiles already on it. */
export function pickLetter(existing: Tile[], rng: () => number = Math.random, lang: Lang = getLang()): string {
  const { weights, rare, maxSame } = LETTERS[lang];
  const counts = new Map<string, number>();
  let vowels = 0;
  for (const t of existing) {
    counts.set(t.letter, (counts.get(t.letter) ?? 0) + 1);
    if (VOWELS.has(t.letter)) vowels++;
  }
  const slotsFilled = existing.length;
  const targetMin = Math.round((slotsFilled + 1) * 0.3);
  const targetMax = Math.round((slotsFilled + 1) * 0.45);

  const pool = Object.entries(weights).filter(([letter]) => {
    const isVowel = VOWELS.has(letter);
    const count = counts.get(letter) ?? 0;
    if (vowels < targetMin && !isVowel) return false;
    if (vowels >= targetMax && isVowel) return false;
    if (rare.has(letter) && count >= 1) return false;
    if (count >= (maxSame[letter] ?? (isVowel ? 3 : 2))) return false;
    return true;
  });
  const usable = pool.length ? pool : Object.entries(weights);
  const total = usable.reduce((sum, [, w]) => sum + w, 0);
  let roll = rng() * total;
  for (const [letter, w] of usable) {
    roll -= w;
    if (roll <= 0) return letter;
  }
  return usable[usable.length - 1][0];
}

export function makeTile(existing: Tile[], rng: () => number = Math.random, lang: Lang = getLang()): Tile {
  return { id: newTileId(), letter: pickLetter(existing, rng, lang), attr: null, frozen: 0, stone: false };
}

export function makeBoard(rng: () => number = Math.random, lang: Lang = getLang()): Tile[] {
  const board: Tile[] = [];
  for (let i = 0; i < BOARD_SIZE; i++) board.push(makeTile(board, rng, lang));
  return board;
}

export function wordOf(tiles: Tile[]) {
  return tiles.map((t) => t.letter).join("");
}

export function lengthMultiplier(length: number) {
  const table = [0, 0, 0, 1, 1.3, 1.6, 2, 2.4, 2.9];
  if (length < table.length) return table[length];
  return 2.9 + (length - 8) * 0.5;
}

/** True if some dictionary word of 3+ letters can be built from the usable tiles. */
export function hasPlayableWord(board: Tile[], dict: Set<string>) {
  const pool = new Array<number>(27).fill(0); // index 26 = "qu"
  for (const t of board) {
    if (t.frozen > 0 || t.stone) continue;
    if (t.letter === "qu") pool[26]++;
    else pool[t.letter.charCodeAt(0) - 97]++;
  }
  const need = new Array<number>(27);
  for (const word of dict) {
    if (word.length > 12) continue;
    need.fill(0);
    let ok = true;
    for (let i = 0; i < word.length; i++) {
      let idx = word.charCodeAt(i) - 97;
      if (word[i] === "q") {
        idx = 26;
        i++;
      }
      if (++need[idx] > pool[idx]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}
