import { ABILITY_INFO } from "../lib/abilities";
import { ATTRIBUTES, ATTRIBUTE_ORDER } from "../lib/attributes";
import { ENRAGE_MULT, MAX_STACK } from "../lib/combat";
import { CHARMS, CHARM_ORDER, MAX_EQUIPPED, describeCharm } from "../lib/charms";
import { HEROES, HERO_ORDER } from "../lib/heroes";
import { t, td, type TextKey } from "../lib/i18n";
import { PETS, PET_ORDER } from "../lib/pets";
import { MAX_MISSED_TURNS, TURN_MS } from "../lib/pvp/protocol";
import { REFIGHT_EXP, REFIGHT_GOLD } from "../lib/progression";
import { STAGES } from "../lib/stages";
import { Icon } from "./art/Icons";
import type { AbilityKind } from "../lib/types";
import { Modal, Rich } from "./ui";

const ENEMY_TIPS: Record<AbilityKind, TextKey> = {
  heavy: "a big hit. Good moment for a Dodge tile or a heal.",
  double: "two hits in one turn.",
  lifesteal: "it heals for part of the damage it deals.",
  poison: "you lose HP at the start of each turn. Purity cures it.",
  freeze: "some of your tiles get locked for a few turns.",
  weaken: "you take 30% more damage for a few turns.",
  guard: "blocks part of your next word. Break it with a short word, or use a Shatter tile.",
  heal: "it recovers HP when hurt. Finish it fast.",
  stone: "turns tiles to stone for the rest of the land. Only a Purity Crystal or beating the boss frees them.",
};

