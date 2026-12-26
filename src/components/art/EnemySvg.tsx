import type { ComponentType } from "react";
import { Beetle, BogFrog, Gorilla, Monkey, Spider, Vinesnake } from "./enemies-jungle";
import { Bat, BoneRat, Lich, Skeleton, Wisp, Zombie } from "./enemies-graveyard";
import { Captain, Crab, Octopus, Parrot, Shark, Swabbie } from "./enemies-pirates";
import { Cactus, Jackal, Mummy, Scorpion, Sphinx, Wyrm } from "./enemies-desert";
import { Gargoyle, Golem, Guard, Jester, Mage, ShadowKing } from "./enemies-castle";
import { Cyclops, Harpy, Hydra, Medusa, Minotaur, Satyr } from "./enemies-greek";
import { AlleyCat, Bruiser, Crook, Gator, Goon, NightMayor } from "./enemies-gotham";
import { Amoeba, Bacillus, Colony, Germ, Spore, Virus } from "./enemies-bacteria";
import { FrostSprite, IceWolf, PenguinBrute, SnowHare, Snowman, YetiKing } from "./enemies-frost";
import { CottonCloud, Cupcake, Gingerbread, GummyBear, LollyKnight, SugarQueen } from "./enemies-candy";
import { AshGolem, CinderDrake, FireImp, LavaHound, MagmaSlug, Salamander } from "./enemies-volcano";
import { Angler, Jellyfish, LanternEel, Leviathan, Puffer, Urchin } from "./enemies-abyss";
import { Clockmaster, Cuckoo, GearMouse, PendulumKnight, TinSoldier, WindupBot } from "./enemies-clockwork";
import { Drone, GlitchBot, HackerRat, Mainframe, PixelGhost, VendingMimic } from "./enemies-neon";
import { CloudRam, KiteBandit, StormMonk, StormTitan, Thunderbird, WindDjinn } from "./enemies-sky";

/** The old 2D drawings of the enemies, which the 3D models replaced. Only the art studio shows them, so they are not in the built game. */
const ART: Record<string, ComponentType> = {
  vinesnake: Vinesnake, bogfrog: BogFrog, monkey: Monkey, spider: Spider, beetle: Beetle, gorilla: Gorilla,
  wisp: Wisp, bonerat: BoneRat, skeleton: Skeleton, bat: Bat, zombie: Zombie, lich: Lich,
  crab: Crab, parrot: Parrot, swabbie: Swabbie, octopus: Octopus, shark: Shark, captain: Captain,
  scorpion: Scorpion, cactus: Cactus, wyrm: Wyrm, mummy: Mummy, jackal: Jackal, sphinx: Sphinx,
  satyr: Satyr, harpy: Harpy, cyclops: Cyclops, minotaur: Minotaur, medusa: Medusa, hydra: Hydra,
  germ: Germ, spore: Spore, amoeba: Amoeba, bacillus: Bacillus, virus: Virus, colony: Colony,
  guard: Guard, jester: Jester, gargoyle: Gargoyle, mage: Mage, golem: Golem, shadowking: ShadowKing,
  snowhare: SnowHare, icewolf: IceWolf, penguin: PenguinBrute, snowman: Snowman, frostsprite: FrostSprite, yetiking: YetiKing,
  gummybear: GummyBear, lollyknight: LollyKnight, cupcake: Cupcake, gingerbread: Gingerbread, cottoncloud: CottonCloud, sugarqueen: SugarQueen,
  magmaslug: MagmaSlug, fireimp: FireImp, salamander: Salamander, ashgolem: AshGolem, lavahound: LavaHound, cinderdrake: CinderDrake,
  angler: Angler, jellyfish: Jellyfish, lanterneel: LanternEel, puffer: Puffer, urchin: Urchin, leviathan: Leviathan,
  gearmouse: GearMouse, cuckoo: Cuckoo, tinsoldier: TinSoldier, windupbot: WindupBot, pendulumknight: PendulumKnight, clockmaster: Clockmaster,
  glitchbot: GlitchBot, drone: Drone, pixelghost: PixelGhost, vendingmimic: VendingMimic, hackerrat: HackerRat, mainframe: Mainframe,
  cloudram: CloudRam, thunderbird: Thunderbird, kitebandit: KiteBandit, stormmonk: StormMonk, winddjinn: WindDjinn, stormtitan: StormTitan,
  alleycat: AlleyCat, goon: Goon, gator: Gator, crook: Crook, bruiser: Bruiser, nightmayor: NightMayor,
};

/** The 2D drawing of an enemy. */
export function EnemySvg({ art }: { art: string }) {
  const Art = ART[art];
  return Art ? <Art /> : null;
}
