import { playSfx } from "../lib/audio";
import { CHARMS, CHARM_ORDER, describeCharm } from "../lib/charms";
import { HEROES, heroStats } from "../lib/heroes";
import { t, td } from "../lib/i18n";
import { PETS, PET_ORDER } from "../lib/pets";
import { STAT_ORDER, STAT_UPGRADES, canUpgrade, isMaxed, upgradeCost, type Upgrade } from "../lib/progression";
import type { CharmRank, RunState, StatId } from "../lib/types";
import { CharmBadge } from "./Bag";
import { Icon } from "./art/Icons";
import { PetArt } from "./art/Pets";
import { Modal, clickSfx } from "./ui";

/** The level-up point icon. */
export function PointIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span className={`inline-grid shrink-0 place-items-center rounded-full border-2 border-[#1e3a8a] bg-sky-300 text-[#1e3a8a] ${className}`} aria-hidden>
      <Icon name="point" className="h-[70%] w-[70%]" />
    </span>
  );
}

/** A number of level-up points, shown with the point icon (like `Gold`). */
export function Points({ amount, className = "" }: { amount: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 font-black tabular-nums ${className}`}>
      <PointIcon />
      {amount}
      <span className="sr-only"> {t("level-up points")}</span>
    </span>
  );
}

const pct = (n: number) => `${Math.round(n * 100)}%`;

/** What a stat is now, as the player sees it in battle (character included). */
function statNow(run: RunState, id: StatId) {
  const s = heroStats(run);
  if (id === "hp") return `${run.maxHp} HP`;
  if (id === "power") return `×${s.power.toFixed(2)}`;
  if (id === "armor") return pct(s.armor);
  if (id === "crit") return `+${pct(s.crit)}`;
  return `+${pct(s.luck)}`;
}

/**
 * Spending level-up points on a stat, a charm rank or a pet level. Each shows its price in points, and
 * the price goes up as it does. Points can also be kept for later; the map shows how many are left.
 */
export function LevelUpModal({ run, onUpgrade, onClose }: { run: RunState; onUpgrade: (u: Upgrade) => void; onClose: () => void }) {
  const luck = HEROES[run.hero].charmLuck;
  const charms = CHARM_ORDER.filter((id) => run.charms[id]);
  const pets = PET_ORDER.filter((id) => run.pets[id]);

  const pick = (u: Upgrade) => {
    if (!canUpgrade(run, u)) return;
    playSfx("levelUp");
    onUpgrade(u);
  };

  const row = (key: string, u: Upgrade, art: React.ReactNode, title: React.ReactNode, detail: React.ReactNode) => {
    const maxed = isMaxed(run, u);
    const cost = upgradeCost(run, u);
    return (
      <li key={key}>
        <button
          type="button"
          disabled={!canUpgrade(run, u)}
          onClick={() => pick(u)}
          className="flex w-full items-center gap-3 rounded-xl border-2 border-transparent bg-black/5 p-2 text-left enabled:hover:border-[#2b1d14] enabled:active:translate-y-[1px] disabled:opacity-60"
        >
          {art}
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-black">{title}</span>
            <span className="block text-xs leading-snug opacity-80">{detail}</span>
          </span>
          {maxed ? (
            <span className="shrink-0 rounded-md bg-black/10 px-2 py-1 text-xs font-black uppercase">{t("Max")}</span>
          ) : (
            <span className="shrink-0 rounded-md bg-amber-300 px-2 py-1 text-xs text-[#2b1d14]"><Points amount={cost} /></span>
          )}
        </button>
      </li>
    );
  };

  return (
    <Modal onClose={onClose} wide>
      <div className="text-center">
        <h2 className="wb-display text-3xl text-amber-500">{run.points > 0 ? t("Level up!") : t("Upgrades")}</h2>
        <p className="mt-1 flex items-center justify-center gap-2 text-sm font-bold">
          <span>Lv {run.level}</span>
          <span aria-hidden>·</span>
          <span className="rounded-full bg-sky-100 px-2 py-0.5"><Points amount={run.points} /></span>
        </p>
        {run.points === 0 && <p className="mt-1 text-xs opacity-70">{t("Win battles to level up.")}</p>}
      </div>

      <h3 className="mt-3 text-sm font-black uppercase opacity-70">{t("Stats")}</h3>
      <ul className="mt-1 space-y-1.5">
        {STAT_ORDER.map((id) => {
          const stat = STAT_UPGRADES[id];
          return row(
            id,
            { kind: "stat", id },
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-[#2b1d14] text-white" style={{ background: stat.color }}><Icon name={stat.icon} className="h-5 w-5" /></span>,
            <>{t(stat.name)} <span className="text-xs opacity-60">· {statNow(run, id)}</span></>,
            stat.describe(stat.step),
          );
        })}
      </ul>

      <h3 className="mt-3 text-sm font-black uppercase opacity-70">{t("Charms")}</h3>
      {charms.length === 0 ? (
        <p className="mt-1 rounded-xl bg-black/5 p-2 text-xs opacity-70">{t("Buy charms in the shop on the map, then rank them up here.")}</p>
      ) : (
        <ul className="mt-1 space-y-1.5">
          {charms.map((id) => {
            const rank = run.charms[id] as CharmRank;
            const maxed = rank >= 3;
            return row(
              id,
              { kind: "charm", id },
              <CharmBadge id={id} rank={rank} />,
              <>{td(CHARMS[id].name)} <span className="text-xs text-amber-500">{"★".repeat(rank)}</span></>,
              maxed ? describeCharm(id, rank, luck) : <>{t("Next:")} {describeCharm(id, (rank + 1) as CharmRank, luck)}</>,
            );
          })}
        </ul>
      )}

      <h3 className="mt-3 text-sm font-black uppercase opacity-70">{t("Pets")}</h3>
      {pets.length === 0 ? (
        <p className="mt-1 rounded-xl bg-black/5 p-2 text-xs opacity-70">{t("Adopt a pet in the shop on the map, then level it up here.")}</p>
      ) : (
        <ul className="mt-1 space-y-1.5">
          {pets.map((id) => {
            const level = run.pets[id] ?? 1;
            const maxed = level >= 3;
            const next = PETS[id].levels[(maxed ? 2 : level) as 0 | 1 | 2];
            return row(
              id,
              { kind: "pet", id },
              <span className="w-10 shrink-0"><PetArt id={id} /></span>,
              <>{PETS[id].name} <span className="text-xs opacity-60">· Lv {level}</span></>,
              <>{maxed ? "" : `${t("Next:")} `}{td(next.description)} {t("Cooldown {n} turns", { n: next.cooldown })}</>,
            );
          })}
        </ul>
      )}

      <button type="button" className="wb-btn wb-btn-primary mt-4 w-full" onClick={() => { clickSfx(); onClose(); }}>
        {run.points > 0 ? t("Keep for later") : t("Done")}
      </button>
    </Modal>
  );
}
