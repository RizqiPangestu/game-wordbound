import type { ComponentType, ReactNode } from "react";
import { HEROES, HERO_ORDER, TWIN_ACCENT } from "../lib/heroes";
import { HERO_MODELS } from "./models/heroes";
import { JungleLand } from "./lands/jungle";
import { JUNGLE_MODELS } from "./models/jungle";
import { ABYSS_MODELS } from "./models/abyss";
import { BACTERIA_MODELS } from "./models/bacteria";
import { CANDY_MODELS } from "./models/candy";
import { CASTLE_MODELS } from "./models/castle";
import { CLOCKWORK_MODELS } from "./models/clockwork";
import { DESERT_MODELS } from "./models/desert";
import { FROST_MODELS } from "./models/frost";
import { GOTHAM_MODELS } from "./models/gotham";
import { GRAVEYARD_MODELS } from "./models/graveyard";
import { GREEK_MODELS } from "./models/greek";
import { NEON_MODELS } from "./models/neon";
import { PIRATES_MODELS } from "./models/pirates";
import { SKY_MODELS } from "./models/sky";
import { VOLCANO_MODELS } from "./models/volcano";
import { PET_MODELS } from "./models/pets";

/**
 * Every 3D model that is rendered to a picture for the game. `file` is where the picture goes, under
 * public/art/ (as .webp), and how the game finds it.
 */

/** portrait = an enemy looking straight at the player, for the map. */
export type ArtKind = "hero" | "pet" | "enemy" | "portrait" | "land";

export interface ArtModel {
  file: string;
  kind: ArtKind;
  /** Hovers above the ground: the picture leaves a gap under it, and the game's shadow is fainter. */
  floating?: boolean;
  /** Portraits only: how far to stay turned (-1 as in battle, 0 straight on), for bodies that are a blob from the front. */
  turn?: number;
  /** Width of the shadow the game draws under it, in the 120-wide character box. */
  shadow?: number;
  model: () => ReactNode;
}

const heroes: ArtModel[] = HERO_ORDER.flatMap((id) => {
  const Model = HERO_MODELS[id];
  return [
    { file: `hero/${id}`, kind: "hero" as const, shadow: 30, model: () => <Model accent={HEROES[id].color} /> },
    { file: `hero/${id}-twin`, kind: "hero" as const, shadow: 30, model: () => <Model accent={TWIN_ACCENT} /> },
  ];
});

const pets: ArtModel[] = [
  { file: "pet/sparky", kind: "pet", floating: true, shadow: 22, model: () => <PET_MODELS.sparky /> },
  { file: "pet/pocket", kind: "pet", shadow: 24, model: () => <PET_MODELS.pocket /> },
  { file: "pet/bloom", kind: "pet", shadow: 28, model: () => <PET_MODELS.bloom /> },
];

interface EnemyInfo {
  /** Shadow width. */
  shadow: number;
  floating?: boolean;
  turn?: number;
}

/** A land's enemies: the models, and for each (by its art id, the `art` of StageDef enemies) how it stands. */
function land<K extends string>(models: Record<K, ComponentType>, info: Record<K, EnemyInfo>): ArtModel[] {
  return (Object.keys(info) as K[]).map((id) => {
    const Model: ComponentType = models[id];
    return { file: `enemy/${id}`, kind: "enemy", ...info[id], model: () => <Model /> };
  });
}

