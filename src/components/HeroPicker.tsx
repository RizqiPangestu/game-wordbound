import { HEROES, HERO_ORDER, heroRatings } from "../lib/heroes";
import { t, td } from "../lib/i18n";
import type { HeroId } from "../lib/types";
import { HeroArt } from "./art/heroes";
import { clickSfx } from "./ui";

/** Every character side by side, with the picked one's strengths underneath. Used by the adventure and by PvP. */
export function HeroPicker({ picked, onPick }: { picked: HeroId; onPick: (id: HeroId) => void }) {
  const hero = HEROES[picked];
  return (
    <div className="wb-panel p-3">
      <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label={t("Character")}>
        {HERO_ORDER.map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={id === picked}
            aria-label={`${HEROES[id].name}, ${td(HEROES[id].role)}`}
            onClick={() => { clickSfx(); onPick(id); }}
            className={`flex flex-col items-center rounded-xl border-[3px] px-0.5 pb-1 pt-2 ${id === picked ? "border-[#2b1d14] bg-amber-200" : "border-[#2b1d14]/20 bg-black/5"}`}
          >
            <span className="w-[88%]"><HeroArt id={id} /></span>
            <span className="mt-0.5 text-xs font-black">{HEROES[id].name}</span>
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-start gap-3">
        <div key={picked} className="wb-actor wb-pop w-24 shrink-0 sm:w-28"><HeroArt id={picked} /></div>
        <div className="min-w-0 flex-1">
          <div className="text-xl font-black leading-tight">{hero.name}</div>
          <div className="text-xs font-bold uppercase opacity-60">{td(hero.species)} · {td(hero.role)}</div>
          <p className="mt-1 text-sm leading-snug">{td(hero.description)}</p>
        </div>
      </div>
      <dl className="mt-2 grid grid-cols-[auto_1fr_auto] items-center gap-x-2 gap-y-1 text-xs font-bold">
        {heroRatings(picked).map(({ label, value, text }) => (
          <div key={label} className="contents">
            <dt>{t(label)}</dt>
            <dd className="wb-hp !h-2.5" aria-hidden><span style={{ width: `${Math.round(value * 100)}%`, background: hero.color }} /></dd>
            <dd className="text-right tabular-nums opacity-70">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
