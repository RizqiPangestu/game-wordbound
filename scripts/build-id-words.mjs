/**
 * Builds the Indonesian word list for Wordbound (public/words-id.txt).
 *
 * Sources (pass their local paths, in this order):
 *   1. id_ID.dic  2. id_ID.aff   hunspell-id, LGPL-3.0   https://github.com/LibreOffice/dictionaries/tree/master/id
 *   3. wn-data-ind.tab           Wordnet Bahasa, MIT     https://github.com/omwn/omw-data/tree/main/wns/msa
 *
 *   node scripts/build-id-words.mjs id_ID.dic id_ID.aff wn-data-ind.tab
 *
 * The dictionary stores roots plus affix rules, so "makan" is expanded to "makanan", "memakan", "dimakan"…
 * Left out on purpose: the clitics ku-, kau-, -ku, -mu, -nya, -lah, -kah, -pun. They fit almost any word, so
 * they would be free extra letters.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const [dicPath, affPath, wordnetPath] = process.argv.slice(2);
if (!wordnetPath) {
  console.error("Usage: node scripts/build-id-words.mjs <id_ID.dic> <id_ID.aff> <wn-data-ind.tab>");
  process.exit(1);
}

const CIRCUMFIX = "A1";
const NEED_AFFIX = "A2";
const CLITIC_PREFIX = /^(ku|kau)/;
/** "nya" only as half of a pair, as in "sebaiknya". */
const SUFFIXES = new Set(["", "an", "i", "kan"]);

/** "B0Mk" → ["B0", "Mk"] (the file uses two-character flags). */
const flagsOf = (text = "") => text.match(/../g) ?? [];

/** flag → its rules: { strip, add, next (flags the result takes), test } */
const prefixes = new Map();
const suffixes = new Map();
for (const line of readFileSync(affPath, "latin1").split("\n")) {
  const [kind, flag, strip, affix, condition] = line.trim().split(/\s+/);
  if ((kind !== "PFX" && kind !== "SFX") || condition === undefined || condition.startsWith("#")) continue;
  const prefix = kind === "PFX";
  const [add, next] = affix.split("/");
  if (prefix ? CLITIC_PREFIX.test(add) : !SUFFIXES.has(add) && !(add === "nya" && next?.includes(CIRCUMFIX))) continue;
  const map = prefix ? prefixes : suffixes;
  if (!map.has(flag)) map.set(flag, []);
  map.get(flag).push({
    strip: strip === "0" ? "" : strip,
    add,
    next: flagsOf(next),
    test: new RegExp(prefix ? `^${condition}` : `${condition}$`),
  });
}

const rulesFor = (map, flags, circumfix) =>
  flags.flatMap((f) => map.get(f) ?? []).filter((r) => r.next.includes(CIRCUMFIX) === circumfix);
const addPrefix = (word, r) => (r.test.test(word) && word.startsWith(r.strip) ? r.add + word.slice(r.strip.length) : null);
const addSuffix = (word, r) =>
  r.test.test(word) && word.endsWith(r.strip) ? word.slice(0, word.length - r.strip.length) + r.add : null;

function* expand(root, flags) {
  if (!flags.includes(NEED_AFFIX)) yield root;
  const freePrefixes = rulesFor(prefixes, flags, false);
  for (const p of freePrefixes) yield addPrefix(root, p);
  for (const s of rulesFor(suffixes, flags, false)) {
    const word = addSuffix(root, s);
    if (!word) continue;
    yield word;
    for (const p of freePrefixes) yield addPrefix(word, p);
  }
  // Circumfixes (ke-…-an): the suffix names the prefix it belongs to.
  for (const s of rulesFor(suffixes, flags, true)) {
    const word = addSuffix(root, s);
    if (word) for (const p of rulesFor(prefixes, s.next, true)) yield addPrefix(word, p);
  }
}

const words = new Set();
const add = (word) => {
  // Lowercase a–z only: no names, abbreviations or hyphenated words. Q and X have no tile (see letters.ts).
  if (word && /^[a-pr-wyz]{3,16}$/.test(word) && /[aeiou]/.test(word)) words.add(word);
};

for (const line of readFileSync(dicPath, "latin1").split("\n").slice(1)) {
  const [root, flags] = line.trim().split("/");
  if (root) for (const word of expand(root, flagsOf(flags))) add(word);
}
for (const line of readFileSync(wordnetPath, "utf8").split("\n")) {
  const [, type, lemma] = line.split("\t");
  if (type === "ind:lemma") add(lemma?.trim());
}

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public/words-id.txt");
writeFileSync(out, [...words].sort().join("\n") + "\n");
console.log(`${words.size} words → ${out}`);
