import { useState } from "react";
import { playSfx } from "../lib/audio";
import { CHARMS, CHARM_ORDER, describeCharm } from "../lib/charms";
import { HEROES } from "../lib/heroes";
import { t, td } from "../lib/i18n";
import { PETS, PET_ORDER } from "../lib/pets";
import { canBuy, price, type BuyCheck, type Purchase } from "../lib/shop";
import type { RunState } from "../lib/types";
import { CONSUMABLES, CharmBadge } from "./Bag";
import { Icon } from "./art/Icons";
import { PetArt } from "./art/Pets";
import { Modal, clickSfx } from "./ui";

type Tab = "charms" | "pets" | "items";

export function Gold({ amount, className = "" }: { amount: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 font-black tabular-nums ${className}`}>
      <span className="grid h-4 w-4 place-items-center rounded-full border-2 border-[#7a4b0c] bg-amber-300 text-[0.5rem] leading-none text-[#7a4b0c]" aria-hidden>G</span>
      {amount}
      <span className="sr-only"> {t("gold")}</span>
    </span>
  );
}

/** The shop on the map: charms and pets are bought once, items as often as the bag allows. */
export function Shop({ run, onBuy, onClose }: { run: RunState; onBuy: (p: Purchase) => void; onClose: () => void }) {
  const [tab, setTab] = useState<Tab>("charms");
  const luck = HEROES[run.hero].charmLuck;

  const buyButton = (p: Purchase) => {
    const check: BuyCheck = canBuy(run, p);
    const label = check === "owned" ? t("Owned") : check === "full" ? t("Full") : null;
    return label ? (
      <span className="shrink-0 rounded-md bg-black/10 px-2 py-1 text-xs font-black uppercase">{label}</span>
    ) : (
      <button
        type="button"
        className="wb-btn wb-btn-green shrink-0 !px-3 !py-1.5 text-sm"
        disabled={check !== "ok"}
        onClick={() => { playSfx("coins"); onBuy(p); }}
        aria-label={t("Buy for {n} gold", { n: price(p) })}
      >
        <Gold amount={price(p)} />
      </button>
    );
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "charms", label: t("Charms") },
    { id: "pets", label: t("Pets") },
    { id: "items", label: t("Items") },
  ];

  return (
    <Modal onClose={onClose} wide>
      <div className="flex items-center justify-between gap-2 pr-10">
        <h2 className="flex items-center gap-2 text-2xl font-black"><Icon name="bag" className="h-6 w-6" /> {t("Shop")}</h2>
        <Gold amount={run.gold} className="rounded-full bg-amber-100 px-2 py-0.5 text-lg" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5" role="tablist">
        {tabs.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={tab === x.id}
            className={`rounded-xl border-[3px] py-1.5 text-sm font-black ${tab === x.id ? "border-[#2b1d14] bg-amber-200" : "border-[#2b1d14]/25 bg-black/5"}`}
            onClick={() => { clickSfx(); setTab(x.id); }}
          >
            {x.label}
          </button>
        ))}
      </div>

      {tab === "charms" && (
        <>
          <p className="mt-2 text-xs opacity-70">{t("Bought charms start at ★. Rank them up with level-up points.")}</p>
          <ul className="mt-2 space-y-1.5">
            {CHARM_ORDER.map((id) => (
              <li key={id} className="flex items-center gap-3 rounded-xl bg-black/5 p-2">
                <CharmBadge id={id} rank={run.charms[id]} />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-black">{td(CHARMS[id].name)}</span>
                  <span className="block text-xs leading-snug opacity-80">{describeCharm(id, run.charms[id] ?? 1, luck)}</span>
                </span>
                {buyButton({ kind: "charm", id })}
              </li>
            ))}
          </ul>
        </>
      )}

      {tab === "pets" && (
        <>
          <p className="mt-2 text-xs opacity-70">{t("A pet fights at your side and acts on its own. Own several and pick which one comes along in the Bag.")}</p>
          <ul className="mt-2 space-y-1.5">
            {PET_ORDER.map((id) => {
              const pet = PETS[id];
              const level = run.pets[id] ?? 1;
              return (
                <li key={id} className="flex items-center gap-3 rounded-xl bg-black/5 p-2">
                  <span className={`w-14 shrink-0 ${id === "sparky" ? "wb-floating" : ""}`}><PetArt id={id} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-black">
                      {pet.name} <span className="text-xs opacity-60">· {td(pet.role)}{run.pets[id] ? ` · Lv ${level}` : ""}</span>
                    </span>
                    <span className="block text-xs leading-snug opacity-80"><b>{td(pet.skill)}:</b> {td(pet.levels[level - 1].description)}</span>
                    <span className="block text-[0.65rem] opacity-60">{t("Cooldown {n} turns", { n: pet.levels[level - 1].cooldown })}</span>
                  </span>
                  {buyButton({ kind: "pet", id })}
                </li>
              );
            })}
          </ul>
        </>
      )}

      {tab === "items" && (
        <ul className="mt-2 space-y-1.5">
          {CONSUMABLES.map((c) => (
            <li key={c.id} className="flex items-center gap-3 rounded-xl bg-black/5 p-2">
              <Icon name={c.icon} className="h-9 w-9 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-black">{td(c.name)} <span className="opacity-60">×{run.items[c.id]}</span></span>
                <span className="block text-xs leading-snug opacity-80">{td(c.description)}</span>
              </span>
              {buyButton({ kind: "item", id: c.id })}
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 text-center text-xs opacity-70">{t("Every win pays gold. Beaten enemies can be fought again for more.")}</p>
    </Modal>
  );
}
