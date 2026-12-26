import type { EnemyAbility, EnemyDef, RunState, StageDef, StageId } from "./types";

interface EnemySeed {
  id: string;
  name: string;
  flavor: string;
  /** Extra armor on top of the curve. */
  armor?: number;
  /** Timed enemy: attacks on a countdown instead of after each word. */
  timed?: boolean;
  /** The first ability is the enemy's signature move. */
  abilities: EnemyAbility[];
}

/** Tuning knobs for the difficulty curve. g is the fight number: 0 for the first fight, +6 per step of the journey. */
export const CURVE = {
  hp: (g: number) => 51 + g * 3.5,
  bossHp: (g: number) => (68 + g * 3.85) * 1.5,
  atk: (g: number) => 7.2 + g * 0.7,
  bossAtk: (g: number) => (9.4 + g * 0.72) * 1.25,
  armor: (g: number) => g * 0.15,
  /** Ability chances creep up as the run goes on. */
  abilityScale: (g: number) => 1 + g * 0.15,
  /** Seconds between attacks for timed enemies. */
  timer: (g: number) => Math.max(10, 16 - g * 0.6),
  /** Timed enemies get extra HP because the player can attack several times per enemy attack. */
  timedHp: 1.5,
};

/**
 * Every fight is a little harder than the one before: stats follow one curve over
 * every fight of the run, so there are no flat spots between enemies or between lands.
 */
function buildEnemy(step: number, index: number, seed: EnemySeed): EnemyDef {
  const boss = index === 5;
  const g = step * 8.0 + index;
  const hp = Math.round((boss ? CURVE.bossHp(g) : CURVE.hp(g)) * (seed.timed ? CURVE.timedHp : 1));
  const base = boss ? CURVE.bossAtk(g) : CURVE.atk(g);
  const atk: [number, number] = [Math.max(1, Math.round(base * 0.8)), Math.round(base * 1.25)];
  const armor = Math.min(0.35, CURVE.armor(g) + (seed.armor ?? 0) + (boss ? 0.05 : 0));
  const abilities = seed.abilities.map((a) => ({
    ...a,
    chance: Math.min(0.6, a.chance * CURVE.abilityScale(g)),
    // Poison scales so damage over time keeps pace with HP.
    value: a.kind === "poison" ? (a.value ?? 2) + Math.round(g / 5) : a.value,
  }));
  return {
    id: seed.id,
    name: seed.name,
    art: seed.id,
    flavor: seed.flavor,
    hp,
    atk,
    armor,
    abilities,
    boss,
    timer: seed.timed ? Math.round(CURVE.timer(g)) : null,
    fight: g,
  };
}

const poison = (chance: number, label: string, value = 2, turns = 3): EnemyAbility => ({ kind: "poison", chance, label, value, turns });
const freeze = (chance: number, label: string, value = 2, turns = 2): EnemyAbility => ({ kind: "freeze", chance, label, value, turns });
const weaken = (chance: number, label: string, turns = 3): EnemyAbility => ({ kind: "weaken", chance, label, turns });
const heal = (chance: number, label: string, value = 0.12): EnemyAbility => ({ kind: "heal", chance, label, value });
const heavy = (chance: number, label: string, value = 1.7): EnemyAbility => ({ kind: "heavy", chance, label, value });
const drain = (chance: number, label: string, value = 0.5): EnemyAbility => ({ kind: "lifesteal", chance, label, value });
const double = (chance: number, label: string): EnemyAbility => ({ kind: "double", chance, label });
const guard = (chance: number, label: string, value = 0.5): EnemyAbility => ({ kind: "guard", chance, label, value });
const stone = (chance: number, label: string, value = 1): EnemyAbility => ({ kind: "stone", chance, label, value });