const enemies: ArtModel[] = [
  ...land(JUNGLE_MODELS, { vinesnake: { shadow: 38 }, bogfrog: { shadow: 44 }, monkey: { shadow: 30 }, spider: { shadow: 44 }, beetle: { shadow: 40 }, gorilla: { shadow: 46 } }),
  ...land(GRAVEYARD_MODELS, { wisp: { shadow: 26, floating: true }, bonerat: { shadow: 38 }, skeleton: { shadow: 30 }, bat: { shadow: 30, floating: true }, zombie: { shadow: 32 }, lich: { shadow: 44 } }),
  ...land(PIRATES_MODELS, { crab: { shadow: 44 }, parrot: { shadow: 28 }, swabbie: { shadow: 34 }, octopus: { shadow: 40 }, shark: { shadow: 38 }, captain: { shadow: 46 } }),
  ...land(DESERT_MODELS, { scorpion: { shadow: 44 }, cactus: { shadow: 34 }, wyrm: { shadow: 48 }, mummy: { shadow: 32 }, jackal: { shadow: 34 }, sphinx: { shadow: 54 } }),
  ...land(GREEK_MODELS, { satyr: { shadow: 30 }, harpy: { shadow: 26, floating: true }, cyclops: { shadow: 40 }, minotaur: { shadow: 40 }, medusa: { shadow: 30 }, hydra: { shadow: 46 } }),
  ...land(BACTERIA_MODELS, { germ: { shadow: 28 }, spore: { shadow: 30 }, amoeba: { shadow: 38 }, bacillus: { shadow: 30, floating: true, turn: -0.75 }, virus: { shadow: 30, floating: true }, colony: { shadow: 46 } }),
  ...land(CASTLE_MODELS, { guard: { shadow: 34 }, jester: { shadow: 32 }, gargoyle: { shadow: 44 }, mage: { shadow: 34 }, golem: { shadow: 46 }, shadowking: { shadow: 50 } }),
  ...land(FROST_MODELS, { snowhare: { shadow: 34 }, icewolf: { shadow: 44 }, penguin: { shadow: 38 }, snowman: { shadow: 40 }, frostsprite: { shadow: 26, floating: true }, yetiking: { shadow: 54 } }),
  ...land(CANDY_MODELS, { gummybear: { shadow: 30 }, lollyknight: { shadow: 34 }, cupcake: { shadow: 34 }, gingerbread: { shadow: 34 }, cottoncloud: { shadow: 30, floating: true }, sugarqueen: { shadow: 52 } }),
  ...land(VOLCANO_MODELS, { magmaslug: { shadow: 44 }, fireimp: { shadow: 26, floating: true }, salamander: { shadow: 46 }, ashgolem: { shadow: 50 }, lavahound: { shadow: 46 }, cinderdrake: { shadow: 54 } }),
  ...land(ABYSS_MODELS, { angler: { shadow: 38 }, jellyfish: { shadow: 26, floating: true }, lanterneel: { shadow: 42 }, puffer: { shadow: 34 }, urchin: { shadow: 36 }, leviathan: { shadow: 54 } }),
  ...land(CLOCKWORK_MODELS, { gearmouse: { shadow: 38 }, cuckoo: { shadow: 30, floating: true }, tinsoldier: { shadow: 32 }, windupbot: { shadow: 40 }, pendulumknight: { shadow: 38 }, clockmaster: { shadow: 52 } }),
  ...land(NEON_MODELS, { glitchbot: { shadow: 28 }, drone: { shadow: 30, floating: true }, pixelghost: { shadow: 26, floating: true }, vendingmimic: { shadow: 38 }, hackerrat: { shadow: 34 }, mainframe: { shadow: 54 } }),
  ...land(SKY_MODELS, { cloudram: { shadow: 38 }, thunderbird: { shadow: 28, floating: true }, kitebandit: { shadow: 34 }, stormmonk: { shadow: 34 }, winddjinn: { shadow: 22, floating: true }, stormtitan: { shadow: 52 } }),
  ...land(GOTHAM_MODELS, { alleycat: { shadow: 34 }, goon: { shadow: 38 }, gator: { shadow: 44 }, crook: { shadow: 34 }, bruiser: { shadow: 50 }, nightmayor: { shadow: 50 } }),
];

/** The same enemies again, facing the player: portrait/<id>. */
const portraits: ArtModel[] = enemies.map((m) => ({ ...m, file: m.file.replace("enemy/", "portrait/"), kind: "portrait" }));

const lands: ArtModel[] = [{ file: "land/jungle", kind: "land", model: () => <JungleLand /> }];

export const MODELS: ArtModel[] = [...heroes, ...pets, ...enemies, ...portraits, ...lands];

export const modelFor = (file: string) => MODELS.find((m) => m.file === file);
