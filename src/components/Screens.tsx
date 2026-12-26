import { Suspense, lazy, useState } from "react";
import { ABILITY_INFO, describeAbility } from "../lib/abilities";
import type { AccountError, SaveStatus } from "../lib/account";
import { PETS, activePet } from "../lib/pets";
import { HEROES, heroStats } from "../lib/heroes";
import { t, td } from "../lib/i18n";
import { MAX_EQUIPPED, equippedCharms } from "../lib/charms";
import { REFIGHT_EXP, REFIGHT_GOLD, expReward, expToNext, goldReward, type Upgrade } from "../lib/progression";
import { BETWEEN_FIGHT_HEAL, BOSS_HP_BONUS, BOSS_POWER_BONUS } from "../lib/save";
import type { Purchase } from "../lib/shop";
import { FINAL_LAND, MAIN_ROAD, ROUTES, STAGES, beatenIn, isBeaten, isCleared, isOpen, stageIndex } from "../lib/stages";
import type { CharmId, PetId, RunState } from "../lib/types";
import { accountErrorText } from "./Account";
import { LevelUpModal, PointIcon, Points } from "./LevelUp";
import { Gold, Shop } from "./Shop";
import { StageBackground } from "./art/Backgrounds";
import { EnemyArt, EnemyPortrait } from "./art/Enemy";
import { HeroArt } from "./art/heroes";
import { Icon } from "./art/Icons";
import { PetArt } from "./art/Pets";
import { Bag, CharmBadge } from "./Bag";
import { Globe, type GlobeLand, type LandState } from "./WorldMap";
import { HpBar, Modal, Quiet, Rich, SoundToggles, clickSfx } from "./ui";

/** The live 3D title picture comes with three.js, so it loads after the title is on screen. */
const TitleScene = lazy(() => import("../art3d/TitleScene"));

/* ------------------------------------------------------------------ title */

/** Where the account is: logged out, loading the saved login, logged in, or the saved login failed to load. */
export type TitleAccount =
  | { state: "out" }
  | { state: "loading"; username: string }
  | { state: "in"; username: string; run: RunState }
  | { state: "error"; username: string; error: AccountError };