const SEEDS: Record<StageId, { name: string; subtitle: string; enemies: EnemySeed[] }> = {
  jungle: {
    name: "Whispering Jungle",
    subtitle: "Vines, venom and very loud monkeys",
    enemies: [
      { id: "vinesnake", name: "Vinesnake", flavor: "Mistakes your hat for a bird nest.", abilities: [poison(0.3, "Venom Hiss")] },
      { id: "bogfrog", name: "Bog Frog", flavor: "Ribbits in all caps.", abilities: [drain(0.3, "Tongue Slurp")] },
      { id: "monkey", name: "Mischief Monkey", flavor: "Throws sticky sap at your letters. Fast!", timed: true, abilities: [freeze(0.3, "Sticky Sap"), double(0.2, "Banana Barrage")] },
      { id: "spider", name: "Venom Weaver", flavor: "Eight legs, zero manners.", abilities: [poison(0.35, "Toxic Fang", 3), freeze(0.2, "Web Snare")] },
      { id: "beetle", name: "Rhino Beetle", flavor: "Armored from horn to toe.", armor: 0.08, abilities: [guard(0.3, "Shell Up"), heavy(0.25, "Horn Charge")] },
      { id: "gorilla", name: "Chief Grumbleback", flavor: "Rules the canopy with a heavy fist.", abilities: [heavy(0.3, "Ground Pound", 1.8), double(0.2, "Fist Flurry"), weaken(0.2, "Chest Beat")] },
    ],
  },
  graveyard: {
    name: "Moonlit Graveyard",
    subtitle: "Nobody here rests in peace",
    enemies: [
      { id: "wisp", name: "Will-o'-Wisp", flavor: "A cold little flame with a grudge.", abilities: [freeze(0.3, "Chill Touch"), guard(0.15, "Flicker")] },
      { id: "bonerat", name: "Bone Rat", flavor: "Mostly ribs, all bite.", abilities: [poison(0.3, "Grave Bite"), double(0.2, "Gnaw Gnaw")] },
      { id: "skeleton", name: "Rattlebones", flavor: "Rattles when nervous. Always nervous.", armor: 0.06, abilities: [heavy(0.25, "Bone Club"), guard(0.25, "Bone Shield")] },
      { id: "bat", name: "Night Bat", flavor: "Drinks courage. And other things.", timed: true, abilities: [drain(0.35, "Blood Sip", 0.6), weaken(0.2, "Screech")] },
      { id: "zombie", name: "Shambler", flavor: "Slow, patient, and a little sticky.", abilities: [poison(0.3, "Rotten Grasp"), heavy(0.15, "Lurch"), heal(0.2, "Unlife")] },
      { id: "lich", name: "The Gravekeeper", flavor: "Keeper of every forgotten word.", timed: true, abilities: [freeze(0.25, "Frost Tomb", 3, 3), stone(0.2, "Grave Seal"), poison(0.25, "Plague Wind"), drain(0.2, "Soul Drain"), guard(0.15, "Bone Ward")] },
    ],
  },
  pirates: {
    name: "Saltwind Cove",
    subtitle: "Yo-ho, spell or go",
    enemies: [
      { id: "crab", name: "Snippy Crab", flavor: "Pinches first, asks never.", armor: 0.08, abilities: [double(0.3, "Pincer Snap"), stone(0.15, "Barnacle Crust"), guard(0.2, "Shell Block")] },
      { id: "parrot", name: "Squawk", flavor: "Repeats every insult it hears.", abilities: [weaken(0.3, "Mockery"), double(0.2, "Peck Peck")] },
      { id: "swabbie", name: "Swabbie", flavor: "Mops the deck with heroes.", abilities: [heavy(0.25, "Mop Swing"), freeze(0.2, "Soapy Deck")] },
      { id: "octopus", name: "Inkling", flavor: "Inks over your best letters, eight arms at a time.", timed: true, abilities: [freeze(0.35, "Ink Splash", 3), double(0.25, "Eight Slaps")] },
      { id: "shark", name: "Hammerhead Brute", flavor: "All teeth, no table manners.", armor: 0.06, abilities: [drain(0.3, "Feeding Frenzy"), heavy(0.25, "Jaw Crunch", 1.8)] },
      { id: "captain", name: "Captain Barnacle", flavor: "Terror of the seven alphabets.", timed: true, abilities: [heavy(0.25, "Cannon Blast", 1.9), double(0.2, "Cutlass Combo"), freeze(0.2, "Smoke Bomb", 3), weaken(0.2, "Plunder")] },
    ],
  },
  desert: {
    name: "Sunscorch Dunes",
    subtitle: "Hot sand, cold stares",
    enemies: [
      { id: "scorpion", name: "Dune Scorpion", flavor: "Its tail has opinions.", abilities: [poison(0.35, "Stinger"), double(0.2, "Claw Snap")] },
      { id: "cactus", name: "Prickles", flavor: "Do not hug.", armor: 0.08, abilities: [guard(0.3, "Spiky Guard", 0.6), poison(0.25, "Spine Volley")] },
      { id: "wyrm", name: "Sand Wyrm", flavor: "Swallows sentences whole.", timed: true, abilities: [heavy(0.3, "Burrow Strike", 1.8), drain(0.2, "Devour")] },
      { id: "mummy", name: "Old Wraps", flavor: "Three thousand years of bad mood.", abilities: [freeze(0.3, "Bandage Bind", 3), stone(0.2, "Sarcophagus Seal"), poison(0.2, "Curse of Ages"), heal(0.15, "Embalm")] },
      { id: "jackal", name: "Jackal Sentinel", flavor: "Guards the tomb with a golden spear.", armor: 0.06, abilities: [weaken(0.3, "Spear Feint"), guard(0.2, "Sentinel Stance"), heavy(0.2, "Golden Thrust")] },
      { id: "sphinx", name: "The Sphinx", flavor: "Answer the riddle. Spell your way out.",timed: true, abilities: [freeze(0.25, "Riddle Lock", 3, 3), stone(0.2, "Stone Riddle", 2), weaken(0.2, "Glare"), heavy(0.2, "Pounce", 1.8), guard(0.15, "Ancient Ward", 0.6), heal(0.1, "Sun Blessing", 0.1)] },
    ],
  },
  greek: {
    name: "Olympian Ruins",
    subtitle: "Old gods, older grudges",
    enemies: [
      { id: "satyr", name: "Satyr Piper", flavor: "Knows one song. Plays it forever.", abilities: [freeze(0.3, "Lullaby", 2), weaken(0.2, "Mocking Tune")] },
      { id: "harpy", name: "Harpy", flavor: "Swoops in before you finish your sentence.", timed: true, abilities: [double(0.3, "Talon Flurry"), drain(0.2, "Snatch")] },
      { id: "cyclops", name: "Cyclops", flavor: "Has one eye, and it's on you.", armor: 0.06, abilities: [heavy(0.3, "Boulder Toss", 1.8), guard(0.2, "Brace")] },
      { id: "minotaur", name: "Minotaur", flavor: "Lost in the maze for years. Very cross about it.", abilities: [heavy(0.25, "Bull Rush", 1.9), double(0.2, "Horn Hook"), weaken(0.2, "Labyrinth Roar")] },
      { id: "medusa", name: "Medusa", flavor: "Don't look. Spell with your eyes closed.", abilities: [stone(0.3, "Petrifying Gaze"), poison(0.25, "Serpent Bite")] },
      { id: "hydra", name: "The Hydra", flavor: "Cut one head and two more start spelling.",timed: true, abilities: [double(0.25, "Many Heads"), heal(0.2, "Regrow", 0.12), poison(0.25, "Venom Spray"), heavy(0.2, "Tail Crush", 1.9), freeze(0.15, "Coil", 3)] },
    ],
  },
  bacteria: {
    name: "Petri Depths",
    subtitle: "Shrunk down to a germ's-eye view",
    enemies: [
      { id: "germ", name: "Germlet", flavor: "Tiny, green and very sneezy.", abilities: [poison(0.35, "Sneeze")] },
      { id: "spore", name: "Spore Puff", flavor: "One puff and your letters get fuzzy.", abilities: [freeze(0.3, "Spore Cloud", 3), poison(0.2, "Mildew")] },
      { id: "amoeba", name: "Amoeba", flavor: "Eats words. Shape changes after every meal.", abilities: [drain(0.3, "Engulf"), heal(0.2, "Split & Mend", 0.12)] },
      { id: "bacillus", name: "Rodster", flavor: "A speedy little rod that never stops wiggling.", timed: true, abilities: [double(0.3, "Flagella Whip"), poison(0.2, "Toxin")] },
      { id: "virus", name: "Spiky Virion", flavor: "Wrapped in armor, bristling with spikes.", armor: 0.08, abilities: [stone(0.25, "Capsid Lock"), guard(0.25, "Protein Coat"), weaken(0.2, "Infect")] },
      { id: "colony", name: "Mother Colony", flavor: "Ten billion cells, one bad mood.",timed: true, abilities: [poison(0.25, "Plague Bloom"), stone(0.15, "Biofilm", 2), drain(0.2, "Absorb"), double(0.2, "Swarm"), freeze(0.15, "Slime Trap", 3), heal(0.15, "Divide", 0.1)] },
    ],
  },
  castle: {
    name: "Royal Castle",
    subtitle: "The throne waits at the top",
    enemies: [
      { id: "guard", name: "Castle Guard", flavor: "Polishes his armor twice a day.", armor: 0.08, abilities: [guard(0.3, "Shield Wall", 0.6), heavy(0.25, "Shield Bash")] },
      { id: "jester", name: "Court Jester", flavor: "His jokes are the real weapon.", timed: true, abilities: [freeze(0.3, "Juggling Trick", 3), double(0.2, "Pie Toss"), weaken(0.2, "Bad Pun")] },
      { id: "gargoyle", name: "Gargoyle", flavor: "Sat on the roof for 400 years. Cranky.", armor: 0.1, abilities: [stone(0.3, "Stone Gaze"), heavy(0.25, "Stone Dive", 1.8), guard(0.25, "Stone Skin")] },
      { id: "mage", name: "Court Mage", flavor: "Knows every spell except spelling.", abilities: [poison(0.25, "Hex"), freeze(0.25, "Frost Bolt", 3), drain(0.2, "Arcane Drain")] },
      { id: "golem", name: "Iron Golem", flavor: "Clank. Clank. CLANK.", armor: 0.12, abilities: [heavy(0.3, "Iron Fist", 1.8), stone(0.15, "Petrify"), double(0.15, "Piston Punch"), guard(0.2, "Reforge")] },
      { id: "shadowking", name: "The Shadow King", flavor: "He stole the realm's words. Take them back.", timed: true, abilities: [heavy(0.2, "Dark Cleave", 2), stone(0.15, "Obsidian Curse", 2), poison(0.2, "Night Curse"), freeze(0.2, "Shadow Bind", 3, 3), drain(0.15, "Consume"), weaken(0.15, "Dread"), guard(0.1, "Umbral Veil")] },
    ],
  },
  frost: {
    name: "Frostbite Peaks",
    subtitle: "Mind the icicles",
    enemies: [
      { id: "snowhare", name: "Snow Hare", flavor: "Cute until it smiles.", abilities: [freeze(0.3, "Snow Kick"), double(0.2, "Hop Hop")] },
      { id: "icewolf", name: "Ice Wolf", flavor: "Hunts in blizzards. Never waits its turn.", timed: true, abilities: [freeze(0.3, "Frost Fang"), double(0.25, "Pack Howl")] },
      { id: "penguin", name: "Penguin Brute", flavor: "Waddles, then wallops.", armor: 0.06, abilities: [heavy(0.3, "Belly Slide", 1.8), guard(0.2, "Huddle")] },
      { id: "snowman", name: "Grumpy Snowman", flavor: "Built by kids. Bitter about it.", abilities: [freeze(0.3, "Snowball Barrage", 3), stone(0.2, "Ice Block"), heal(0.15, "Pack More Snow")] },
      { id: "frostsprite", name: "Frost Sprite", flavor: "Draws frost ferns on your letters.", abilities: [freeze(0.35, "Rime Touch", 3), weaken(0.2, "Chill"), drain(0.15, "Steal Warmth")] },
      { id: "yetiking", name: "The Yeti King", flavor: "Rules every peak. Hates every visitor.", timed: true, abilities: [heavy(0.25, "Avalanche", 1.9), freeze(0.25, "Blizzard", 3, 3), stone(0.15, "Glacier Grip", 2), double(0.2, "Mammoth Slam"), guard(0.1, "Ice Armor"), heal(0.1, "Hibernate", 0.1)] },
    ],
  },
  candy: {
    name: "Sugarloaf Hills",
    subtitle: "Sweet on the outside",
    enemies: [
      { id: "gummybear", name: "Gummy Bear", flavor: "Squishy, sticky and very cross.", abilities: [drain(0.3, "Sticky Hug"), heal(0.15, "Bounce Back")] },
      { id: "lollyknight", name: "Lolly Knight", flavor: "Sworn to guard the sweet shop.", armor: 0.06, abilities: [guard(0.3, "Lolly Shield"), heavy(0.25, "Cane Lance")] },
      { id: "cupcake", name: "Cupcake Mimic", flavor: "Looks delicious. Bites back.", abilities: [poison(0.3, "Sour Frosting"), double(0.2, "Sprinkle Spit")] },
      { id: "gingerbread", name: "Gingerbread Brawler", flavor: "Run, run, as fast as you can.", timed: true, abilities: [double(0.3, "Cookie Combo"), weaken(0.2, "Crumb Toss")] },
      { id: "cottoncloud", name: "Cotton Cloud", flavor: "Fluffy, pink and full of sugar rain.", abilities: [freeze(0.3, "Sugar Rain", 3), stone(0.2, "Hard Candy"), heal(0.15, "Fluff Up")] },
      { id: "sugarqueen", name: "The Sugar Queen", flavor: "Her kingdom runs on sugar and fear.", timed: true, abilities: [poison(0.25, "Sugar Rush"), stone(0.2, "Caramelize", 2), freeze(0.2, "Syrup Flood", 3, 3), drain(0.15, "Sweet Tooth"), double(0.15, "Royal Treat"), heal(0.1, "Frosting Mend", 0.1)] },
    ],
  },
  volcano: {
    name: "Cinder Caldera",
    subtitle: "The floor is literally lava",
    enemies: [
      { id: "magmaslug", name: "Magma Slug", flavor: "Leaves a very hot trail.", armor: 0.06, abilities: [poison(0.35, "Scorch Trail"), guard(0.2, "Crust Over")] },
      { id: "fireimp", name: "Fire Imp", flavor: "Giggles, then sets things on fire.", timed: true, abilities: [poison(0.3, "Fireball"), double(0.25, "Pitchfork Poke")] },
      { id: "salamander", name: "Flame Salamander", flavor: "Bathes in lava for fun.", abilities: [drain(0.3, "Heat Drain"), poison(0.25, "Flame Tail")] },
      { id: "ashgolem", name: "Ash Golem", flavor: "Crumbles slowly. Hits fast.", armor: 0.1, abilities: [stone(0.3, "Ash Cover"), heavy(0.25, "Cinder Fist", 1.8), guard(0.2, "Basalt Skin")] },
      { id: "lavahound", name: "Lava Hound", flavor: "Plays fetch. With your letters.", abilities: [double(0.3, "Molten Bite"), weaken(0.2, "Smoke Howl"), heavy(0.2, "Pounce", 1.8)] },
      { id: "cinderdrake", name: "The Cinder Drake", flavor: "Wakes once a century. Today, sadly.", timed: true, abilities: [heavy(0.25, "Eruption", 2), poison(0.25, "Fire Breath"), stone(0.15, "Obsidian Scale", 2), double(0.2, "Wing Buffet"), weaken(0.15, "Smoke Screen"), guard(0.1, "Magma Shell")] },
    ],
  },
  abyss: {
    name: "Abyssal Trench",
    subtitle: "Hold your breath, then hold it longer",
    enemies: [
      { id: "angler", name: "Anglerfish", flavor: "Follow the light. Please don't.", abilities: [drain(0.3, "Lure Bite"), weaken(0.2, "Blinding Glow")] },
      { id: "jellyfish", name: "Glow Jelly", flavor: "Pretty. Shocking. Mostly shocking.", abilities: [freeze(0.3, "Sting Shock", 3), poison(0.25, "Nettle")] },
      { id: "lanterneel", name: "Lantern Eel", flavor: "Strikes before you can spell 'eel'.", timed: true, abilities: [double(0.3, "Zap Zap"), freeze(0.2, "Static", 2)] },
      { id: "puffer", name: "Spiky Puffer", flavor: "Puffs up when spelled at.", armor: 0.08, abilities: [guard(0.3, "Puff Up", 0.6), poison(0.25, "Spine Burst")] },
      { id: "urchin", name: "Urchin Knight", flavor: "A pincushion with a spear.", armor: 0.1, abilities: [stone(0.25, "Coral Crust"), heavy(0.25, "Coral Spear", 1.8), guard(0.2, "Spine Wall")] },
      { id: "leviathan", name: "The Leviathan", flavor: "Older than the oceans. Hungrier, too.", timed: true, abilities: [heavy(0.2, "Tidal Crush", 2), freeze(0.2, "Deep Pressure", 3, 3), drain(0.2, "Whirlpool"), poison(0.2, "Brine Venom"), stone(0.15, "Barnacle Bind", 2), double(0.15, "Tail Lash"), guard(0.1, "Ancient Scales")] },
    ],
  },
  clockwork: {
    name: "Tick-Tock Tower",
    subtitle: "Every second counts",
    enemies: [
      { id: "gearmouse", name: "Gear Mouse", flavor: "Wound up and ready to nibble.", abilities: [double(0.3, "Nibble Nibble"), freeze(0.2, "Jam Gears")] },
      { id: "cuckoo", name: "Cuckoo", flavor: "Strikes on the hour. Every hour is now.", timed: true, abilities: [double(0.3, "Cuckoo Call"), weaken(0.2, "Alarm")] },
      { id: "tinsoldier", name: "Tin Soldier", flavor: "Marches in perfect time.", armor: 0.08, abilities: [guard(0.3, "Stand Firm"), heavy(0.25, "Bayonet Charge", 1.8)] },
      { id: "windupbot", name: "Wind-up Bot", flavor: "Every turn of the key makes it angrier.", abilities: [heavy(0.3, "Claw Clamp", 1.8), stone(0.2, "Rust Over"), double(0.15, "Spring Punch")] },
      { id: "pendulumknight", name: "Pendulum Knight", flavor: "Swings left. Swings right. Never misses.", armor: 0.06, abilities: [heavy(0.25, "Pendulum Swing", 1.9), freeze(0.25, "Stop the Clock", 3), guard(0.2, "Brass Plate")] },
      { id: "clockmaster", name: "The Clockmaster", flavor: "Stole time itself. Your words are next.", timed: true, abilities: [freeze(0.25, "Time Stop", 3, 3), stone(0.2, "Rewind", 2), weaken(0.15, "Overtime"), double(0.2, "Double Time"), heavy(0.2, "Gear Grind", 1.9), heal(0.1, "Turn Back", 0.1), guard(0.1, "Clockwork Ward")] },
    ],
  },
  neon: {
    name: "Neon Circuit",
    subtitle: "Log in. Spell out.",
    enemies: [
      { id: "glitchbot", name: "Glitch Bot", flavor: "Error 404: manners not found.", abilities: [freeze(0.3, "Glitch", 3), double(0.2, "Bug Burst")] },
      { id: "drone", name: "Spy Drone", flavor: "Watches every letter you pick.", timed: true, abilities: [double(0.3, "Laser Burst"), weaken(0.2, "Scan")] },
      { id: "pixelghost", name: "Pixel Ghost", flavor: "Haunts old arcade machines.", abilities: [drain(0.3, "Byte"), freeze(0.25, "Lag Spike", 3)] },
      { id: "vendingmimic", name: "Vending Mimic", flavor: "Exact change only. Or else.", armor: 0.1, abilities: [guard(0.3, "Out of Order", 0.6), heavy(0.25, "Can Cannon", 1.8), stone(0.15, "Coin Jam")] },
      { id: "hackerrat", name: "Hacker Rat", flavor: "Already inside your system.", abilities: [poison(0.3, "Virus Upload"), stone(0.2, "Encrypt"), weaken(0.2, "Firewall Breach")] },
      { id: "mainframe", name: "The Mainframe", flavor: "Runs the whole city. Runs it badly.", timed: true, abilities: [stone(0.2, "Lockdown", 2), freeze(0.2, "Blue Screen", 3, 3), poison(0.2, "Malware"), drain(0.15, "Data Siphon"), double(0.2, "Overclock"), heavy(0.15, "Power Surge", 2), guard(0.1, "Firewall")] },
    ],
  },
  sky: {
    name: "Stormspire Skies",
    subtitle: "Above the clouds, under the storm",
    enemies: [
      { id: "cloudram", name: "Cloud Ram", flavor: "Charges in from the fog.", abilities: [heavy(0.3, "Ram Charge", 1.8), guard(0.2, "Fluff Wall")] },
      { id: "thunderbird", name: "Thunderbird", flavor: "Every flap is a thunderclap.", timed: true, abilities: [double(0.3, "Lightning Talons"), freeze(0.2, "Static Shock", 2)] },
      { id: "kitebandit", name: "Kite Bandit", flavor: "Robs travellers from above.", abilities: [drain(0.3, "Swoop Steal"), weaken(0.2, "Smoke Kite")] },
      { id: "stormmonk", name: "Storm Monk", flavor: "Meditates in the eye of the storm.", abilities: [freeze(0.3, "Thunder Palm", 3), heal(0.2, "Calm Mind"), guard(0.2, "Wind Stance")] },
      { id: "winddjinn", name: "Wind Djinn", flavor: "Grants no wishes. Only gusts.", abilities: [double(0.3, "Gale Slash"), stone(0.2, "Sandstorm"), weaken(0.2, "Tailwind")] },
      { id: "stormtitan", name: "The Storm Titan", flavor: "Holds up the sky. Drops it on you.", timed: true, abilities: [heavy(0.25, "Thunderclap", 2), freeze(0.2, "Static Field", 3, 3), stone(0.15, "Stone Skin", 2), double(0.2, "Chain Lightning"), drain(0.15, "Storm Siphon"), weaken(0.15, "Gale Force"), guard(0.1, "Cloud Wall")] },
    ],
  },
  gotham: {
    name: "Dark Night Gotham",
    subtitle: "Where stolen words are sold after midnight",
    enemies: [
      { id: "alleycat", name: "Alley Cat", flavor: "Nine lives, all of them on the run.", abilities: [double(0.3, "Claw Swipe"), drain(0.2, "Pickpocket")] },
      { id: "goon", name: "Getaway Goon", flavor: "In a hurry. Your vowels are in the bag.", timed: true, abilities: [double(0.25, "Crowbar Combo"), heavy(0.2, "Loot Bag Swing")] },
      { id: "gator", name: "Sewer Gator", flavor: "Flushed as a baby. Never got over it.", armor: 0.06, abilities: [heavy(0.25, "Jaw Snap", 1.8), poison(0.25, "Sewer Sludge")] },
      { id: "crook", name: "Crossword Crook", flavor: "Five letters, six down: 'TRAPS'.", abilities: [freeze(0.3, "Black Squares", 3), stone(0.2, "Locked Answer"), weaken(0.2, "Cryptic Clue")] },
      { id: "bruiser", name: "Vault Bruiser", flavor: "Took the bank's door home as a souvenir.", armor: 0.12, abilities: [guard(0.3, "Vault Door", 0.6), heavy(0.25, "Safe Drop", 1.9), stone(0.15, "Cement Shoes")] },
      { id: "nightmayor", name: "The Night Mayor", flavor: "Runs the city after dark. Nobody voted for him.", timed: true, abilities: [heavy(0.2, "Blackout", 2), stone(0.15, "Red Tape", 2), freeze(0.2, "Curfew", 3, 3), drain(0.15, "Night Tax"), poison(0.2, "Bad Dreams"), weaken(0.15, "Veto"), guard(0.1, "Bodyguards")] },
    ],
  },
};