export function HowToPlay({ onClose }: { onClose: () => void }) {
  return (
    <Modal onClose={onClose} wide>
      <h2 className="text-2xl font-black">{t("How to play")}</h2>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed">
        <li><Rich text={t("Tap letter tiles (or type on a keyboard) to spell a word of **3+ letters**. Tiles don't need to touch.")} /></li>
        <li><Rich text={t("Press **Attack** (or Enter). Longer words and rarer letters hit much harder.")} /></li>
        <li>{t("The enemy strikes back after every word.")}</li>
        <li>{t("Win the battles and the boss of a land to open the roads after it. The road splits: pick your way through {n} lands to the last one and save the realm.", { n: STAGES.length })}</li>
      </ol>
      <p className="mt-2 text-sm"><Rich text={t("You play in the language picked when your account was made: its words, its letters and its text. It stays for the whole adventure.")} /></p>
      <p className="mt-2 text-sm"><Rich text={t("On the world map, tap a land to see every enemy on its road. One **Fight** press takes you through the whole land: your hero walks from battle to battle until the boss. Lose a battle and you can retry it with full HP. Go back to the map instead and the land starts again from its first enemy next time (what you won is kept).")} /></p>
      <p className="mt-2 text-xs opacity-70"><Rich text={t("Need a breather? The **Pause** button stops the battle (and any countdown).")} /></p>

      <h3 className="mt-4 text-lg font-black">{t("Characters")}</h3>
      <p className="text-sm">{t("You pick one when you create your account. Online matches use it too; guests pick any.")}</p>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
        {HERO_ORDER.map((id) => (
          <li key={id}><b>{HEROES[id].name}</b> ({td(HEROES[id].role)}): {td(HEROES[id].description)}</li>
        ))}
      </ul>

      <h3 className="mt-4 text-lg font-black">{t("Levels & refights")}</h3>
      <p className="text-sm"><Rich text={t("Every win gives **EXP** and **gold**. Each level gives a level-up point. Spend points to raise a stat (HP, word damage, armor, critical chance or enchanted letters), rank up a charm, or level up a pet. Each one costs more points the higher it goes, and each level needs more EXP than the last.")} /></p>
      <p className="mt-1 text-sm"><Rich text={t("Need to get stronger? Tap a cleared land on the map and **refight** it: all its enemies again, boss included. Enemies you've already beaten give {n}% EXP and {g}% gold, so grinding always pays. After the last boss, every land stays open, and the roads you skipped are still waiting.", { n: Math.round(REFIGHT_EXP * 100), g: Math.round(REFIGHT_GOLD * 100) })} /></p>

      <h3 className="mt-4 text-lg font-black">{t("Shop")}</h3>
      <p className="text-sm"><Rich text={t("Spend gold in the **Shop** on the map: charms, pets and items. There's no shopping in the middle of a battle.")} /></p>

      <h3 className="mt-4 text-lg font-black">{t("Letter coins")}</h3>
      <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="flex items-center gap-1"><span className="wb-coin !static inline-block" data-tier="1" /> {t("Bronze: common, weak")}</span>
        <span className="flex items-center gap-1"><span className="wb-coin !static inline-block" data-tier="2" /> {t("Silver: stronger")}</span>
        <span className="flex items-center gap-1"><span className="wb-coin !static inline-block" data-tier="3" /> {t("Gold: rare, strongest")}</span>
      </p>

      <h3 className="mt-4 text-lg font-black">{t("Timed enemies")}</h3>
      <p className="text-sm"><Rich text={t("Enemies marked **TIMED** don't wait for your turn. They attack whenever their countdown runs out, so spell as many words as you can before it does.")} /></p>

      <h3 className="mt-4 text-lg font-black">{t("Your letters carry over")}</h3>
      <p className="text-sm">{t("Within a land, your letter board and any effects on you (poison, locked tiles, stones, dodge…) carry into the next battle. Beating the land's boss gives you a fresh board and clears everything.")}</p>

      <h3 className="mt-4 text-lg font-black">{t("Enchanted letters")}</h3>
      <p className="text-xs opacity-70"><Rich text={t("Glowing tiles add an effect to any word that uses them. Use several tiles of the same kind in one word and the effect **stacks** (up to {n} tiles).", { n: MAX_STACK })} /></p>
      <ul className="mt-2 space-y-2">
        {ATTRIBUTE_ORDER.map((id) => {
          const a = ATTRIBUTES[id];
          return (
            <li key={id} className="flex gap-2 text-sm">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-[#2b1d14] text-white" style={{ background: a.color }}>
                <Icon name={id} className="h-3.5 w-3.5" />
              </span>
              <span>
                <b>{td(a.name)}:</b> {td(a.description)} <span className="opacity-60">{td(a.howToGet)}</span>
              </span>
            </li>
          );
        })}
      </ul>

      <h3 className="mt-4 text-lg font-black">{t("The bag")}</h3>
      <p className="text-sm"><Icon name="bag" className="inline h-4 w-4" /> {t("Tap the bag behind your hero in battle to use items and see your charms.")}</p>

      <h3 className="mt-4 text-lg font-black">{t("Charms")}</h3>
      <p className="text-sm"><Rich text={t("Charms are passive gear that trigger **by chance**. Buy them in the shop, pick up to {n} from the Bag on the map before a battle, and rank them up with level-up points (max ★★★).", { n: MAX_EQUIPPED })} /></p>
      <ul className="mt-2 space-y-1.5">
        {CHARM_ORDER.map((id) => (
          <li key={id} className="flex gap-2 text-sm">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-[#2b1d14] text-white" style={{ background: CHARMS[id].color }}>
              <Icon name={CHARMS[id].icon} className="h-3.5 w-3.5" />
            </span>
            <span><b>{td(CHARMS[id].name)}:</b> {describeCharm(id, 1)}</span>
          </li>
        ))}
      </ul>

      <h3 className="mt-4 text-lg font-black">{t("Items")}</h3>
      <ul className="mt-1 space-y-1.5 text-sm">
        <li className="flex gap-2"><Icon name="potion" className="h-5 w-5 shrink-0" /> <span><b>{td("Heal Potion")}:</b> {t("restores 25% of your max HP.")}</span></li>
        <li className="flex gap-2"><Icon name="crystal" className="h-5 w-5 shrink-0" /> <span><b>{td("Purity Crystal")}:</b> {t("removes poison, broken armor, locked tiles and stones.")}</span></li>
        <li className="flex gap-2"><Icon name="swap" className="h-5 w-5 shrink-0" /> <span><b>{td("Swap Letters")}:</b> {t("rerolls every free tile. Save it for a bad board.")}</span></li>
      </ul>
      <p className="mt-1 text-xs opacity-70">{t("Buy items in the shop on the map. Using one doesn't cost your turn.")}</p>

      <h3 className="mt-4 text-lg font-black">{t("Enemy tricks")}</h3>
      <p className="text-sm"><Rich text={t("Every enemy has its own abilities, and each fight is a little harder than the last. The **Next** tag under the enemy's HP shows its coming move, so plan ahead.")} /></p>
      <ul className="mt-2 space-y-1.5">
        {(Object.keys(ABILITY_INFO) as AbilityKind[]).map((kind) => (
          <li key={kind} className="flex gap-2 text-sm">
            <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 border-[#2b1d14] text-white" style={{ background: ABILITY_INFO[kind].color }}>
              <Icon name={ABILITY_INFO[kind].icon} className="h-3 w-3" />
            </span>
            <span><b>{td(ABILITY_INFO[kind].name)}:</b> {t(ENEMY_TIPS[kind])}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs opacity-70"><Rich text={t("Bosses become **Enraged** below 50% HP and hit {n}% harder.", { n: Math.round((ENRAGE_MULT - 1) * 100) })} /></p>

      <h3 className="mt-4 text-lg font-black">{t("Pets")}</h3>
      <p className="text-sm"><Rich text={t("Adopt pets in the shop, and pick the one that comes along in the Bag. Its skill fires **on its own** as soon as it's ready (the number above the pet counts down). Level it up with level-up points.")} /></p>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
        {PET_ORDER.map((id) => (
          <li key={id}><b>{PETS[id].name}</b> ({td(PETS[id].role)}): {td(PETS[id].levels[0].description)}</li>
        ))}
      </ul>

      <h3 className="mt-4 text-lg font-black">{t("Duels")}</h3>
      <p className="text-sm">{t("Play online against a friend: one of you creates a room, the other joins with its code.")}</p>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">
        <li><Rich text={t("You take turns. Each turn is **one word** and at most {n} seconds. Miss {missed} turns in a row and you lose.", { n: TURN_MS / 1000, missed: MAX_MISSED_TURNS })} /></li>
        <li>{t("Everyone has their own 16 letters, and nobody can see the other player's.")}</li>
        <li>{t("Who goes first is random. The second player starts with one power-up tile.")}</li>
        <li>{t("Logged in, you bring your hero's stats and upgrades, your equipped charms and your pet. Items stay behind.")}</li>
        <li><Rich text={t("The host can set a **gold bet**: both players put in the same amount and the winner takes it all. Free matches stay free.")} /></li>
        <li>{t("Freeze skips one turn, never more. A dodge avoids one whole word.")}</li>
        <li>{t("Bad letters? Swap trades your turn for 16 new ones.")}</li>
      </ul>

      <button type="button" className="wb-btn wb-btn-primary mt-5 w-full" onClick={onClose}>
        {t("Got it")}
      </button>
    </Modal>
  );
}
