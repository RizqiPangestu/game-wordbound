import { useEffect, useRef, type CSSProperties } from "react";
import { ATTRIBUTES } from "../../lib/attributes";
import { playSfx } from "../../lib/audio";
import { countAttrs } from "../../lib/combat";
import { t, td } from "../../lib/i18n";
import { TIER_NAME, displayLetter, letterValue, wordOf } from "../../lib/letters";
import type { Attribute, Tile } from "../../lib/types";
import { Icon } from "../art/Icons";
import { Chip } from "../ui";

/** The word being spelled and whether it's valid. Never shows the damage. */
export function WordBar({ tiles, valid, invalidPulse, onRemove }: { tiles: Tile[]; valid: boolean; invalidPulse: number; onRemove: (tile: Tile) => void }) {
  const word = wordOf(tiles);
  const counts = countAttrs(tiles);
  return (
    <>
      <div key={invalidPulse} className={`wb-panel flex min-h-[3.2rem] items-center gap-2 px-2 py-1.5 ${invalidPulse ? "wb-word-invalid" : ""}`}>
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
          {tiles.length === 0 && <span className="px-1 text-sm font-bold opacity-50">{t("Tap letters to spell a word")}</span>}
          {tiles.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => onRemove(tile)}
              className="grid h-8 min-w-[1.8rem] place-items-center rounded-md border-2 border-[#2b1d14] px-1 text-base font-black"
              style={{ background: tile.attr ? ATTRIBUTES[tile.attr].color : valid ? "#a7f3a0" : "#fff6dc", color: tile.attr ? "#fff" : "#2b1d14" }}
            >
              {displayLetter(tile.letter)}
            </button>
          ))}
        </div>
        {word.length >= 3 && (
          <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[0.65rem] font-black uppercase ${valid ? "bg-green-600 text-white" : "bg-black/10 opacity-60"}`}>
            {valid ? t("Valid") : t("Not a word")}
          </span>
        )}
      </div>
      {Object.keys(counts).length > 0 && (
        <div className="-mt-1 flex flex-wrap gap-1">
          {(Object.entries(counts) as [Attribute, number][]).map(([attr, count]) => (
            <Chip key={attr} color={ATTRIBUTES[attr].color} icon={attr} title={td(ATTRIBUTES[attr].description)}>
              {td(ATTRIBUTES[attr].name)}{count > 1 ? ` ×${count}` : ""}
            </Chip>
          ))}
        </div>
      )}
    </>
  );
}

/** The 16 letter tiles. */
export function LetterGrid({ board, selected, locked, onToggle }: { board: Tile[]; selected: number[]; locked: boolean; onToggle: (tile: Tile) => void }) {
  const selectedSet = new Set(selected);
  return (
    <div className="grid grid-cols-4 place-items-center gap-2 sm:gap-2.5">
      {board.map((tile) => {
        const attr = tile.attr ? ATTRIBUTES[tile.attr] : null;
        const frozen = tile.frozen > 0;
        const tier = letterValue(tile.letter);
        const tierName = td(TIER_NAME[tier]);
        return (
          <button
            key={tile.id}
            type="button"
            className="wb-tile"
            data-selected={selectedSet.has(tile.id)}
            data-frozen={frozen}
            data-stone={tile.stone}
            data-attr={tile.attr ?? undefined}
            style={attr ? ({ "--wb-attr": attr.color } as CSSProperties) : undefined}
            onClick={() => onToggle(tile)}
            disabled={frozen || tile.stone || locked}
            title={
              tile.stone
                ? t("Stone: use a Purity Crystal or beat this land's boss to free it")
                : frozen
                  ? t("Locked for {n} more turn(s)", { n: tile.frozen })
                  : attr
                    ? `${td(attr.name)}: ${td(attr.description)}`
                    : t("{tier} letter", { tier: tierName })
            }
            aria-label={[displayLetter(tile.letter), tierName, attr && td(attr.name), frozen && t("locked"), tile.stone && t("stone")].filter(Boolean).join(", ")}
          >
            {displayLetter(tile.letter)}
            {!tile.stone && <span className="wb-coin" data-tier={tier} />}
            {attr && tile.attr && (
              <span className="wb-tile-badge">
                <Icon name={tile.attr} className="h-3 w-3" />
              </span>
            )}
            {frozen && (
              <span className="wb-tile-ice">
                <Icon name="freeze" className="h-5 w-5 text-sky-700" />
              </span>
            )}
            {tile.stone && (
              <svg viewBox="0 0 100 100" className="wb-tile-crack" aria-hidden>
                <path d="M30 0 L42 30 L28 52 L46 74 L40 100 M42 30 L70 40 L86 70" fill="none" stroke="#3f3a37" strokeWidth="3" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Keyboard: type letters, Backspace removes, Enter attacks, Escape clears. */
export function useLetterKeys(handlers: {
  board: () => Tile[];
  selected: () => number[];
  paused: () => boolean;
  onToggle: (tile: Tile) => void;
  onAttack: () => void;
  onRemoveLast: () => void;
  onClear: () => void;
}) {
  const ref = useRef(handlers);
  const lastKeyQ = useRef(false);
  useEffect(() => {
    ref.current = handlers;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const h = ref.current;
      if (e.metaKey || e.ctrlKey || e.altKey || h.paused()) return;
      if (e.key === "Enter") {
        e.preventDefault();
        h.onAttack();
        return;
      }
      if (e.key === "Backspace") {
        e.preventDefault();
        h.onRemoveLast();
        return;
      }
      if (e.key === "Escape") {
        h.onClear();
        return;
      }
      const key = e.key.toLowerCase();
      if (!/^[a-z]$/.test(key)) return;
      if (key === "u" && lastKeyQ.current) {
        lastKeyQ.current = false;
        return;
      }
      const letter = key === "q" ? "qu" : key;
      const selected = h.selected();
      const candidates = h.board()
        .filter((tile) => tile.letter === letter && tile.frozen === 0 && !tile.stone && !selected.includes(tile.id))
        .sort((a, b) => Number(!!b.attr) - Number(!!a.attr));
      lastKeyQ.current = key === "q" && candidates.length > 0;
      if (candidates[0]) h.onToggle(candidates[0]);
      else playSfx("invalid");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