/**
 * The journey is a tree: one main road to the last land, and side roads that branch off it and end on their own
 * (optional lands for EXP and gold). Roads never join again. Each land has a step (its place on the difficulty
 * curve) and the land whose boss opens it. To add a land: add its id to StageId, a SEEDS entry and a ROUTES entry
 * here, then art, music and a map color.
 */
export const ROUTES: Record<StageId, { step: number; from: StageId | null }> = {
  jungle: { step: 0, from: null },
  graveyard: { step: 1, from: "jungle" },
  pirates: { step: 1, from: "jungle" },
  desert: { step: 2, from: "graveyard" },
  greek: { step: 3, from: "desert" },
  bacteria: { step: 3, from: "desert" },
  castle: { step: 4, from: "greek" },
  frost: { step: 5, from: "castle" },
  candy: { step: 5, from: "castle" },
  volcano: { step: 6, from: "frost" },
  abyss: { step: 7, from: "volcano" },
  clockwork: { step: 7, from: "volcano" },
  neon: { step: 8, from: "abyss" },
  sky: { step: 8, from: "clockwork" },
  gotham: { step: 9, from: "neon" },
};

/** Beating this land's boss finishes the adventure. */
export const FINAL_LAND: StageId = "gotham";

/** The lands on the way from the first land to the last one. Every other land is on a side road. */
export const MAIN_ROAD: ReadonlySet<StageId> = (() => {
  const road = new Set<StageId>();
  for (let id: StageId | null = FINAL_LAND; id; id = ROUTES[id].from) road.add(id);
  return road;
})();