export function TitleScreen({
  account,
  accountsReady,
  dictStatus,
  onLogin,
  onSignup,
  onContinue,
  onRetry,
  onLogout,
  onDuel,
  onHelp,
}: {
  account: TitleAccount;
  /** Whether this copy of the site can make accounts at all; null while checking. */
  accountsReady: boolean | null;
  dictStatus: "loading" | "ready" | "error";
  onLogin: () => void;
  onSignup: () => void;
  onContinue: () => void;
  onRetry: () => void;
  onLogout: () => void;
  /** Online play against another person. */
  onDuel: () => void;
  onHelp: () => void;
}) {
  const run = account.state === "in" ? account.run : null;
  const hero = run?.hero ?? "pip";
  // The pictures stay until the live scene has drawn its first frame, so nothing flashes.
  const [live, setLive] = useState(false);
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center px-4 pb-8 pt-4">
      <div className="flex w-full justify-end">
        <SoundToggles />
      </div>
      <div className="relative mt-2 aspect-[16/10] w-full overflow-hidden rounded-3xl border-[3px] border-[#2b1d14]">
        {!live && (
          <>
            <StageBackground stage="jungle" />
            <div className="wb-actor absolute bottom-[4%] left-[8%] w-[38%]"><HeroArt id={hero} /></div>
            <div className="wb-actor wb-floating absolute bottom-[6%] left-[44%] w-[18%]"><PetArt id="sparky" /></div>
            <div className="wb-actor absolute bottom-[4%] left-[60%] w-[18%]"><PetArt id="pocket" /></div>
            <div className="wb-actor absolute bottom-[4%] left-[77%] w-[20%]"><PetArt id="bloom" /></div>
          </>
        )}
        <div className="absolute inset-0" aria-hidden>
          <Quiet onError={() => setLive(false)}>
            <Suspense fallback={null}>
              <TitleScene key={hero} hero={hero} onReady={() => setLive(true)} />
            </Suspense>
          </Quiet>
        </div>
      </div>
      <h1 className="wb-display mt-5 text-center text-5xl text-amber-300 sm:text-6xl">Wordbound</h1>
      <p className="mt-1 text-center text-sm opacity-80">
        {t("Spell words to fight across {n} lands. The longer the word, the bigger the hit.", { n: STAGES.length })}
      </p>

      <div className="mt-6 flex w-full max-w-xs flex-col gap-3">
        {account.state === "in" && run && (
          <>
            <button type="button" className="wb-btn wb-btn-primary text-lg" onClick={() => { clickSfx(); onContinue(); }}>
              {run.finished ? t("Explore the saved world") : t("Continue: {name}", { name: td(STAGES[run.stage].name) })}
            </button>
            <p className="-mt-1 text-center text-xs opacity-75">
              {t("Logged in as {name}", { name: account.username })} ·{" "}
              <button type="button" className="font-bold underline" onClick={() => { clickSfx(); onLogout(); }}>{t("Log out")}</button>
            </p>
          </>
        )}
        {account.state === "loading" && <p role="status" className="text-center text-sm font-bold">{t("Loading {name}'s adventure…", { name: account.username })}</p>}
        {account.state === "error" && (
          <div className="flex flex-col gap-2">
            <p role="alert" className="rounded-xl bg-red-100 p-2 text-center text-sm font-bold text-red-800">{accountErrorText(account.error)}</p>
            {account.error !== "badSession" && (
              <button type="button" className="wb-btn wb-btn-primary text-lg" onClick={() => { clickSfx(); onRetry(); }}>{t("Try again")}</button>
            )}
            <button type="button" className="wb-btn" onClick={() => { clickSfx(); onLogout(); }}>{t("Log out")}</button>
          </div>
        )}
        {account.state === "out" && (
          <>
            <button type="button" className="wb-btn wb-btn-primary text-lg" disabled={accountsReady === false} onClick={() => { clickSfx(); onLogin(); }}>
              {t("Log in")}
            </button>
            <button type="button" className="wb-btn text-lg" disabled={accountsReady === false} onClick={() => { clickSfx(); onSignup(); }}>
              {t("Create account")}
            </button>
            {accountsReady === false && (
              <p className="rounded-xl bg-black/30 p-2 text-center text-xs">{t("Accounts aren't available on this copy of the site, so the adventure can't be played here.")}</p>
            )}
          </>
        )}
        <button type="button" className="wb-btn text-lg" onClick={() => { clickSfx(); onDuel(); }}>
          {t("Duel a friend")}
        </button>
        <button type="button" className="wb-btn wb-btn-ghost" onClick={() => { clickSfx(); onHelp(); }}>
          {t("How to play")}
        </button>
        {dictStatus === "loading" && <p className="text-center text-xs opacity-60">{t("Loading dictionary…")}</p>}
        {dictStatus === "error" && <p className="text-center text-xs text-red-300">{t("Couldn't load the dictionary. Check your connection and refresh.")}</p>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ map */

function landState(run: RunState, i: number): LandState {
  return isCleared(run, i) ? "cleared" : isOpen(run, i) ? "current" : "locked";
}

/** Lands still to be beaten that the hero can travel to now. */
const openLands = (run: RunState) => STAGES.map((_, i) => i).filter((i) => landState(run, i) === "current");

/** Where "Journey on" goes: the land the hero is in if it isn't done, else the open land on the main road, else a side road. */
function nextLand(run: RunState): number | null {
  const open = openLands(run);
  if (open.includes(run.stage)) return run.stage;
  return open.find((i) => MAIN_ROAD.has(STAGES[i].id)) ?? open[0] ?? null;
}

/** The land whose boss opens this one. */
function landBefore(land: number) {
  const from = ROUTES[STAGES[land].id].from;
  return from ? td(STAGES[stageIndex(from)].name) : "";
}

const SAVE_TEXT = { saved: "Saved", saving: "Saving…", error: "Not saved yet" } as const;

export function MapScreen({
  run,
  saveStatus,
  dictReady,
  onFight,
  onEquip,
  onPet,
  onBuy,
  onUpgrade,
  onTitle,
  onHelp,
}: {
  run: RunState;
  saveStatus: SaveStatus;
  dictReady: boolean;
  onFight: (stage: number) => void;
  onEquip: (equipped: CharmId[]) => void;
  onPet: (pet: PetId | null) => void;
  onBuy: (p: Purchase) => void;
  onUpgrade: (u: Upgrade) => void;
  onTitle: () => void;
  onHelp: () => void;
}) {
  const next = nextLand(run);
  const roads = openLands(run).length;
  const [selected, setSelected] = useState(next ?? run.stage);
  const [open, setOpen] = useState<number | null>(null);
  const [bag, setBag] = useState(false);
  const [shop, setShop] = useState(false);
  const [levelUp, setLevelUp] = useState(false);
  const pet = activePet(run);
  const charms = equippedCharms(run);
  const stats = heroStats(run);
  const lands: GlobeLand[] = STAGES.map((s, i) => ({ id: s.id, name: td(s.name), state: landState(run, i), art: s.enemies[s.enemies.length - 1].art, started: beatenIn(run, i) > 0 }));

  /** Spins the globe to a land; `show` also opens its popup. */
  const goTo = (i: number, show: boolean) => {
    clickSfx();
    setSelected(i);
    if (show) setOpen(i);
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-3 px-3 pb-8 pt-3">
      <div className="flex items-center justify-between">
        <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 text-sm" onClick={onTitle}>{t("Title")}</button>
        <div className="flex gap-1.5">
          <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 font-black" onClick={onHelp} aria-label={t("How to play")}>?</button>
          <SoundToggles />
        </div>
      </div>

      {/* hero */}
      <div className="wb-panel p-3">
        <div className="flex items-center gap-3">
          <div className="w-14 shrink-0"><HeroArt id={run.hero} /></div>
          <div className="min-w-0 flex-1">
            <div className="flex justify-between text-sm font-black">
              <span>{HEROES[run.hero].name} · Lv {run.level}</span>
              <span>{run.hp}/{run.maxHp} HP</span>
            </div>
            <HpBar hp={run.hp} max={run.maxHp} />
            <div className="mt-1 flex items-center gap-2">
              <div className="wb-hp !h-2 flex-1" role="meter" aria-label="EXP" aria-valuemin={0} aria-valuemax={expToNext(run.level)} aria-valuenow={run.exp}>
                <span style={{ width: `${Math.min(100, (run.exp / expToNext(run.level)) * 100)}%`, background: "#60a5fa" }} />
              </div>
              <span className="shrink-0 text-[0.65rem] font-bold opacity-70">EXP {run.exp}/{expToNext(run.level)}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[0.7rem] font-bold">
              <span title={t("Word damage multiplier")}>{t("Power")} ×{stats.power.toFixed(2)}</span>
              <span title={t("Enemy damage blocked")}>{t("Armor")} {Math.round(stats.armor * 100)}%</span>
              <span title={t("Extra critical-hit chance")}>{t("Crit")} +{Math.round(stats.crit * 100)}%</span>
              {pet && <span className="flex items-center gap-1"><Icon name="paw" className="h-3.5 w-3.5" />{PETS[pet.id].name} Lv {pet.level}</span>}
            </div>
          </div>
        </div>
        <BagStrip run={run} onOpen={() => { clickSfx(); setBag(true); }} />
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button type="button" className="wb-btn !py-2 text-sm" onClick={() => { clickSfx(); setShop(true); }}>
            <Icon name="bag" className="h-4 w-4" /> {t("Shop")} · <Gold amount={run.gold} />
          </button>
          <button type="button" className={`wb-btn !py-2 text-sm ${run.points > 0 ? "wb-btn-primary wb-pulse" : ""}`} onClick={() => { clickSfx(); setLevelUp(true); }}>
            {run.points > 0 ? <>{t("Level up")} <Points amount={run.points} /></> : <><PointIcon /> {t("Upgrades")}</>}
          </button>
        </div>
        <p className={`mt-1.5 text-right text-[0.65rem] font-bold ${saveStatus === "error" ? "text-red-700" : "opacity-60"}`} role="status">
          {t(SAVE_TEXT[saveStatus])}
        </p>
      </div>

      {/* globe: tap a land to open it */}
      <div className="relative overflow-hidden rounded-3xl border-[3px] border-[#2b1d14] bg-[radial-gradient(circle_at_50%_40%,#1b2a5c,#0b1026_70%)] px-2 pb-3 pt-3">
        <Globe lands={lands} seed={run.mapSeed} selected={selected} onSelect={(i) => goTo(i, true)} />
        <p className="mt-1 text-center text-[0.7rem] font-bold opacity-70">{t("Drag to spin · tap a land to see its enemies")}</p>
        {roads > 1 && <p className="mt-0.5 text-center text-[0.7rem] font-bold text-amber-300">{t("The road splits: {n} lands are open. Pick any of them.", { n: roads })}</p>}
        <div className="mt-2 flex items-center justify-between gap-2">
          <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 text-sm" onClick={() => goTo((selected - 1 + STAGES.length) % STAGES.length, false)} aria-label={t("Previous land")}>‹</button>
          <button type="button" className="wb-btn wb-btn-primary min-w-0 flex-1 !py-2" onClick={() => goTo(next ?? selected, true)}>
            <span className="truncate">{next === null ? t("Revisit: {name}", { name: td(STAGES[selected].name) }) : t("Journey on: {name}", { name: td(STAGES[next].name) })}</span>
          </button>
          <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 text-sm" onClick={() => goTo((selected + 1) % STAGES.length, false)} aria-label={t("Next land")}>›</button>
        </div>
      </div>

      {run.finished && (
        <div className="wb-panel p-3 text-sm">
          <Rich text={t("**The world is saved!** Keep exploring: visit the roads you skipped, and refight any land for EXP and gold.")} />
        </div>
      )}

      {open !== null && (
        <LandModal
          run={run}
          land={open}
          dictReady={dictReady}
          onFight={() => onFight(open)}
          onBag={() => { clickSfx(); setBag(true); }}
          onClose={() => setOpen(null)}
        />
      )}

      {bag && (
        <Bag
          hero={{ id: run.hero, level: run.level, hp: run.hp, maxHp: run.maxHp, ...stats }}
          luck={HEROES[run.hero].charmLuck}
          charms={run.charms}
          equipped={charms.map((c) => c.id)}
          items={run.items}
          pets={run.pets}
          pet={run.pet}
          onPet={onPet}
          onClose={() => setBag(false)}
          onEquip={onEquip}
        />
      )}
      {shop && <Shop run={run} onBuy={onBuy} onClose={() => setShop(false)} />}
      {levelUp && <LevelUpModal run={run} onUpgrade={onUpgrade} onClose={() => setLevelUp(false)} />}
    </div>
  );
}

/** Equipped charms and item counts; opens the Bag. */
function BagStrip({ run, onOpen, label = t("Open bag: equip charms and see items") }: { run: RunState; onOpen: () => void; label?: string }) {
  const charms = equippedCharms(run);
  return (
    <button
      type="button"
      className="mt-2 flex w-full items-center gap-2 rounded-xl border-2 border-[#2b1d14] bg-[#f3e2c0] p-1.5 text-left text-[#2b1d14] active:translate-y-[1px]"
      onClick={onOpen}
      aria-label={label}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-[3px] border-[#2b1d14] bg-[#c98a4b] text-[#5a3414]">
        <Icon name="bag" className="h-5 w-5" />
      </span>
      <span className="flex gap-1">
        {Array.from({ length: MAX_EQUIPPED }).map((_, i) =>
          charms[i] ? (
            <CharmBadge key={i} id={charms[i].id} rank={charms[i].rank} size="sm" />
          ) : (
            <span key={i} className="h-7 w-7 rounded-full border-2 border-dashed border-[#2b1d14]/40" />
          ),
        )}
      </span>
      <span className="ml-auto flex items-center gap-2 pr-1 text-xs font-black">
        <span className="flex items-center gap-0.5"><Icon name="potion" className="h-4 w-4" />{run.items.heal}</span>
        <span className="flex items-center gap-0.5"><Icon name="crystal" className="h-4 w-4" />{run.items.purity}</span>
        <span className="flex items-center gap-0.5"><Icon name="swap" className="h-4 w-4" />{run.items.swap}</span>
      </span>
    </button>
  );
}

/** A land's popup: every enemy on its road, their stats, and the button that starts the run through it. */
function LandModal({
  run,
  land,
  dictReady,
  onFight,
  onBag,
  onClose,
}: {
  run: RunState;
  land: number;
  dictReady: boolean;
  onFight: () => void;
  onBag: () => void;
  onClose: () => void;
}) {
  const stage = STAGES[land];
  const state = landState(run, land);
  const beatenHere = beatenIn(run, land);
  const [inspect, setInspect] = useState(state === "current" ? Math.min(beatenHere, stage.enemies.length - 1) : 0);
  const target = stage.enemies[inspect];
  const totalExp = stage.enemies.reduce((sum, e, i) => sum + expReward(e, isBeaten(run, land, i)), 0);
  const totalGold = stage.enemies.reduce((sum, e, i) => sum + goldReward(e, isBeaten(run, land, i)), 0);

  return (
    <Modal onClose={onClose} wide>
      <div className="relative -mx-1 -mt-1 overflow-hidden rounded-xl border-[3px] border-[#2b1d14] text-white">
        <div className={`absolute inset-0 ${state === "locked" ? "grayscale" : ""}`}><StageBackground stage={stage.id} /></div>
        <div className="relative bg-gradient-to-b from-black/0 via-black/25 to-black/75 px-3 pb-2.5 pt-8">
          <div className="flex items-center justify-between gap-2 pr-10">
            <div className="text-[0.65rem] font-bold uppercase tracking-wider opacity-90">{t("Land {n} of {total}", { n: land + 1, total: STAGES.length })}</div>
            <span className={`rounded-md px-1.5 py-0.5 text-[0.65rem] font-black uppercase ${state === "cleared" ? "bg-green-600" : state === "current" ? "bg-amber-500 text-[#2b1d14]" : "bg-black/60"}`}>
              {state === "cleared" ? t("Cleared") : state === "locked" ? t("Locked") : land === run.stage ? t("You are here") : t("Open")}
            </span>
          </div>
          <h2 className="wb-display text-3xl">{td(stage.name)}</h2>
          <p className="text-sm opacity-90">{td(stage.subtitle)}</p>
          {!MAIN_ROAD.has(stage.id) && (
            <p className="mt-1 inline-flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[0.65rem] font-bold">
              <Icon name="map" className="h-3 w-3" /> {t("Side road: it ends here. Its enemies still pay EXP and gold.")}
            </p>
          )}
        </div>
      </div>

      {state === "locked" ? (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-black/5 p-3 text-sm">
          <Icon name="lock" className="h-5 w-5 shrink-0" />
          <span>{t("Beat the boss of {name} to travel here.", { name: landBefore(land) })}</span>
        </div>
      ) : (
        <>
          {/* the road: every enemy, in the order they're fought */}
          <div className="mt-3 flex items-center justify-between text-xs font-black">
            <span>{t("The road · {n} battles", { n: stage.enemies.length })}</span>
            <span className="opacity-60">{t("{n}/{total} beaten", { n: beatenHere, total: stage.enemies.length })}</span>
          </div>
          <div className="relative mt-1.5 grid grid-cols-6 gap-1.5">
            <span className="absolute left-[8%] right-[8%] top-[calc(50%-0.6rem)] h-1 rounded bg-[#2b1d14]/20" aria-hidden />
            {stage.enemies.map((e, i) => {
              const beaten = isBeaten(run, land, i);
              const isNew = state === "current" && i === beatenHere;
              const picked = i === inspect;
              return (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => { clickSfx(); setInspect(i); }}
                  className="relative flex flex-col items-center gap-0.5"
                  aria-label={[`${i + 1}. ${td(e.name)}`, e.boss && t("Boss"), beaten && t("beaten")].filter(Boolean).join(", ")}
                  aria-pressed={picked}
                >
                  <span
                    className={`relative grid aspect-square w-full place-items-center rounded-full border-[3px] ${picked ? "border-amber-500 ring-2 ring-amber-400/70" : "border-[#2b1d14]"} ${beaten ? "bg-green-100" : isNew ? "bg-amber-100" : "bg-white"} ${e.boss ? "scale-110" : ""}`}
                  >
                    <span className="w-[85%]"><EnemyPortrait art={e.art} /></span>
                    {beaten && <Icon name="check" className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-600 p-[2px] text-white" />}
                    {e.timer && <Icon name="timer" className="absolute -left-1 -top-1 h-4 w-4 rounded-full bg-red-500 p-[2px] text-white" />}
                  </span>
                  <span className={`text-[0.6rem] font-black uppercase ${e.boss ? "text-amber-600" : "opacity-50"}`}>{e.boss ? t("Boss") : i + 1}</span>
                </button>
              );
            })}
          </div>

          {/* the enemy being looked at */}
          <div className="mt-2 flex items-start gap-3 rounded-xl bg-black/5 p-2">
            <div className="w-16 shrink-0"><EnemyPortrait art={target.art} /></div>
            <div className="min-w-0 flex-1">
              <div className="text-[0.65rem] font-bold uppercase opacity-60">
                {target.boss ? t("Boss") : t("Battle {n}", { n: inspect + 1 })}
                {isBeaten(run, land, inspect) ? ` · ${t("beaten")}` : ""}
              </div>
              <div className="text-lg font-black leading-tight">{td(target.name)}</div>
              <div className="text-xs opacity-80">{td(target.flavor)}</div>
              <div className="mt-1 flex flex-wrap gap-x-3 text-[0.7rem] font-bold">
                <span>HP {target.hp}</span>
                <span>ATK {target.atk[0]}–{target.atk[1]}</span>
                {target.armor > 0 && <span>{t("Armor")} {Math.round(target.armor * 100)}%</span>}
                {target.timer && (
                  <span className="inline-flex items-center gap-0.5 text-red-600">
                    <Icon name="timer" className="h-3 w-3" /> {t("Attacks every {n}s", { n: target.timer })}
                  </span>
                )}
                {target.boss && <span className="text-red-600">{t("Enrages below 50% HP")}</span>}
                <span className="text-sky-700">+{expReward(target, isBeaten(run, land, inspect))} EXP</span>
                <span className="text-amber-700"><Gold amount={goldReward(target, isBeaten(run, land, inspect))} /></span>
              </div>
              <ul className="mt-1.5 space-y-0.5">
                {target.abilities.map((a) => (
                  <li key={a.label} className="flex items-start gap-1 text-[0.7rem] leading-snug">
                    <span className="mt-[1px] grid h-4 w-4 shrink-0 place-items-center rounded-full text-white" style={{ background: ABILITY_INFO[a.kind].color }}>
                      <Icon name={ABILITY_INFO[a.kind].icon} className="h-2.5 w-2.5" />
                    </span>
                    <span><b>{td(a.label)}</b> ({Math.round(a.chance * 100)}%): {describeAbility(a)}</span>
                  </li>
                ))}
                {target.abilities.length === 0 && <li className="text-[0.7rem] opacity-60">{t("Only plain attacks.")}</li>}
              </ul>
            </div>
          </div>

          <BagStrip run={run} onOpen={onBag} label={t("Open bag: choose the charms for this land")} />

          <ul className="mt-2 space-y-0.5 text-[0.7rem] leading-snug opacity-80">
            <li>• {t("One press fights every enemy here back to back, from the first one to the boss.")}</li>
            <li>• {t("You rest {n}% HP between battles. Lose one and you can retry it with full HP.", { n: Math.round(BETWEEN_FIGHT_HEAL * 100) })}</li>
            {beatenHere > 0 && (
              <li>
                • {t("Enemies you've beaten give {n}% EXP and {g}% gold.", { n: Math.round(REFIGHT_EXP * 100), g: Math.round(REFIGHT_GOLD * 100) })}
                {state === "current" ? ` ${t("New ones give full rewards.")}` : ""}
              </li>
            )}
          </ul>

          <button type="button" className="wb-btn wb-btn-primary mt-3 w-full py-3 text-xl" onClick={onFight} disabled={!dictReady}>
            {!dictReady ? t("Loading dictionary…") : t(state === "cleared" ? "Refight {name}" : "Fight through {name}", { name: td(stage.name) })}
          </button>
          <p className="mt-1 text-center text-[0.7rem] opacity-70">
            {t("{hero} {hp}/{max} HP · +{exp} EXP and {gold} gold for the whole land", { hero: HEROES[run.hero].name, hp: run.hp, max: run.maxHp, exp: totalExp, gold: totalGold })}
          </p>
        </>
      )}
    </Modal>
  );
}

/* ------------------------------------------------------------------ stage clear */

export function StageClearScreen({ clearedStage, run, onContinue }: { clearedStage: number; run: RunState; onContinue: () => void }) {
  const cleared = STAGES[clearedStage];
  const last = cleared.id === FINAL_LAND;
  /** Lands this boss opened. */
  const opened = STAGES.filter((s) => ROUTES[s.id].from === cleared.id);
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-4 px-4 py-8">
      <div className="wb-pop text-center">
        <div className="text-sm font-bold uppercase tracking-[0.3em] opacity-70">{t("Land cleared")}</div>
        <h2 className="wb-display text-4xl text-amber-300">{td(cleared.name)}</h2>
      </div>
      <div className="w-40 opacity-80 grayscale"><EnemyArt art={cleared.enemies[5].art} /></div>
      <div className="wb-panel w-full p-4">
        <div className="font-black">{t("Rewards")}</div>
        <ul className="mt-2 space-y-1.5 text-sm">
          <li className="flex items-center gap-2"><Icon name="heart" className="h-4 w-4 text-red-500" /> {t("Max HP +{n} (now {now})", { n: BOSS_HP_BONUS, now: run.maxHp })}</li>
          <li className="flex items-center gap-2"><Icon name="crit" className="h-4 w-4 text-amber-500" /> {t("Word power +{n}% (now ×{now})", { n: Math.round(BOSS_POWER_BONUS * 100), now: heroStats(run).power.toFixed(2) })}</li>
          <li className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-green-600" /> {t("Fully healed, fresh letters, all effects cleared")}</li>
          {opened.map((s) => (
            <li key={s.id} className="flex items-center gap-2"><Icon name="map" className="h-4 w-4 text-sky-600" /> {t("New road open: {name}", { name: td(s.name) })}</li>
          ))}
        </ul>
      </div>
      <button type="button" className="wb-btn wb-btn-primary w-full py-3 text-lg" onClick={onContinue}>
        {last ? t("See the ending") : t("Back to the map")}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ ending */

export function EndingScreen({ run, onExplore }: { run: RunState; onExplore: () => void }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center gap-4 px-4 py-8 text-center">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-[3px] border-[#2b1d14]">
        <StageBackground stage={FINAL_LAND} />
        <div className="wb-actor absolute bottom-[4%] left-[30%] w-[40%]"><HeroArt id={run.hero} /></div>
        {run.pet && <div className={`wb-actor absolute bottom-[4%] left-[64%] w-[20%] ${run.pet === "sparky" ? "wb-floating" : ""}`}><PetArt id={run.pet} /></div>}
      </div>
      <h2 className="wb-display text-4xl text-amber-300">{t("The realm is saved!")}</h2>
      <p className="text-sm opacity-85">{t("The Shadow King has fallen, the Night Mayor is out of office, and the stolen words fly home. {hero} is a legend in every land.", { hero: HEROES[run.hero].name })}</p>
      <div className="wb-panel grid w-full grid-cols-2 gap-3 p-4 text-left text-sm">
        <div><div className="text-xs font-bold uppercase opacity-60">{t("Words spelled")}</div><div className="text-2xl font-black">{run.stats.words}</div></div>
        <div><div className="text-xs font-bold uppercase opacity-60">{t("Enemies defeated")}</div><div className="text-2xl font-black">{run.stats.defeated}</div></div>
        <div><div className="text-xs font-bold uppercase opacity-60">{t("Longest word")}</div><div className="text-xl font-black uppercase">{run.stats.longestWord || "–"}</div></div>
        <div><div className="text-xs font-bold uppercase opacity-60">{t("Biggest hit")}</div><div className="text-2xl font-black">{run.stats.biggestHit}</div></div>
      </div>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <button type="button" className="wb-btn wb-btn-primary py-3 text-lg" onClick={() => { clickSfx(); onExplore(); }}>{t("Explore the world")}</button>
      </div>
    </div>
  );
}
