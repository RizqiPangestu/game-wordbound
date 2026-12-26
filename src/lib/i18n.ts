import { ID_DATA, ID_TEXT } from "./i18n-id";
import type { Lang } from "./types";

/**
 * Text in the language of the current run. The language is picked when a new game starts and is stored in
 * `RunState.lang`; `Game.tsx` calls `setLang` whenever the run changes. Letters and the dictionary follow it too.
 *
 * English text is written in the code and doubles as the key; Indonesian lives in `i18n-id.ts`.
 */
let current: Lang = "en";

export const LANGS: { id: Lang; name: string; note: string }[] = [
  { id: "en", name: "English", note: "English words, letters and text" },
  { id: "id", name: "Bahasa Indonesia", note: "Kata, huruf, dan teks bahasa Indonesia" },
];

export function setLang(lang: Lang) {
  current = lang;
}

export function getLang(): Lang {
  return current;
}

export type TextKey = keyof typeof ID_TEXT;
type Vars = Record<string, string | number>;

const fill = (text: string, vars?: Vars) =>
  vars ? text.replace(/\{(\w+)\}/g, (whole, name) => (name in vars ? String(vars[name]) : whole)) : text;

/** UI text. `{name}` is replaced from `vars`. TypeScript rejects text that has no translation. */
export function t(text: TextKey, vars?: Vars): string {
  return fill(current === "id" ? ID_TEXT[text] : text, vars);
}

/** Text that comes from game data (names, flavor, descriptions). Falls back to English. */
export function td(text: string): string {
  if (current === "en") return text;
  const translated = ID_DATA[text];
  if (!translated && import.meta.env.DEV) console.warn(`Wordbound: no Indonesian text for "${text}"`);
  return translated ?? text;
}