/** Every land, in journey order: by step, the main road first. */
export const STAGE_ORDER: StageId[] = (Object.keys(ROUTES) as StageId[]).sort(
  (a, b) => ROUTES[a].step - ROUTES[b].step || Number(MAIN_ROAD.has(b)) - Number(MAIN_ROAD.has(a)),
);

/** How many steps the journey has: the lands met on one way from the first land to the last. */
export const STEPS = Math.max(...STAGE_ORDER.map((id) => ROUTES[id].step)) + 1;

export const STAGES: StageDef[] = STAGE_ORDER.map((id) => ({
  id,
  name: SEEDS[id].name,
  subtitle: SEEDS[id].subtitle,
  enemies: SEEDS[id].enemies.map((seed, index) => buildEnemy(ROUTES[id].step, index, seed)),
}));

export const stageIndex = (id: StageId) => STAGE_ORDER.indexOf(id);

type Progress = Pick<RunState, "progress">;

/** Enemies beaten in a land, in road order. */
export const beatenIn = (run: Progress, stage: number) => run.progress[STAGES[stage].id] ?? 0;

export const isCleared = (run: Progress, stage: number) => beatenIn(run, stage) >= STAGES[stage].enemies.length;

/** A land is open when it's the first one, when the hero has already fought there, or when the land before it is cleared. */
export function isOpen(run: Progress, stage: number) {
  const { from } = ROUTES[STAGES[stage].id];
  return from === null || beatenIn(run, stage) > 0 || isCleared(run, stageIndex(from));
}

/** True when this enemy was beaten before, so fighting it again gives refight rewards. */
export function isBeaten(run: Progress, stage: number, node: number) {
  return node < beatenIn(run, stage);
}
