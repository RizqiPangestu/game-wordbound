import { publicAsset } from "./config";
import type { Lang } from "./types";

/**
 * en: ENABLE (public domain), without words that have a "q" not followed by "u", since the board only has a "Qu" tile.
 * id: hunspell-id + Wordnet Bahasa, built by scripts/build-wordbound-id-words.mjs (license in words-id.LICENSE.txt).
 */
const FILES: Record<Lang, string> = {
  en: "/words.txt",
  id: "/words-id.txt",
};

const loading: Partial<Record<Lang, Promise<Set<string>>>> = {};

/** Loads a language's word list, once per page load. */
export function loadDictionary(lang: Lang): Promise<Set<string>> {
  const started = loading[lang];
  if (started) return started;
  const promise = fetch(publicAsset(FILES[lang]))
    .then((res) => {
      if (!res.ok) throw new Error(`Word list failed to load (${res.status})`);
      return res.text();
    })
    .then((text) => new Set(text.split("\n").map((w) => w.trim()).filter(Boolean)));
  loading[lang] = promise;
  promise.catch(() => {
    delete loading[lang];
  });
  return promise;
}
