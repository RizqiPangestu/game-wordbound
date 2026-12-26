import { MAX_EQUIPPED } from "./charms";
import { MAX_ITEMS } from "./combat";
import type { CharmId, Items, PetId, RunState } from "./types";

/**
 * The shop on the map. Charms and pets are bought once, then ranked up with level-up points.
 * Prices are fixed: early on a charm takes a land or two of gold, later it takes a few fights.
 */
export const ITEM_PRICE: Record<keyof Items, number> = { heal: 100, purity: 50, swap: 50 };

export const CHARM_PRICE: Record<CharmId, number> = {
  bell: 360,
  sun: 390,
  buckler: 680,
  thorn: 780,
  venom: 585,
  fang: 595,
  quill: 1000,
  eagle: 615,
  frost: 430,
  feather: 530,
};

export const PET_PRICE: Record<PetId, number> = { pocket: 2000, bloom: 2000, sparky: 2000 };

export type Purchase = { kind: "item"; id: keyof Items } | { kind: "charm"; id: CharmId } | { kind: "pet"; id: PetId };

export function price(p: Purchase): number {
  if (p.kind === "item") return ITEM_PRICE[p.id];
  if (p.kind === "charm") return CHARM_PRICE[p.id];
  return PET_PRICE[p.id];
}

/** ok, or why not: already owned, bag full, or not enough gold. */
export type BuyCheck = "ok" | "owned" | "full" | "gold";

export function canBuy(run: RunState, p: Purchase): BuyCheck {
  if (p.kind === "charm" && run.charms[p.id]) return "owned";
  if (p.kind === "pet" && run.pets[p.id]) return "owned";
  if (p.kind === "item" && run.items[p.id] >= MAX_ITEMS) return "full";
  return run.gold >= price(p) ? "ok" : "gold";
}

/** Pays and adds the purchase. A new charm is equipped while there's a free slot; a first pet comes along at once. */
export function buy(run: RunState, p: Purchase): RunState {
  if (canBuy(run, p) !== "ok") return run;
  const next = { ...run, gold: run.gold - price(p) };
  if (p.kind === "item") return { ...next, items: { ...run.items, [p.id]: run.items[p.id] + 1 } };
  if (p.kind === "charm") {
    const equipped = run.equipped.length < MAX_EQUIPPED ? [...run.equipped, p.id] : run.equipped;
    return { ...next, charms: { ...run.charms, [p.id]: 1 }, equipped };
  }
  return { ...next, pets: { ...run.pets, [p.id]: 1 }, pet: run.pet ?? p.id };
}
