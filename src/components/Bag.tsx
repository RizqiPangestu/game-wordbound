import { useState } from "react";
import { CHARMS, CHARM_ORDER, MAX_EQUIPPED, describeCharm } from "../lib/charms";
import { HEROES } from "../lib/heroes";
import { t, td } from "../lib/i18n";
import { PETS, PET_ORDER } from "../lib/pets";
import { STAT_ORDER, STAT_UPGRADES } from "../lib/progression";
import type { CharmId, CharmRank, HeroId, Items, PetId, PetLevel, StatId } from "../lib/types";
import { Icon, type IconName } from "./art/Icons";
import { PetArt } from "./art/Pets";
import { Modal, clickSfx } from "./ui";

export const CONSUMABLES: { id: keyof Items; name: string; icon: IconName; description: string }[] = [
  { id: "heal", name: "Heal Potion", icon: "potion", description: "Restores 25% of your max HP." },
  { id: "purity", name: "Purity Crystal", icon: "crystal", description: "Removes poison, broken armor, locked tiles and stones." },
  { id: "swap", name: "Swap Letters", icon: "swap", description: "Rerolls every free tile." },
];

export function CharmBadge({ id, rank, size = "md" }: { id: CharmId; rank?: CharmRank; size?: "sm" | "md" }) {
  const c = CHARMS[id];
  const box = size === "sm" ? "h-7 w-7" : "h-10 w-10";
  return (
    <span className={`relative inline-grid ${box} shrink-0 place-items-center rounded-full border-[3px] border-[#2b1d14] text-white`} style={{ background: c.color }} title={td(c.name)}>
      <Icon name={c.icon} className={size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5"} />
      {rank && (
        <span className="absolute -bottom-1.5 left-1/2 flex -translate-x-1/2 gap-[1px]">
          {Array.from({ length: rank }).map((_, i) => (
            <Icon key={i} name="star" className="h-2.5 w-2.5 text-amber-300 drop-shadow-[0_1px_0_#2b1d14]" />
          ))}
        </span>
      )}
    </span>
  );
}

/** The hero's stats as they fight: character, upgrades and boss rewards together. */
export interface HeroSheet {
  id: HeroId;
  level: number;
  hp: number;
  maxHp: number;
  power: number;
  armor: number;
  crit: number;
  luck: number;
}

const pct = (n: number) => `${Math.round(n * 100)}%`;

function statText(hero: HeroSheet, id: StatId) {
  if (id === "hp") return `${hero.hp}/${hero.maxHp}`;
  if (id === "power") return `×${hero.power.toFixed(2)}`;
  if (id === "armor") return pct(hero.armor);
  return `+${pct(hero[id])}`;
}

const STAT_HINT: Record<StatId, Parameters<typeof t>[0]> = {
  hp: "Health",
  power: "Word damage multiplier",
  armor: "Enemy damage blocked",
  crit: "Extra critical-hit chance",
  luck: "Extra chance for enchanted letters",
};

function HeroStats({ hero }: { hero: HeroSheet }) {
  return (
    <section className="rounded-xl bg-black/5 p-2" aria-label={t("Hero stats")}>
      <div className="flex items-center justify-between text-sm font-black">
        <span>{HEROES[hero.id].name}</span>
        <span className="opacity-70">Lv {hero.level}</span>
      </div>
      <ul className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {STAT_ORDER.map((id) => {
          const stat = STAT_UPGRADES[id];
          return (
            <li key={id} className="flex items-center gap-1.5 rounded-lg bg-white/60 px-1.5 py-1" title={t(STAT_HINT[id])}>
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-[#2b1d14] text-white" style={{ background: stat.color }}>
                <Icon name={stat.icon} className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[0.6rem] font-bold uppercase opacity-60">{t(stat.name)}</span>
                <span className="block text-xs font-black tabular-nums">{statText(hero, id)}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

interface BagProps {
  /** The hero's current stats, shown at the top. */
  hero?: HeroSheet;
  charms: Partial<Record<CharmId, CharmRank>>;
  equipped: CharmId[];
  items: Items;
  /** The character's charm luck: multiplies every trigger chance shown. */
  luck: number;
  onClose: () => void;
  /** On the map: charms can be swapped in and out. */
  onEquip?: (equipped: CharmId[]) => void;
  /** On the map: owned pets, and the one that comes along. */
  pets?: Partial<Record<PetId, PetLevel>>;
  pet?: PetId | null;
  onPet?: (pet: PetId | null) => void;
  /** In battle: consumables can be used. */
  onUse?: (item: keyof Items) => void;
  canUse?: (item: keyof Items) => boolean;
}

export function Bag({ hero, charms, equipped, items, luck, onClose, onEquip, pets, pet, onPet, onUse, canUse }: BagProps) {
  const [hint, setHint] = useState("");
  const owned = CHARM_ORDER.filter((id) => charms[id]);
  const shown = onEquip ? owned : owned.filter((id) => equipped.includes(id));

  const toggle = (id: CharmId) => {
    if (!onEquip) return;
    clickSfx();
    if (equipped.includes(id)) {
      onEquip(equipped.filter((e) => e !== id));
      setHint("");
    } else if (equipped.length >= MAX_EQUIPPED) {
      setHint(t("You can take {n} charms into a battle. Take one off first.", { n: MAX_EQUIPPED }));
    } else {
      onEquip([...equipped, id]);
      setHint("");
    }
  };

  return (
    <Modal onClose={onClose} wide>
      <h2 className="flex items-center gap-2 text-2xl font-black">
        <Icon name="bag" className="h-6 w-6" /> {t("Bag")}
      </h2>
      {hero && <div className="mt-2"><HeroStats hero={hero} /></div>}

      <div className="mt-3 flex items-center justify-between gap-2">
        <h3 className="text-lg font-black">{t("Charms")}</h3>
        <div className="flex gap-1.5" aria-label={t("Equipped charms")}>
          {Array.from({ length: MAX_EQUIPPED }).map((_, i) => {
            const id = equipped[i];
            return id && charms[id] ? (
              <CharmBadge key={i} id={id} rank={charms[id]} size="sm" />
            ) : (
              <span key={i} className="h-7 w-7 rounded-full border-2 border-dashed border-[#2b1d14]/40" />
            );
          })}
        </div>
      </div>
      <p className="text-xs opacity-70">
        {onEquip
          ? t("Tap to equip up to {n}. Each one triggers by chance. Rank them up with level-up points (max ★★★).", { n: MAX_EQUIPPED })
          : t("Equipped for this battle. Change them on the map before a fight.")}
      </p>
      {hint && <p className="mt-1 text-xs font-bold text-red-600">{hint}</p>}
      {shown.length === 0 ? (
        <p className="mt-2 rounded-xl bg-black/5 p-3 text-sm opacity-70">
          {owned.length === 0 ? t("No charms yet. Buy them in the shop on the map.") : t("No charms equipped.")}
        </p>
      ) : (
        <ul className="mt-2 space-y-1.5">
          {shown.map((id) => {
            const on = equipped.includes(id);
            const rank = charms[id] as CharmRank;
            return (
              <li key={id}>
                <button
                  type="button"
                  disabled={!onEquip}
                  onClick={() => toggle(id)}
                  aria-pressed={onEquip ? on : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 p-2 text-left ${on ? "border-[#2b1d14] bg-amber-100" : "border-transparent bg-black/5"} ${onEquip ? "active:translate-y-[1px]" : ""}`}
                >
                  <CharmBadge id={id} rank={rank} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-black">{td(CHARMS[id].name)}</span>
                    <span className="block text-xs leading-snug opacity-80">{describeCharm(id, rank, luck)}</span>
                  </span>
                  {onEquip && (
                    <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[0.65rem] font-black uppercase ${on ? "bg-green-600 text-white" : "bg-black/10"}`}>
                      {on ? t("On") : t("Off")}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-1 text-right text-[0.65rem] opacity-60">{t("{n} of {total} charms found", { n: owned.length, total: CHARM_ORDER.length })}</p>

      {onPet && pets && (
        <>
          <h3 className="mt-3 text-lg font-black">{t("Pets")}</h3>
          <p className="text-xs opacity-70">{t("Tap the pet that comes along. Only one fights at a time.")}</p>
          {PET_ORDER.some((id) => pets[id]) ? (
            <ul className="mt-2 space-y-1.5">
              {PET_ORDER.filter((id) => pets[id]).map((id) => {
                const on = pet === id;
                const level = pets[id] as PetLevel;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => { clickSfx(); onPet(on ? null : id); }}
                      aria-pressed={on}
                      className={`flex w-full items-center gap-3 rounded-xl border-2 p-2 text-left active:translate-y-[1px] ${on ? "border-[#2b1d14] bg-amber-100" : "border-transparent bg-black/5"}`}
                    >
                      <span className="w-10 shrink-0"><PetArt id={id} /></span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-black">{PETS[id].name} · Lv {level}</span>
                        <span className="block text-xs leading-snug opacity-80"><b>{td(PETS[id].skill)}:</b> {td(PETS[id].levels[level - 1].description)}</span>
                      </span>
                      <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[0.65rem] font-black uppercase ${on ? "bg-green-600 text-white" : "bg-black/10"}`}>
                        {on ? t("On") : t("Off")}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-2 rounded-xl bg-black/5 p-3 text-sm opacity-70">{t("No pets yet. Adopt one in the shop on the map.")}</p>
          )}
        </>
      )}

      <h3 className="mt-3 text-lg font-black">{t("Items")}</h3>
      <ul className="mt-1 space-y-1.5">
        {CONSUMABLES.map((c) => (
          <li key={c.id} className="flex items-center gap-3 rounded-xl bg-black/5 p-2">
            <Icon name={c.icon} className="h-8 w-8 shrink-0" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-black">
                {td(c.name)} <span className="opacity-60">×{items[c.id]}</span>
              </span>
              <span className="block text-xs leading-snug opacity-80">{td(c.description)}</span>
            </span>
            {onUse && (
              <button
                type="button"
                className="wb-btn wb-btn-green !px-3 !py-1.5 text-sm"
                disabled={!(canUse?.(c.id) ?? items[c.id] > 0)}
                onClick={() => onUse(c.id)}
              >
                {t("Use")}
              </button>
            )}
          </li>
        ))}
      </ul>
      {onUse && <p className="mt-1 text-xs opacity-70">{t("Using an item doesn't cost your turn.")}</p>}
    </Modal>
  );
}
