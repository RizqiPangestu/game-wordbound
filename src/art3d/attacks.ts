import type { Channel, Clip, Key } from "./motion";

/**
 * Every character's attack. How clips and joints work is explained in motion.ts.
 *
 * Clips are made for a fighter whose weapon is in the right hand (`armR`); enemies play them mirrored. All of them land
 * at HIT, when the damage shows.
 */

/** When an attack lands, in ms. The dash in wordbound.css (`wb-dash`) and LUNGE_MS in battle/fx.tsx use it too. */
const HIT = 400;
const ATTACK_MS = 860;

type Tracks = Clip["tracks"];

/* ---------- shared movements ---------- */

/** Hero stance for a strike with the right hand: step in, turn side-on, and put the hips into it. */
const STEP_IN: Clip["tracks"] = {
  root: { ry: [[200, 0.35], [HIT, 0.55, "in"], [560, 0.5]], sy: [[200, -0.07], [HIT, 0.05, "in"], [500, -0.04]] },
  legL: { rx: [[200, 0.25], [HIT, -0.6, "in"], [560, -0.55]] },
  legR: { rx: [[200, -0.2], [HIT, 0.55, "in"], [560, 0.5]] },
  tail: { ry: [[200, 0.4], [HIT, -0.5], [620, 0.3]] },
  head: { rx: [[200, -0.12], [HIT, 0.16, "in"], [560, 0.1]] },
};

/** Quick little steps for six-legged things. */
function scuttle(ms: number): Clip["tracks"] {
  const out: Clip["tracks"] = {};
  for (const side of ["L", "R"]) {
    for (const i of [0, 1, 2]) {
      const first = (i + (side === "L" ? 0 : 1)) % 2 ? 1 : -1;
      const keys: Key[] = [];
      for (let t = 60, k = 0; t < ms - 60; t += 60, k++) keys.push([t, (k % 2 ? 0.3 : -0.3) * first]);
      out[`leg${side}${i}`] = { ry: keys };
    }
  }
  return out;
}

const BASE = {
  /** A blade: back over the shoulder, then a cut down and across, with the wrist following late. */
  slash: {
    ms: ATTACK_MS,
    tracks: {
      ...STEP_IN,
      torso: { ry: [[230, -0.5], [290, -0.55], [HIT, 0.35, "in"], [520, 0.5, "out"]], rx: [[230, -0.18], [HIT, 0.25, "in"], [520, 0.3]] },
      armR: { rx: [[230, -1.05], [290, -1.15], [HIT, 1.45, "in"], [500, 1.95, "out"], [600, 1.8]], rz: [[230, 0.25], [HIT, -0.25, "in"], [520, -0.5]] },
      weapon: { rx: [[230, -0.45], [320, -0.6], [430, 0.35, "in"], [520, 0.5]] },
      armL: { rx: [[230, -0.7], [HIT, 0.6, "in"], [560, 0.5]] },
    },
  },
  /** Something heavy: slow up, a pause at the top, then it drops and the body goes with it. */
  smash: {
    ms: ATTACK_MS,
    tracks: {
      ...STEP_IN,
      torso: { ry: [[250, -0.3], [HIT, 0.25, "in"], [560, 0.25]], rx: [[250, -0.28], [310, -0.3], [HIT, 0.42, "in"], [480, 0.34], [600, 0.36]] },
      armR: { rx: [[250, -0.55], [310, -0.6], [HIT, 1.85, "in"], [450, 1.65], [600, 1.75]] },
      armL: { rx: [[250, -1.5], [HIT, -0.5, "in"], [600, -0.5]] },
    },
  },
  /** The big dictionary: lifted overhead in front, then slammed down. */
  book: {
    ms: ATTACK_MS,
    tracks: {
      ...STEP_IN,
      torso: { rx: [[250, -0.25], [HIT, 0.32, "in"], [560, 0.28]] },
      book: {
        px: [[230, -0.35], [600, -0.35]],
        py: [[230, 0.95], [310, 1.0], [HIT, 0.1, "in"], [460, 0.16], [560, 0.1]],
        pz: [[230, -0.1], [HIT, 0.75, "in"], [560, 0.7]],
        rx: [[230, -0.7], [310, -0.8], [HIT, 1.15, "in"], [560, 1.05]],
      },
    },
  },
  /** Magic: gathered in the hand, then thrown at the target. */
  cast: {
    ms: ATTACK_MS,
    tracks: {
      ...STEP_IN,
      torso: { ry: [[230, -0.5], [HIT, 0.45, "in"], [560, 0.4]], rx: [[230, -0.15], [HIT, 0.22, "in"]] },
      armR: { rx: [[230, 0.7], [HIT, -1.0, "in"], [560, -0.9]] },
      armL: { rx: [[230, -0.5], [HIT, 0.5, "in"]] },
      orb: { py: [[230, 0.2], [HIT, -0.05, "in"], [520, -0.1], [521, 0]], pz: [[230, -0.35], [HIT, 1.1, "in"], [520, 1.7], [521, 0]], s: [[230, 0.6], [HIT, 0.9], [520, -0.95], [600, -0.95]], rz: [[HIT, 3], [520, 6.28], [860, 6.28]] },
    },
  },
  /** A snake: rears back in an S, shoots out with its mouth open, bites down and shakes. */
  bite: {
    ms: ATTACK_MS,
    tracks: {
      root: { ry: [[200, 0.3], [HIT, 0.6, "in"], [600, 0.55]], sy: [[220, -0.06], [HIT, 0.03, "in"]] },
      torso: { rx: [[230, -0.6], [300, -0.66], [HIT, 0.95, "in"], [580, 0.88]], sy: [[230, -0.12], [HIT, 0.3, "in"], [560, 0.22]], rz: [[430, 0], [470, 0.12], [520, -0.12], [570, 0.08], [620, 0]] },
      head: { rx: [[230, 0.42], [300, 0.3], [380, -1.05, "in"], [440, -0.7, "in"], [580, -0.72]], rz: [[440, 0], [480, 0.28], [530, -0.28], [580, 0.16], [630, 0]] },
      jaw: { rx: [[230, 0.15], [310, 0.4], [380, 1.0, "out"], [440, 0.08, "in"], [600, 0.08]] },
      tongue: { pz: [[200, -0.4], [600, -0.4]] },
    },
  },
  /** A frog: squats, opens wide and whips its tongue out. */
  tongue: {
    ms: ATTACK_MS,
    tracks: {
      root: { ry: [[200, 0.3], [HIT, 0.6], [600, 0.5]], sy: [[230, -0.24], [HIT, 0.14, "in"], [520, -0.06], [640, 0.03]], rx: [[230, -0.12], [HIT, 0.14, "in"], [560, 0.05]], py: [[250, 0], [350, 0.22, "out"], [470, 0, "in"]] },
      mouth: { show: [[220, 0], [310, 1], [560, 1], [640, 0]] },
      tongue: { show: [[300, 0], [HIT, 1, "in"], [450, 1], [580, 0, "in"]] },
      eye: { s: [[230, -0.1], [HIT, 0.25], [600, 0]] },
    },
  },
  /** A spider: front legs up, then down with both fangs. */
  fangs: {
    ms: ATTACK_MS,
    tracks: {
      root: { ry: [[200, 0.25], [HIT, 0.45], [600, 0.4]], pz: [[230, -0.15], [HIT, 0.25, "in"], [560, 0.2]] },
      torso: { rx: [[250, -0.5], [310, -0.55], [HIT, 0.38, "in"], [560, 0.3]], py: [[250, 0.2], [HIT, 0, "in"]] },
      legL0: { rz: [[250, 1.1], [310, 1.2], [HIT, -0.1, "in"]], ry: [[250, -0.5], [HIT, -0.9, "in"], [560, -0.8]] },
      legR0: { rz: [[250, -1.1], [310, -1.2], [HIT, 0.1, "in"]], ry: [[250, 0.5], [HIT, 0.9, "in"], [560, 0.8]] },
      legL1: { rz: [[250, 0.45], [HIT, 0, "in"]] },
      legR1: { rz: [[250, -0.45], [HIT, 0, "in"]] },
      fangs: { s: [[250, 0.7], [HIT, 1.5, "in"], [560, 1.2]], rx: [[250, -0.5], [HIT, 0.35, "in"], [560, 0.3]] },
    },
  },
  /** A beetle: head down, charge, and a toss of the horn. */
  horn: {
    ms: ATTACK_MS,
    tracks: {
      root: { ry: [[200, 0.35], [HIT, 0.75], [600, 0.65]], pz: [[230, -0.25], [HIT, 0.25, "in"]], rx: [[230, 0.1], [350, 0.14], [HIT, -0.1, "in"], [480, -0.32, "out"], [620, 0]] },
      head: { rx: [[230, 0.5], [350, 0.6], [440, -0.75, "in"], [520, -0.85]] },
      shellL: { rz: [[230, 0.1], [HIT, -0.35], [600, -0.25]] },
      shellR: { rz: [[230, -0.1], [HIT, 0.35], [600, 0.25]] },
      ...scuttle(ATTACK_MS),
    },
  },
  /** A gorilla: both fists up over the head, then down together. */
  pound: {
    ms: ATTACK_MS,
    tracks: {
      root: { ry: [[200, 0.25], [HIT, 0.5], [600, 0.45]], sy: [[250, 0.07], [HIT, -0.1, "in"], [480, 0.02], [600, -0.02]] },
      torso: { rx: [[250, -0.25], [310, -0.28], [HIT, 0.42, "in"], [560, 0.36]] },
      armL: { rx: [[250, -2.7], [310, -2.8], [HIT, -0.95, "in"], [560, -0.95]], rz: [[250, -0.25], [HIT, -0.35], [560, -0.35]] },
      armR: { rx: [[250, -2.7], [310, -2.8], [HIT, -0.95, "in"], [560, -0.95]], rz: [[250, 0.25], [HIT, 0.35], [560, 0.35]] },
      head: { rx: [[250, -0.3], [HIT, 0.2, "in"], [560, 0.1]] },
    },
  },
  /** A little dragon: a deep breath in, then fire. */
  breath: {
    ms: ATTACK_MS,
    tracks: {
      root: { ry: [[200, 0.3], [HIT, 0.55], [620, 0.5]], sy: [[240, 0.08], [HIT, -0.05, "in"]], pz: [[240, -0.2], [HIT, 0.1, "in"]] },
      torso: { rx: [[240, -0.25], [HIT, 0.2, "in"], [620, 0.15]] },
      head: { rx: [[240, -0.5], [320, -0.55], [HIT, 0.15, "in"], [620, 0.1]] },
      flame: { show: [[320, 0], [430, 1, "out"], [500, 0.8], [560, 1], [700, 0]] },
    },
  },
  /** For anyone else: crouch, leap, land. */
  pounce: {
    ms: ATTACK_MS,
    tracks: {
      root: { ry: [[200, 0.2], [HIT, 0.45], [600, 0.4]], sy: [[220, -0.2], [330, 0.14, "in"], [440, -0.14], [560, 0.04]], py: [[220, 0], [330, 0.4, "out"], [430, 0, "in"]], rx: [[220, -0.12], [HIT, 0.3, "in"], [560, 0.1]] },
      head: { rx: [[220, 0.2], [HIT, -0.15, "in"]] },
    },
  },
} satisfies Record<string, Clip>;

/** For anyone without an attack of their own. */
export const POUNCE: Clip = BASE.pounce;

/** An attack that is its own set of tracks. */
const clip = (tracks: Tracks): Clip => ({ ms: ATTACK_MS, tracks });

/** A shared movement with some channels changed or added. */
function vary(base: Clip, tracks: Tracks): Clip {
  const out: Tracks = { ...base.tracks };
  for (const [joint, channels] of Object.entries(tracks)) out[joint] = { ...out[joint], ...channels };
  return { ...base, tracks: out };
}

/** Turns the body towards the opponent for the strike. */
const turn = (v = 0.5): Key[] => [[200, v * 0.5], [HIT, v, "in"], [600, v * 0.9]];
/** Whole turns, which end where they began. */
const whirl = (n: number, from: number, to: number): Key[] => [[from, 0], [to, n * Math.PI * 2], [ATTACK_MS, n * Math.PI * 2]];
/** Back and forth between `v` and -`v`, a step every `every` ms. */
function shake(from: number, to: number, v: number, every = 45): Key[] {
  const keys: Key[] = [[from, 0]];
  for (let t = from + every, k = 0; t < to; t += every, k++) keys.push([t, k % 2 ? -v : v]);
  return [...keys, [to, 0]];
}
/** A jaw that opens wide before each time and snaps shut on it. */
const snap = (open: number, ...times: number[]): Key[] => times.flatMap((t): Key[] => [[t - 70, open, "out"], [t, 0.03, "in"]]);
/** A hidden thing (`Shot` in models/parts.tsx) thrown at the opponent. */
const thrown = (from = 300, far = 1.2): Partial<Record<Channel, Key[]>> => ({ show: [[from, 0], [from + 40, 1], [470, 1], [520, 0]], pz: [[from, 0], [HIT + 10, far * 0.65, "in"], [520, far * 0.85]] });

const { slash, smash, cast, bite, horn, pound } = BASE;

/** A spear or lance: pointed at the target, pulled back, driven forwards. */
const thrust = clip({
  ...STEP_IN,
  torso: { ry: [[240, -0.55], [HIT, 0.35, "in"], [560, 0.3]], rx: [[240, -0.08], [HIT, 0.22, "in"], [560, 0.18]] },
  armR: { pz: [[240, -0.4], [310, -0.44], [HIT, 0.45, "in"], [560, 0.4]], py: [[240, -0.1], [560, -0.1]] },
  weapon: { rx: [[200, 1.35], [600, 1.4]] },
  armL: { rx: [[240, -0.8], [HIT, 0.4, "in"]] },
});

/* ---------- everyone's own ---------- */

export const ATTACKS: Record<string, Clip> = {
  // Heroes and pets
  "hero/pip": slash,
  "hero/bruna": vary(smash, { head: { ry: [[HIT, -0.4, "in"], [560, -0.35]] } }),
  /** Both hands go up with the book and down after it. */
  "hero/bodo": vary(BASE.book, { armL: { rx: [[230, -1.7], [310, -1.8], [HIT, -0.3, "in"], [560, -0.35]] }, armR: { rx: [[230, -2.1], [310, -2.2], [HIT, -0.9, "in"], [560, -0.9]] } }),
  /** Keeps her face, and the ear beside it, towards us. */
  "hero/luma": vary(cast, { torso: { ry: [[230, -0.5], [HIT, 0.1, "in"], [560, 0.1]] }, head: { ry: [[HIT, -0.45, "in"], [560, -0.4]] } }),
  /** Swings the staff low and across, like a scythe. */
  "hero/orin": vary(smash, {
    torso: { ry: [[250, -0.8], [310, -0.85], [HIT, 0.25, "in"], [520, 0.4, "out"]], rx: [[250, -0.1], [HIT, 0.22, "in"], [560, 0.2]] },
    head: { ry: [[HIT, -0.5, "in"], [560, -0.5]] },
    armR: { rx: [[250, -0.5], [HIT, 1.35, "in"], [560, 1.3]], rz: [[250, 0.35], [HIT, -0.35, "in"], [520, -0.6]] },
    wingL: { rz: [[250, 0.5], [HIT, -0.2, "in"]] },
  }),
  "pet/sparky": BASE.breath,
  /** Digs in the satchel, bottom up, and pops out with something. */
  "pet/pocket": clip({
    root: { ry: [[200, 0.3], [600, 0.3]], py: [[300, 0], [390, 0.28, "out"], [500, 0, "in"]], sy: [[260, -0.12], [390, 0.12, "out"], [510, -0.08], [600, 0]] },
    torso: { rx: [[120, 0.5], [300, 0.55], [HIT, -0.2, "in"], [560, -0.1]] }, head: { rx: [[120, 0.3], [300, 0.35], [HIT, -0.35, "in"], [600, -0.2]], rz: shake(120, 310, 0.18, 45) },
    tail: { rz: shake(80, 700, 0.35, 70) }, earL: { rz: shake(120, 320, 0.25, 50) }, earR: { rz: shake(120, 320, -0.25, 50) },
  }),
  /** Tucks into the shell, spins once, and the flower opens. */
  "pet/bloom": clip({
    root: { ry: whirl(1, 180, 520), py: [[180, 0], [340, 0.12, "out"], [500, 0, "in"]], sy: [[180, -0.12], [HIT, 0.06], [560, 0]] },
    head: { pz: [[170, -0.45], [430, -0.45], [540, 0.06], [640, 0]], s: [[170, -0.3], [430, -0.3], [540, 0]] }, legL: { s: [[170, -0.6], [430, -0.6], [540, 0]] }, legR: { s: [[170, -0.6], [430, -0.6], [540, 0]] },
    tail: { s: [[180, -0.3], [HIT, 0.9, "out"], [600, 0.6]], ry: whirl(1, 300, 700) },
  }),

  // Whispering Jungle
  "enemy/vinesnake": bite,
  "enemy/bogfrog": BASE.tongue,
  /** Banana barrage: hops up and bonks twice on the way down. */
  "enemy/monkey": clip({
    root: { ry: turn(0.5), py: [[180, 0], [310, 0.45, "out"], [420, 0.12, "in"], [500, 0.2, "out"], [590, 0, "in"]], rz: [[180, 0.12], [310, -0.15], [HIT, 0.1]], sy: [[180, -0.2], [300, 0.1], [600, -0.1], [680, 0.03]] },
    torso: { rx: [[230, -0.25], [HIT, 0.3, "in"], [480, 0.05], [570, 0.3, "in"]] },
    armR: { rx: [[230, -1.0], [310, -1.1], [HIT, 1.3, "in"], [480, -0.3], [570, 1.4, "in"], [640, 1.3]] }, weapon: { rx: [[230, -0.5], [420, 0.5, "in"], [480, -0.3], [580, 0.5, "in"]] },
    armL: { rx: [[230, -2.2], [HIT, -1.4], [600, -0.4]] }, legL: { rx: [[310, -0.9], [HIT, -0.5], [590, 0]] }, legR: { rx: [[310, 0.6], [HIT, -0.3], [590, 0]] }, tail: { ry: shake(100, 700, 0.5, 90) }, head: { rz: shake(560, 760, 0.12, 50) },
  }),
  "enemy/spider": BASE.fangs,
  "enemy/beetle": horn,
  "enemy/gorilla": pound,

  // Graveyard
  /** Shrinks to an ember, then flares up and spits cold fire. */
  "enemy/wisp": clip({
    root: { ry: turn(0.4), s: [[250, -0.3], [HIT, 0.06, "in"], [560, 0.02]], sy: [[250, -0.15], [HIT, 0.1, "in"]] },
    torso: { rx: [[250, -0.25], [HIT, 0.4, "in"], [560, 0.3]] },
    jaw: { s: [[250, -0.4], [HIT, 1.2, "in"], [560, 0.8]] },
    armL: { rz: [[250, -0.5], [HIT, 0.7, "in"]] }, armR: { rz: [[250, 0.5], [HIT, -0.7, "in"]] },
    shot: thrown(310, 1.0),
  }),
  /** Gnaw gnaw: three quick bites. */
  "enemy/bonerat": clip({
    root: { ry: turn(0.6), pz: [[220, -0.2], [HIT, 0.25, "in"], [600, 0.25]], sy: [[220, -0.12], [HIT, 0.06, "in"]] },
    head: { rx: [[220, -0.3], [330, -0.45], [HIT, 0.25, "in"], [460, -0.15], [510, 0.2], [560, -0.15], [610, 0.2]] },
    jaw: { rx: snap(0.9, HIT, 510, 610) },
    tail: { ry: shake(150, 700, 0.6, 90) },
    legL: { rx: shake(100, 420, 0.7) }, legR: { rx: shake(100, 420, -0.7) },
  }),
  /** The club goes round once behind the skull, then comes down. The jaw can't stop rattling. */
  "enemy/skeleton": vary(smash, {
    armR: { rx: [[120, 0.4], [280, -1.3], [HIT, 1.5, "in"], [470, 1.25], [600, 1.35]], rz: [[120, -0.5], [280, 0.5], [HIT, -0.1, "in"]] },
    weapon: { rx: [[280, -0.9], [430, 0.5, "in"], [560, 0.3]] },
    jaw: { rx: shake(60, 780, 0.2, 40) },
    head: { rx: [[200, -0.2], [HIT, 0.3, "in"], [560, 0.1]], rz: shake(420, 640, 0.14, 40) },
  }),
  /** Folds up, swoops down, two fangs first. */
  "enemy/bat": clip({
    root: { ry: turn(0.5), py: [[230, 0.35, "out"], [HIT, -0.2, "in"], [600, 0.1]], pz: [[230, -0.25], [HIT, 0.4, "in"], [560, 0.35]], rx: [[230, -0.45], [HIT, 0.55, "in"], [560, 0.2]] },
    wingL: { rz: [[230, 0.9], [330, 1.0], [HIT, -0.7, "in"], [520, 0.5], [640, -0.4]] },
    wingR: { rz: [[230, -0.9], [330, -1.0], [HIT, 0.7, "in"], [520, -0.5], [640, 0.4]] },
    jaw: { rx: snap(1.1, HIT + 30) }, fangs: { s: [[230, 0.4], [HIT, 1.2, "in"], [560, 0.8]] },
  }),
  /** Lurches over with both arms and takes a bite out of you. */
  "enemy/zombie": clip({
    root: { ry: turn(0.5), rz: [[120, 0.14], [260, -0.16], [HIT, 0]], rx: [[260, -0.12], [HIT, 0.28, "in"], [600, 0.22]] },
    armL: { rx: [[250, -0.9], [HIT, 0.45, "in"], [600, 0.35]], ry: [[250, 0.3], [HIT, -0.25, "in"], [600, -0.25]] },
    armR: { rx: [[250, -0.75], [HIT, 0.35, "in"], [600, 0.3]], ry: [[250, -0.3], [HIT, 0.25, "in"], [600, 0.25]] },
    head: { rx: [[250, -0.3], [350, -0.4], [470, 0.35, "in"], [600, 0.3]], rz: [[250, 0.35], [470, -0.1], [600, 0.2]] },
    jaw: { rx: snap(0.9, 470, 610) },
    legL: { rx: [[150, -0.6], [300, 0.3], [HIT, -0.5]] }, legR: { rx: [[150, 0.3], [300, -0.6], [HIT, 0.4]] },
  }),
  /** Raises the skull staff, points, and sends a soul. */
  "enemy/lich": clip({
    root: { ry: turn(0.45), py: [[260, 0.18], [HIT, 0.05, "in"], [600, 0.05]] },
    torso: { rx: [[260, -0.22], [HIT, 0.25, "in"], [560, 0.2]], ry: [[260, -0.35], [HIT, 0.3, "in"], [560, 0.25]] },
    armR: { rx: [[260, -0.9], [HIT, 0.75, "in"], [560, 0.65]] }, weapon: { rx: [[260, -0.2], [HIT, 0.35, "in"], [560, 0.3]] },
    armL: { rx: [[260, 0.6], [HIT, -0.6, "in"], [560, -0.5]] },
    orb: { s: [[260, 0.9], [HIT, -0.95, "in"], [640, -0.95]] }, jaw: { rx: [[260, 0.6], [560, 0.5]] },
    tail: { rx: [[HIT, 0.35], [600, -0.2]] }, shot: thrown(330, 1.3),
  }),

  // Pirate coast
  /** Snip, snap: one claw, then the other. */
  "enemy/crab": clip({
    root: { ry: turn(0.45), px: shake(60, 300, 0.07, 60), sy: [[230, -0.1], [HIT, 0.05, "in"]] },
    armR: { rx: [[230, -0.9], [320, -1.0], [HIT, 0.5, "in"], [500, 0.1]], pz: [[230, -0.15], [HIT, 0.4, "in"], [520, 0]] },
    armL: { rx: [[330, -0.9], [430, -1.0], [530, 0.5, "in"], [660, 0.2]], pz: [[430, -0.1], [530, 0.4, "in"]] },
    clawR: { ry: [[230, 0.9], [340, 1.0], [HIT + 10, -0.15, "in"], [500, 0.4]] }, clawL: { ry: [[340, -0.9], [470, -1.0], [540, 0.15, "in"], [640, -0.3]] },
    ...scuttle(ATTACK_MS),
  }),
  /** Peck, peck, peck. */
  "enemy/parrot": clip({
    root: { ry: turn(0.6), rx: [[220, -0.2], [HIT, 0.25, "in"], [620, 0.2]], py: [[220, 0.1], [HIT, 0, "in"]] },
    head: { rx: [[230, -0.6], [330, -0.7], [HIT, 0.7, "in"], [450, 0], [500, 0.7, "in"], [550, 0], [600, 0.7, "in"]], pz: [[230, -0.1], [HIT, 0.2, "in"], [450, 0], [500, 0.2, "in"], [550, 0], [600, 0.2, "in"]] },
    jaw: { rx: [[230, 0.7], [HIT, 0, "in"], [450, 0.5], [500, 0], [550, 0.5], [600, 0]] },
    wingL: { rz: [[230, 1.3], [HIT, 0.4], [500, 1.1], [600, 0.4]] }, wingR: { rz: [[230, -1.3], [HIT, -0.4], [500, -1.1], [600, -0.4]] },
  }),
  /** Dunks the mop, then sweeps it wide at shin height. */
  "enemy/swabbie": vary(slash, {
    torso: { ry: [[230, -0.9], [300, -1.0], [HIT, 0.4, "in"], [540, 0.95, "out"]], rx: [[230, 0.1], [HIT, 0.25, "in"], [560, 0.2]] },
    armR: { rx: [[230, 0.4], [HIT, 0.6, "in"], [560, 0.5]], rz: [[230, 0.2], [HIT, -0.2, "in"]] },
    weapon: { rx: [[230, 0.9], [300, 1.1], [HIT, 1.35], [600, 1.2]], rz: [[230, 0.7], [HIT, -0.2, "in"], [540, -0.7, "out"]] },
  }),
  /** Eight slaps and a faceful of ink. */
  "enemy/octopus": clip({
    root: { ry: turn(0.4), sy: [[230, -0.22], [HIT, 0.2, "in"], [520, -0.05]], py: [[230, 0], [360, 0.15, "out"], [470, 0, "in"]] },
    torso: { rx: [[230, -0.35], [HIT, 0.3, "in"], [560, 0.2]] },
    ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6, 7].map((i) => [`wave${i}`, { rx: [[220 + i * 8, 0.5], [380 + i * 12, -1.0, "in"], [480 + i * 14, 0.3], [580 + i * 14, -0.7]] as Key[] }])),
    jaw: { s: [[250, 0.3], [HIT, 1.4], [600, 0]] }, shot: thrown(310, 1.2),
  }),
  /** Dives in with its mouth open. */
  "enemy/shark": clip({
    ...STEP_IN,
    root: { ry: turn(0.6), rx: [[250, -0.2], [HIT, 0.5, "in"], [560, 0.35]], pz: [[250, -0.2], [HIT, 0.2, "in"], [560, 0.2]] },
    head: { rx: [[250, -0.5], [350, -0.6], [430, 0.1, "in"], [600, 0]], rz: [[440, 0], [480, 0.3], [530, -0.3], [580, 0.2], [630, 0]] },
    jaw: { rx: [[250, 0.6], [350, 1.15, "out"], [430, 0, "in"]] },
    armL: { rx: [[250, 0.9], [HIT, -0.6, "in"]] }, armR: { rx: [[250, 0.9], [HIT, -0.6, "in"]] },
  }),
  /** Cutlass combo: down, and straight back up. */
  "enemy/captain": vary(slash, {
    armR: { rx: [[210, -1.0], [280, -1.1], [HIT, 1.4, "in"], [450, 1.5], [560, -0.2, "in"], [640, -0.4]], rz: [[210, 0.4], [HIT, -0.5, "in"], [450, -0.6], [560, 0.6, "in"]] },
    torso: { ry: [[210, -0.5], [HIT, 0.4, "in"], [450, 0.45], [570, -0.35, "in"]], rx: [[210, -0.15], [HIT, 0.25, "in"], [570, 0.05]] },
    jaw: { rx: [[210, 0.25], [600, 0.25]] },
  }),

  // Desert
  /** Holds you off with its claws while the tail comes over the top. */
  "enemy/scorpion": clip({
    root: { ry: turn(0.5), sy: [[250, -0.1], [HIT, 0.05, "in"]] },
    tail: { rx: [[250, -0.35], [330, -0.4], [HIT, 0.85, "in"], [470, 0.75], [600, 0.7]] },
    sting: { rx: [[250, 0.5], [HIT, -0.9, "in"], [600, -0.8]], s: [[250, 0.2], [HIT, 0.5]] },
    armL: { ry: [[250, 0.5], [HIT, -0.3, "in"], [600, -0.2]] }, armR: { ry: [[250, -0.5], [HIT, 0.3, "in"], [600, 0.2]] },
    clawL: { ry: shake(180, 420, 0.6, 60) }, clawR: { ry: shake(180, 420, 0.6, 60) },
    ...scuttle(ATTACK_MS),
  }),
  /** Winds up like a spring, unwinds, and needles fly. */
  "enemy/cactus": clip({
    root: { sy: [[240, -0.18], [HIT, 0.14, "in"], [500, -0.04]] },
    torso: { ry: [[240, -0.9], [300, -1.0], [HIT, 0.5, "in"], [520, 0.8, "out"], [660, -0.1]], rx: [[240, -0.1], [HIT, 0.3, "in"], [560, 0.15]] },
    armL: { rx: [[240, 0.5], [HIT, -1.1, "in"], [560, -0.9]] }, armR: { rx: [[240, 0.5], [HIT, -1.3, "in"], [560, -1.0]] },
    spikes: { s: [[240, -0.12], [HIT, 0.3, "in"], [560, 0.1]] }, head: { rz: shake(300, 700, 0.3, 80) }, shot: thrown(320, 1.3),
  }),
  /** Sinks into the sand, then falls on you with all its teeth. */
  "enemy/wyrm": clip({
    root: { ry: turn(0.45) },
    torso: { py: [[230, -0.55], [290, -0.6], [360, 0.15, "out"], [HIT, 0]], rx: [[290, -0.35], [HIT, 0.95, "in"], [580, 0.85]], sy: [[230, -0.15], [HIT, 0.25, "in"], [560, 0.15]] },
    head: { rx: [[290, -0.4], [380, -0.95], [450, -0.35, "in"], [600, -0.5]] },
    jaw: { rx: [[290, 0.3], [380, 1.2, "out"], [450, 0, "in"], [520, 0.5], [570, 0, "in"]] },
  }),
  /** Flicks a bandage out like a whip. */
  "enemy/mummy": clip({
    ...STEP_IN,
    torso: { ry: [[240, -0.7], [HIT, 0.4, "in"], [560, 0.35]], rx: [[240, -0.15], [HIT, 0.15, "in"]] },
    armR: { rx: [[240, -1.2], [310, -1.3], [HIT, 0.25, "in"], [560, 0.15]] }, armL: { rx: [[240, 0.6], [HIT, -0.2, "in"]] },
    head: { rz: [[240, 0.2], [HIT, -0.2]] },
    shot: { show: [[330, 0], [HIT + 10, 1, "in"], [500, 1], [620, 0, "in"]], pz: [[330, -0.1], [HIT, 0.1]] },
  }),
  /** A feint, then the golden thrust. */
  "enemy/jackal": vary(thrust, {
    armR: { pz: [[140, 0.2], [270, -0.45], [320, -0.48], [HIT, 0.5, "in"], [560, 0.45]], py: [[140, -0.1], [600, -0.1]] },
    weapon: { rx: [[120, 1.4], [620, 1.4]] },
    root: { ry: turn(0.65), py: [[270, 0], [340, 0.12, "out"], [HIT, 0, "in"]] }, earL: { rx: [[270, -0.4], [600, -0.3]] }, earR: { rx: [[270, -0.4], [600, -0.3]] }, jaw: { rx: snap(0.5, 460) },
  }),
  /** Lifts a stone paw, and the eyes light up. */
  "enemy/sphinx": clip({
    root: { ry: turn(0.4), rx: [[260, -0.12], [HIT, 0.05, "in"]] },
    armR: { rx: [[260, -1.1], [330, -1.2], [HIT, 0.05, "in"], [470, -0.12], [540, 0]], pz: [[260, 0.1], [HIT, 0.3, "in"], [560, 0.25]] },
    torso: { rx: [[260, -0.2], [HIT, 0.15, "in"], [560, 0.1]] }, head: { rx: [[260, -0.25], [HIT, 0.15, "in"], [600, 0.1]] },
    eye: { s: [[300, 0.1], [HIT, 0.7], [560, 0.5]] }, tail: { rx: [[260, 0.5], [HIT, -0.5]] }, jaw: { py: [[300, -0.06], [600, -0.05]] },
    shot: { show: [[350, 0], [HIT, 1, "in"], [520, 1], [600, 0]] },
  }),

  // Greek ruins
  /** Puffs up his cheeks and blows a tune that hurts. */
  "enemy/satyr": clip({
    root: { ry: turn(0.4), rz: [[150, 0.1], [300, -0.1], [450, 0.1], [600, -0.08]], py: [[150, 0.06], [220, 0], [300, 0.06], [HIT, 0], [480, 0.08], [560, 0]] },
    torso: { rx: [[250, -0.3], [HIT, 0.25, "in"], [600, 0.2]] }, head: { rx: [[250, -0.25], [HIT, 0.1, "in"]], s: [[250, 0.12], [HIT, 0, "in"]] },
    armL: { rx: [[250, -0.15], [600, -0.1]] }, armR: { rx: [[250, -0.15], [600, -0.1]] }, legL: { rx: shake(100, 650, 0.35, 90) },
    earL: { rz: shake(200, 600, 0.25, 70) }, shot: { ...thrown(320, 1.3), rz: [[320, 0], [540, 0.6]] },
  }),
  /** Up, over, and down feet first. */
  "enemy/harpy": clip({
    root: { ry: turn(0.55), py: [[230, 0.35, "out"], [320, 0.4], [HIT, 0.1, "in"], [560, 0.12]], rx: [[230, 0.15], [HIT, -0.6, "in"], [560, -0.4]] },
    legL: { rx: [[230, 0.5], [HIT, -1.4, "in"], [470, -0.9], [540, -1.4, "in"], [640, -0.5]] }, legR: { rx: [[230, 0.5], [HIT, -1.0, "in"], [470, -1.4, "in"], [540, -0.9], [640, -0.5]] },
    wingL: { rz: [[120, -0.6], [230, 0.8], [330, -0.5], [HIT, 0.9], [560, 0.2]] }, wingR: { rz: [[120, 0.6], [230, -0.8], [330, 0.5], [HIT, -0.9], [560, -0.2]] },
    head: { rx: [[HIT, 0.4], [560, 0.3]] },
  }),
  /** A slow, one-handed, two-footed wallop. */
  "enemy/cyclops": vary(smash, {
    root: { ry: turn(0.55), sy: [[250, 0.06], [HIT, -0.12, "in"], [480, 0.03]], py: [[250, 0], [330, 0.16, "out"], [HIT, 0, "in"]] },
    armR: { rx: [[250, -1.3], [320, -1.4], [HIT, 1.15, "in"], [450, 0.9], [600, 1.0]] }, eye: { s: [[250, -0.1], [HIT, 0.3], [600, 0.1]] },
    jaw: { rx: [[250, 0.5], [600, 0.3]] },
  }),
  /** Paws the ground, head down, then hooks upwards. */
  "enemy/minotaur": clip({
    root: { ry: turn(0.6), rx: [[230, 0.15], [350, 0.25], [HIT, 0.1, "in"], [500, -0.15, "out"]], pz: [[230, -0.3], [HIT, 0.3, "in"], [560, 0.25]] },
    torso: { rx: [[230, 0.35], [350, 0.45], [450, -0.2, "in"], [560, -0.15]] }, head: { rx: [[230, 0.45], [350, 0.5], [440, -0.65, "in"], [560, -0.55]], rz: [[350, 0.25], [440, -0.25, "in"], [560, -0.2]] },
    legL: { rx: [[80, 0.7], [140, -0.2], [200, 0.7], [260, -0.2], [HIT, -0.6], [560, -0.4]] }, legR: { rx: [[260, 0.1], [HIT, 0.7], [560, 0.4]] },
    armL: { rx: [[230, 0.7], [560, 0.6]] }, armR: { rx: [[230, 0.6], [560, 0.5]] },
  }),
  /** All the snakes strike while the eyes flash. */
  "enemy/medusa": clip({
    root: { ry: turn(0.4), py: [[250, 0.12], [HIT, 0, "in"]] },
    torso: { rx: [[250, -0.3], [HIT, 0.35, "in"], [600, 0.3]], rz: [[150, 0.1], [300, -0.1], [HIT, 0]] },
    ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`wave${i}`, { rx: [[240, -0.6], [330, -0.7], [HIT + i * 15, 0.9, "in"], [500 + i * 15, 0.2], [570 + i * 12, 0.8, "in"]] as Key[], s: [[240, -0.1], [HIT, 0.35], [600, 0.2]] as Key[] }])),
    armL: { rx: [[250, 0.4], [HIT, -0.9, "in"], [600, -0.7]] }, armR: { rx: [[250, 0.4], [HIT, -0.9, "in"], [600, -0.7]] },
    eye: { s: [[300, 0], [HIT, 0.8, "in"], [600, 0.4]] }, shot: thrown(340, 1.1),
  }),
  /** Left, middle, right: every head wants a turn. */
  "enemy/hydra": clip({
    root: { ry: turn(0.4), sy: [[230, -0.06], [HIT, 0.04]] },
    neckL: { rx: [[200, -0.4], [290, -0.5], [360, 0.8, "in"], [480, 0.1]] }, jaw0: { rx: snap(1.0, 380) },
    neckM: { rx: [[250, -0.4], [360, -0.5], [440, 0.85, "in"], [560, 0.1]] }, jaw1: { rx: snap(1.0, 455) },
    neckR: { rx: [[320, -0.4], [440, -0.5], [530, 0.8, "in"], [660, 0.1]] }, jaw2: { rx: snap(1.0, 545) },
    tail: { ry: [[200, 0.5], [HIT, -0.6], [600, 0.5]] },
  }),

  // Petri dish
  /** Ah… ah… CHOO. */
  "enemy/germ": clip({
    root: { ry: turn(0.35), rx: [[130, -0.15], [180, -0.08], [320, -0.45], [HIT, 0.5, "in"], [560, 0.15]], s: [[130, 0.06], [180, 0.03], [320, 0.16], [HIT, -0.08, "in"]] },
    eye: { sy: [[130, -0.4], [320, -0.88], [500, -0.88], [600, 0]] }, jaw: { s: [[320, 0.8], [HIT, 1.6, "in"], [560, 0.2]] }, shot: thrown(360, 0.8),
  }),
  /** Squashes its cap; a cloud comes out. */
  "enemy/spore": clip({
    root: { ry: turn(0.3), py: [[250, 0], [340, 0.22, "out"], [HIT + 10, 0, "in"]] },
    head: { sy: [[240, 0.15], [330, 0.2], [HIT + 10, -0.38, "in"], [500, 0.12], [580, -0.06]], rx: [[240, -0.2], [HIT, 0.35, "in"], [560, 0.15]] },
    spin: { rz: [], ry: whirl(1, 200, 700), s: [[HIT, 0.5], [600, 0.2]] }, shot: { ...thrown(390, 1.1), rz: [[390, 0], [600, 1]] },
  }),
  /** Reaches out a pseudopod and gulps. */
  "enemy/amoeba": clip({
    root: { ry: turn(0.35), sy: [[240, 0.25], [HIT, -0.25, "in"], [520, 0.1], [640, -0.05]] },
    torso: { rx: [[240, -0.2], [HIT, 0.25, "in"], [560, 0.1]] },
    ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`wave${i}`, { s: [[200 + i * 15, 0.25], [HIT, -0.2], [540, 0.3], [660, 0]] as Key[] }])),
    shot: { show: [[300, 0], [HIT + 10, 1, "in"], [500, 0.9], [620, 0]] }, eye: { s: [[HIT, 0.25], [560, 0]] },
  }),
  /** Revs its flagella and drills. */
  "enemy/bacillus": clip({
    root: { ry: turn(0.6), pz: [[250, -0.4], [320, -0.45], [HIT, 0.45, "in"], [600, 0.35]] },
    wave0: { rx: shake(80, 640, 0.6, 40) }, wave1: { rx: shake(80, 640, -0.6, 40) }, torso: { rz: whirl(2, 260, 620), sy: [[250, 0.12], [HIT, -0.1, "in"]] }, jaw: { s: [[250, 0.2], [HIT, 0.5]] },
  }),
  /** Spins itself into a buzz saw. */
  "enemy/virus": clip({
    root: { ry: turn(0.4), pz: [[240, -0.3], [HIT, 0.4, "in"], [560, 0.3]], py: [[240, 0.2], [HIT, -0.1, "in"]] },
    spikes: { rz: whirl(2, 120, 700), s: [[240, -0.18], [HIT, 0.25, "in"], [580, 0.1]] }, torso: { rx: [[240, -0.25], [HIT, 0.35, "in"], [560, 0.2]] },
  }),
  /** The queen points and her germs jump out, one after another. */
  "enemy/colony": clip({
    root: { ry: turn(0.35), sy: [[230, -0.12], [HIT, 0.1, "in"], [520, -0.05]] },
    ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`germ${i}`, { pz: [[220 + i * 30, -0.15], [350 + i * 45, 0.75, "out"], [470 + i * 45, 0, "in"]] as Key[], py: [[260 + i * 30, 0], [340 + i * 45, 0.25, "out"], [470 + i * 45, 0, "in"]] as Key[] }])),
    head: { rx: [[230, -0.35], [HIT, 0.4, "in"], [560, 0.2]], py: [[230, 0.1], [HIT, 0]] }, jaw: { s: [[230, 0.3], [HIT, 1.2], [600, 0.3]] },
  }),

  // Castle
  /** Shield bash first, spear right behind it. */
  "enemy/guard": vary(thrust, {
    shield: { pz: [[170, -0.2], [290, 0.55, "in"], [380, 0.1], [600, 0]], ry: [[170, 0.3], [290, -0.3, "in"], [HIT, 0.5]] },
    torso: { ry: [[170, 0.4], [290, -0.5, "in"], [320, -0.55], [HIT, 0.4, "in"], [560, 0.35]] },
    armR: { pz: [[290, -0.4], [320, -0.42], [HIT, 0.45, "in"], [560, 0.4]], py: [[240, -0.1], [560, -0.1]] },
  }),
  /** Juggles faster, faster… pie. */
  "enemy/jester": clip({
    root: { ry: turn(0.45), py: [[120, 0.08], [180, 0], [250, 0.1], [310, 0], [420, 0.12], [500, 0]], rz: [[120, 0.08], [250, -0.08], [HIT, 0.06]] },
    juggle: { rz: whirl(1, 60, 420), s: [[240, 0.15], [HIT, -0.3], [600, -0.1]] },
    armR: { rx: [[240, 1.1], [310, 1.2], [HIT, -0.5, "in"], [560, -0.3]] }, armL: { rx: shake(60, 340, 0.4, 70), rz: [[HIT, 0.5]] },
    torso: { ry: [[240, -0.6], [HIT, 0.4, "in"], [560, 0.35]] }, head: { rz: [[240, 0.3], [HIT, -0.2], [560, 0.25]] }, jaw: { s: [[HIT, 0.4], [640, 0.3]] },
    earL: { rz: shake(100, 600, 0.35, 80) }, earR: { rz: shake(100, 600, -0.35, 80) }, shot: { ...thrown(340, 1.3), rz: [[340, 0], [540, 2]] },
  }),
  /** Stone dive: straight up, folds its wings, lands like a rock. */
  "enemy/gargoyle": clip({
    root: { ry: turn(0.45), py: [[130, 0], [270, 0.6, "out"], [320, 0.62], [HIT, 0, "in"]], rx: [[270, -0.2], [HIT, 0.35, "in"], [560, 0.12]], sy: [[130, -0.15], [270, 0.08], [HIT + 20, -0.22, "in"], [520, 0.04]] },
    wingL: { rz: [[130, 0.8], [230, -0.5], [320, 1.2], [HIT, 0.9], [560, 0]] }, wingR: { rz: [[130, -0.8], [230, 0.5], [320, -1.2], [HIT, -0.9], [560, 0]] },
    armL: { rx: [[270, -1.8], [HIT, -0.4, "in"]] }, armR: { rx: [[270, -1.8], [HIT, -0.4, "in"]] }, legL: { rx: [[270, 0.7], [HIT, 0]] }, legR: { rx: [[270, 0.7], [HIT, 0]] }, jaw: { rx: [[270, 0.7], [600, 0.4]] },
  }),
  /** Draws a circle in the air and flings the hex. */
  "enemy/mage": vary(cast, {
    armR: { rx: [[110, -0.5], [210, 0.2], [300, 0.7], [HIT, -0.35, "in"], [560, -0.25]], ry: [[110, 0.5], [210, 0.6], [300, -0.4], [HIT, 0]] },
    orb: { py: [], pz: [], rz: [], s: [[300, 0.9], [340, 1.0], [HIT, -0.95], [660, -0.95]] }, jaw: { rx: shake(80, 380, 0.15, 60) }, head: { rx: [[230, -0.2], [HIT, 0.15, "in"]] }, shot: thrown(330, 1.3),
  }),
  /** Piston punch: the fist leaves the arm. */
  "enemy/golem": clip({
    root: { ry: turn(0.5), px: shake(180, 340, 0.03, 30) },
    torso: { ry: [[260, -0.6], [340, -0.65], [HIT, 0.35, "in"], [560, 0.3]] },
    armR: { rx: [[220, -1.35], [600, -1.35]] }, fistR: { py: [[260, 0.18], [340, 0.2], [HIT, -0.6, "in"], [520, -0.58], [640, 0]] }, armL: { rx: [[260, 0.5], [HIT, 0.2]] },
    core: { s: [[260, 0.4], [340, 0.6], [HIT, -0.2]] }, head: { rx: [[260, 0.1], [HIT, -0.1]] }, legL: { rx: [[HIT, -0.35], [560, -0.3]] }, legR: { rx: [[HIT, 0.35], [560, 0.3]] },
  }),
  /** Dark Cleave: a huge sideways cut with the cape flying. */
  "enemy/shadowking": vary(slash, {
    root: { ry: turn(0.5), py: [[250, 0.15], [HIT, 0, "in"]], sy: [[250, 0.05], [HIT, -0.06, "in"]] },
    torso: { ry: [[250, -1.0], [330, -1.1], [HIT, 0.45, "in"], [540, 1.0, "out"]], rx: [[250, -0.1], [HIT, 0.2, "in"]] },
    armR: { rx: [[250, -0.4], [HIT, 0.75, "in"], [560, 0.7]], rz: [[250, -0.7], [HIT, 0.2, "in"], [540, 0.4]] }, weapon: { rx: [[250, 0.2], [HIT, 0.75, "in"], [560, 0.7]], rz: [[250, 0.8], [HIT, -0.2, "in"], [540, -0.8, "out"]] },
    tail: { rx: [[250, -0.2], [HIT, 0.5], [600, 0.1]], ry: [[250, 0.4], [HIT, -0.6], [600, 0.3]] },
  }),

  // Frozen peaks
  /** Turns its back on you. That's the bad sign. */
  "enemy/snowhare": clip({
    root: { ry: [[240, -2.2], [560, -2.2], [780, 0]], rx: [[240, 0], [330, 0.15], [HIT, 0.55, "in"], [500, 0.3], [580, 0]], py: [[280, 0], [HIT, 0.25, "out"], [560, 0, "in"]] },
    kick: { rx: [[330, -0.4], [HIT, 1.5, "in"], [470, 1.1], [600, 0]], pz: [[330, 0.1], [HIT, -0.45, "in"], [560, 0]] },
    earL: { rx: [[240, -0.6], [HIT, 0.6], [600, 0]] }, earR: { rx: [[240, -0.6], [HIT, 0.6], [600, 0]] }, head: { ry: [[300, 0.6], [560, 0.6]] },
  }),
  /** Springs, and closes its jaws in the air. */
  "enemy/icewolf": clip({
    root: { ry: turn(0.6), sy: [[220, -0.15], [330, 0.08, "in"]], py: [[230, 0], [340, 0.4, "out"], [450, 0, "in"]], rx: [[230, 0.1], [330, -0.45, "out"], [440, 0.2, "in"]], pz: [[220, -0.25], [HIT, 0.25]] },
    head: { rx: [[220, 0.2], [350, -0.5], [420, 0.3, "in"], [560, 0.1]], rz: [[430, 0], [480, 0.3], [540, -0.3], [600, 0]] }, jaw: { rx: snap(1.0, 420) },
    legL: { rx: [[220, 0.3], [340, -1.1, "out"], [450, -0.1]] }, legR: { rx: [[220, 0.3], [340, -0.9, "out"], [450, -0.1]] }, tail: { rx: [[220, -0.3], [340, 0.6], [560, 0]] },
  }),
  /** Belly slide. */
  "enemy/penguin": clip({
    root: { ry: turn(0.7), rx: [[200, -0.2], [320, 1.3, "in"], [560, 1.25], [740, 0]], py: [[200, 0], [260, 0.3, "out"], [330, 0.28], [560, 0.28], [740, 0]], pz: [[200, -0.2], [320, -0.6], [HIT, 0, "in"], [560, 0.05]] },
    head: { rx: [[320, -0.9], [560, -0.9], [720, 0]] }, armL: { rx: [[200, 0.4], [320, -1.6, "in"], [560, -1.6]] }, armR: { rx: [[200, 0.4], [320, -1.6, "in"], [560, -1.6]] },
    legL: { rx: shake(300, 600, 0.6, 50) }, legR: { rx: shake(300, 600, -0.6, 50) }, tail: { rx: [[320, -0.8], [560, -0.8]] },
  }),
  /** Two snowballs, one from each stick. */
  "enemy/snowman": clip({
    root: { ry: turn(0.4) },
    torso: { ry: [[200, 0.6], [330, -0.5, "in"], [440, 0.55, "in"], [600, 0.3]], rx: [[200, -0.2], [330, 0.15, "in"], [440, 0.25, "in"]] },
    armL: { rx: [[200, -1.4], [320, 0.9, "in"], [500, 0.6]] }, armR: { rx: [[310, -1.2], [430, 0.9, "in"], [560, 0.7]] },
    head: { rz: [[200, -0.2], [330, 0.2], [440, -0.25], [600, 0]], py: [[330, 0], [HIT, 0.07], [470, 0]] }, shot: thrown(300, 1.4), shotB: thrown(400, 1.4),
  }),
  /** Pirouettes and throws a ring of ice. */
  "enemy/frostsprite": clip({
    root: { ry: whirl(1, 130, 420), py: [[250, 0.3], [HIT, 0.05, "in"], [600, 0.05]] },
    torso: { rx: [[250, -0.15], [HIT, 0.35, "in"], [600, 0.25]] }, armL: { rz: [[250, 1.1], [HIT, 0], [600, 0]], rx: [[HIT, -0.8, "in"], [600, -0.6]] }, armR: { rz: [[250, -1.1], [HIT, 0], [600, 0]], rx: [[HIT, -0.8, "in"], [600, -0.6]] },
    wingL: { rz: shake(60, 700, 0.5, 45) }, wingR: { rz: shake(60, 700, -0.5, 45) }, shot: { ...thrown(350, 0.8), rz: [[350, 0], [600, 3]] },
  }),
  /** Roars, then Mammoth Slam. */
  "enemy/yetiking": vary(pound, {
    head: { rx: [[200, -0.55], [320, -0.6], [HIT, 0.25, "in"], [560, 0.1]], rz: shake(140, 330, 0.12, 40) }, jaw: { rx: [[150, 1.0, "out"], [320, 1.0], [HIT + 20, 0.1, "in"]] },
    root: { ry: turn(0.45), py: [[270, 0], [340, 0.25, "out"], [HIT, 0, "in"]], sy: [[250, 0.08], [HIT + 10, -0.14, "in"], [500, 0.03]] },
  }),

  // Candy land
  /** A bouncing belly flop. */
  "enemy/gummybear": clip({
    root: { ry: turn(0.45), sy: [[120, -0.25], [200, 0.2], [270, -0.3], [350, 0.25], [HIT + 10, -0.32, "in"], [490, 0.18], [570, -0.12], [650, 0.05]], py: [[120, 0], [200, 0.2, "out"], [270, 0, "in"], [345, 0.45, "out"], [HIT + 10, 0, "in"], [490, 0.12, "out"], [560, 0, "in"]], rx: [[270, -0.1], [HIT, 0.45, "in"], [600, 0.1]] },
    armL: { rx: [[270, 0.2], [350, -1.2], [HIT, -0.8]], rz: [[350, 0.8]] }, armR: { rx: [[270, 0.2], [350, -1.2], [HIT, -0.8]], rz: [[350, -0.8]] }, earL: { rz: shake(100, 700, 0.2, 60) }, earR: { rz: shake(100, 700, -0.2, 60) },
  }),
  /** Couches the cane and charges, tip to tail in a straight line. */
  "enemy/lollyknight": clip({
    root: { ry: turn(0.7), pz: [[220, -0.4], [300, -0.45], [HIT, 0.4, "in"], [560, 0.35]], rx: [[220, -0.1], [HIT, 0.3, "in"], [560, 0.2]] },
    armR: { pz: [[220, -0.2], [HIT, 0.3, "in"], [580, 0.25]], rx: [[220, 0.1], [HIT, 0.05]] }, weapon: { rx: [[220, 0.2], [600, 0.2]] }, legL: { rx: shake(60, 420, 0.7, 60) }, legR: { rx: shake(60, 420, -0.7, 60) },
    armL: { rx: [[220, -0.8], [HIT, 0.7]] }, head: { rx: [[HIT, -0.2], [560, -0.1]] },
  }),
  /** The lid comes up. CHOMP. */
  "enemy/cupcake": clip({
    root: { ry: turn(0.45), py: [[240, 0], [350, 0.35, "out"], [440, 0, "in"]], rx: [[240, -0.1], [350, -0.15], [430, 0.45, "in"], [580, 0.15]], sy: [[240, -0.2], [350, 0.12], [450, -0.16], [540, 0.04]] },
    head: { rx: [[160, -0.15], [240, 0], [350, -1.0, "out"], [430, 0, "in"], [500, -0.4], [560, 0, "in"]] }, tail: { rz: shake(200, 700, 0.5, 60) }, shot: thrown(420, 0.9),
  }),
  /** Left, right. Icing and all. */
  "enemy/gingerbread": clip({
    ...STEP_IN,
    torso: { ry: [[180, 0.6], [310, -0.6, "in"], [HIT, 0.75, "in"], [540, 0.7]], rx: [[HIT, 0.15], [560, 0.1]] },
    armL: { rx: [[180, 0.4], [300, -0.9, "in"], [HIT, 0.3]], pz: [[180, -0.2], [300, 0.45, "in"], [HIT, 0]] },
    armR: { rx: [[280, 0.5], [HIT, -0.8, "in"], [540, -0.7]], pz: [[280, -0.3], [330, -0.3], [HIT, 0.6, "in"], [540, 0.5]] }, head: { rz: [[180, 0.15], [310, -0.2], [HIT, 0.2]] },
  }),
  /** Swells up dark and pelts you with hard candy. */
  "enemy/cottoncloud": clip({
    root: { ry: turn(0.35), s: [[270, 0.12], [330, 0.14], [HIT, -0.12, "in"], [520, 0.06]], py: [[270, 0.06], [HIT, 0, "in"]] },
    ...Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`wave${i}`, { s: [[180 + i * 20, 0.2], [HIT, -0.15], [560, 0.12]] as Key[], px: shake(260, 380, 0.04, 30) }])),
    torso: { rx: [[270, -0.25], [HIT, 0.4, "in"], [560, 0.15]] }, jaw: { s: [[270, 0.5], [HIT, 1.0], [600, 0]] }, shot: { ...thrown(350, 0.7), rz: [[350, 0], [560, 1.5]] },
  }),
  /** Royal bonk: the whole cake hops, the lollipop comes down. */
  "enemy/sugarqueen": vary(smash, {
    root: { ry: turn(0.35), py: [[230, 0], [330, 0.28, "out"], [HIT, 0, "in"]], sy: [[230, -0.12], [330, 0.08], [HIT + 10, -0.13, "in"], [500, 0.04]] },
    torso: { ry: [[250, -0.5], [HIT, 0.35, "in"], [560, 0.3]], rx: [[250, -0.2], [HIT, 0.32, "in"], [560, 0.26]] },
    armR: { rx: [[250, -0.8], [320, -0.9], [HIT, 1.2, "in"], [460, 1.0], [600, 1.05]] }, armL: { rz: [[250, 0.9], [HIT, 0.4], [600, 0.6]] }, jaw: { s: [[250, 0.6], [600, 0.4]] }, head: { rx: [[250, -0.25], [HIT, 0.1, "in"]] },
  }),

  // Volcano
  /** Pulls itself long and hawks up a lava glob. */
  "enemy/magmaslug": clip({
    root: { ry: turn(0.4) },
    torso: { rx: [[260, -0.45], [330, -0.5], [HIT, 0.12, "in"], [560, 0.08]], sy: [[260, 0.25], [HIT, -0.1, "in"]], pz: [[260, -0.2], [HIT, 0.25, "in"], [560, 0.2]] },
    tail: { sy: [[260, 0.2], [HIT, -0.15]], pz: [[260, 0.15], [HIT, 0]] }, earL: { rx: [[260, -0.6], [HIT, 0.6, "in"], [560, 0.1]] }, earR: { rx: [[260, -0.5], [HIT, 0.7, "in"], [560, 0.1]] },
    jaw: { s: [[260, 0.3], [HIT, 1.3, "in"], [600, 0]] }, shot: { ...thrown(340, 1.3), py: [[340, 0], [HIT, 0.2, "out"], [540, 0, "in"]] },
  }),
  /** Poke. Poke. Giggle. */
  "enemy/fireimp": vary(thrust, {
    root: { ry: turn(0.6), py: [[240, 0.2], [HIT, 0, "in"], [470, 0.1], [540, 0, "in"]] },
    armR: { pz: [[240, -0.35], [310, -0.38], [HIT, 0.4, "in"], [470, -0.1], [540, 0.4, "in"], [620, 0.2]], py: [[240, -0.05], [620, -0.05]] },
    wingL: { rz: shake(60, 720, 0.5, 60) }, wingR: { rz: shake(60, 720, -0.5, 60) }, tail: { ry: shake(100, 700, 0.6, 100) }, head: { rz: [[240, 0.2], [HIT, -0.1], [600, 0.25], [660, -0.2], [720, 0.15]] }, jaw: { s: [[560, 0.3], [700, 0.3]] },
  }),
  /** Whirls right round and slaps with the burning tail. */
  "enemy/salamander": clip({
    root: { ry: [[180, -0.4], [HIT, 3.1, "in"], [470, 3.4, "out"], [760, Math.PI * 2], [ATTACK_MS, Math.PI * 2]], py: [[250, 0], [330, 0.12, "out"], [HIT, 0, "in"]] },
    tail: { ry: [[180, 0.5], [330, -0.7], [HIT + 20, 0.8, "in"], [560, 0.2]], rx: [[330, 0.2], [HIT, -0.4, "in"], [560, -0.1]], s: [[HIT, 0.3], [600, 0]] }, head: { ry: [[180, 0.4], [HIT, -0.5], [600, 0]] }, jaw: { rx: [[250, 0.4], [560, 0.3]] },
  }),
  /** Two big slow hooks. */
  "enemy/ashgolem": clip({
    ...STEP_IN,
    torso: { ry: [[200, -0.7], [HIT, 0.8, "in"], [450, 0.85], [570, -0.6, "in"], [660, -0.5]], rx: [[200, -0.1], [HIT, 0.2, "in"], [600, 0.2]] },
    armR: { rx: [[200, -0.7], [HIT, -1.3, "in"], [600, -0.6]], rz: [[200, -0.9], [HIT, 0.3, "in"]] }, armL: { rx: [[HIT, -0.6], [560, -1.3, "in"], [680, -0.7]], rz: [[HIT, 0.9], [560, -0.3, "in"]] }, jaw: { s: [[200, 0.3], [HIT, 0.7]] }, head: { ry: [[200, 0.4], [HIT, -0.4], [570, 0.4]] },
  }),
  /** Howls smoke first, then goes for the throat. */
  "enemy/lavahound": clip({
    root: { ry: turn(0.6), rx: [[160, -0.25, "out"], [260, -0.2], [HIT, 0.15, "in"], [560, 0.05]], pz: [[260, -0.3], [HIT, 0.4, "in"], [600, 0.3]], sy: [[260, -0.1], [HIT, 0.06, "in"]] },
    head: { rx: [[160, -0.75, "out"], [260, -0.6], [HIT, 0.3, "in"], [470, -0.1], [530, 0.3, "in"]], rz: [[HIT, 0], [470, 0.35], [530, -0.3], [590, 0]] }, jaw: { rx: [[160, 0.7, "out"], [260, 0.6], [350, 1.0], [HIT + 10, 0, "in"], [470, 0.7], [530, 0, "in"]] },
    legL: { rx: [[260, 0.5], [HIT, -0.8, "in"], [580, -0.3]] }, legR: { rx: [[260, 0.5], [HIT, -0.6, "in"], [580, -0.3]] }, tail: { rx: [[160, 0.4], [HIT, -0.3]], ry: shake(200, 700, 0.6, 70) },
  }),
  /** Wings out, chest up, and the eruption. */
  "enemy/cinderdrake": clip({
    root: { ry: turn(0.35), sy: [[250, 0.06], [HIT, -0.05, "in"]] },
    torso: { rx: [[250, -0.35], [330, -0.38], [HIT, 0.25, "in"], [640, 0.2]] }, head: { rx: [[250, -0.45], [330, -0.5], [HIT, 0.1, "in"], [640, 0.05]], ry: [[430, 0.12], [520, -0.14], [620, 0.1]] },
    wingL: { rz: [[250, 0.6], [330, 0.65], [HIT, -0.35, "in"], [600, 0.1]], ry: [[250, -0.3], [600, 0]] }, wingR: { rz: [[250, -0.6], [330, -0.65], [HIT, 0.35, "in"], [600, -0.1]], ry: [[250, 0.3], [600, 0]] },
    jaw: { rx: [[250, 0.2], [350, 0.8, "out"], [660, 0.7]] }, flame: { show: [[330, 0], [430, 1, "out"], [490, 0.8], [560, 1], [620, 0.85], [720, 0]] }, tail: { ry: [[250, 0.5], [HIT, -0.5], [620, 0.3]] },
  }),

  // Abyss
  /** Dangles the light, whips it away, and there are the teeth. */
  "enemy/angler": clip({
    root: { ry: turn(0.5), pz: [[250, -0.25], [HIT, 0.45, "in"], [580, 0.35]], rx: [[250, -0.12], [HIT, 0.15, "in"]] },
    lure: { rx: [[90, 0.3], [170, 0], [250, 0.35], [350, -1.0, "in"], [600, -0.7]], s: [[250, 0.15]] }, jaw: { rx: [[250, 0.1], [350, 0.95, "out"], [HIT + 20, -0.1, "in"], [490, 0.6], [550, -0.1, "in"]] },
    tail: { ry: shake(200, 640, 0.6, 60) }, wingL: { rx: shake(200, 640, 0.4, 60) }, wingR: { rx: shake(200, 640, 0.4, 60) }, eye: { s: [[350, 0.2], [600, 0.1]] },
  }),
  /** Pulses once, twice, and every tentacle fires. */
  "enemy/jellyfish": clip({
    root: { ry: turn(0.35), sy: [[110, -0.18], [190, 0.12], [290, -0.25], [HIT, 0.22, "in"], [520, -0.08]], py: [[190, 0.06], [290, 0], [HIT, 0.08, "out"]] },
    torso: { rx: [[290, 0.15], [HIT, -0.4, "in"], [600, -0.25]] },
    ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`wave${i}`, { rx: [[290, 0.4], [HIT + i * 10, -1.1, "in"], [560, -0.9]] as Key[], rz: shake(HIT, 640, 0.2, 35) }])), shot: { ...thrown(350, 0.6), rx: [[350, 0.35], [600, 0.35]], rz: shake(350, 600, 0.3, 40) },
  }),
  /** The coils tighten, the lamps run bright, zap zap. */
  "enemy/lanterneel": vary(bite, {
    torso: { rx: [[230, -0.45], [320, -0.5], [HIT, 0.6, "in"], [600, 0.5]], rz: shake(200, 360, 0.08, 30), sy: [[230, -0.2], [HIT, 0.22, "in"], [560, 0.15]] },
    head: { rx: [[230, 0.3], [HIT, -0.45, "in"], [600, -0.35]], rz: [] }, jaw: { rx: [[250, 0.1], [370, 0.9, "out"], [560, 0.8], [640, 0]] }, eye: { s: [[230, 0.4], [HIT, 0.7], [600, 0.2]] },
    shot: { show: [[350, 0], [390, 1], [440, 0.2], [480, 1], [560, 1], [610, 0]], pz: [[350, 0], [HIT, 0.2], [440, 0], [480, 0.25], [560, 0.35]] },
  }),
  /** Gulps, and is suddenly twice the size. */
  "enemy/puffer": clip({
    root: { ry: turn(0.35), s: [[230, -0.15], [310, -0.18], [HIT, 0.26, "out"], [580, 0.22], [680, -0.06]], rz: shake(HIT, 620, 0.08, 40) },
    spikes: { s: [[230, -0.2], [310, -0.22], [HIT, 0.16, "out"], [580, 0.12]] }, eye: { s: [[HIT, 0.25], [600, 0.15]] }, jaw: { s: [[230, 0.9], [HIT, -0.2, "in"]] },
    wingL: { rx: shake(80, 380, 0.7, 40) }, wingR: { rx: shake(80, 380, 0.7, 40) }, tail: { ry: shake(80, 380, 0.5, 50) }, shot: thrown(370, 0.6),
  }),
  /** Bristles, then a coral jab from behind the shell. */
  "enemy/urchin": vary(thrust, {
    spikes: { s: [[240, 0.22], [310, 0.25], [HIT, 0, "in"], [520, 0.12]], rz: [[240, -0.4], [HIT, 0.4, "in"], [600, 0.2]] }, shield: { pz: [[240, 0.35], [330, 0.35], [HIT, -0.1]], px: [[240, 0.25], [HIT, -0.1]] },
  }),
  /** Rears out of the sea bed and crashes down. */
  "enemy/leviathan": vary(bite, {
    root: { ry: turn(0.45), py: [[260, 0.15], [HIT, 0, "in"]] },
    torso: { rx: [[260, -0.45], [330, -0.5], [HIT, 0.75, "in"], [600, 0.65]], sy: [[260, 0.12], [HIT, 0.2, "in"], [560, 0.12]], rz: [] },
    head: { rx: [[260, 0.1], [370, -0.95], [440, -0.35, "in"], [600, -0.45]], rz: [[450, 0], [500, 0.2], [560, -0.2], [620, 0]] }, jaw: { rx: [[260, 0.3], [370, 1.1, "out"], [440, 0, "in"]] },
    tail: { py: [[260, 0.35], [HIT, -0.1, "in"]] }, earL: { ry: [[260, -0.6], [600, -0.3]] }, earR: { ry: [[260, 0.6], [600, 0.3]] },
  }),

  // Clockwork city
  /** Wound up, lets go: zoom, nibble nibble. */
  "enemy/gearmouse": clip({
    root: { ry: turn(0.6), pz: [[260, -0.5], [310, -0.55], [HIT, 0.4, "in"], [600, 0.35]], rx: [[260, 0.06], [330, -0.18], [HIT, 0.08, "in"]] },
    wheel: { rx: [[260, -4], [HIT, 9, "in"], [600, 10], [ATTACK_MS, Math.PI * 4]] }, spinY: { ry: whirl(3, 60, 620) },
    head: { rx: [[330, -0.25], [HIT, 0.15, "in"], [440, -0.1], [480, 0.15], [520, -0.1], [560, 0.15]] }, jaw: { rx: snap(0.8, HIT, 480, 560) }, earL: { rx: [[HIT, -0.5], [600, -0.2]] }, earR: { rx: [[HIT, -0.5], [600, -0.2]] },
  }),
  /** The bird shoots out on its spring, three times on the hour. */
  "enemy/cuckoo": clip({
    root: { ry: turn(0.4), rz: shake(120, 640, 0.05, 45) },
    bird: { pz: [[250, -0.35], [320, -0.38], [HIT, 0.7, "in"], [450, 0.2], [500, 0.65, "in"], [550, 0.2], [600, 0.65, "in"]] },
    head: { rx: [[320, 0.1], [HIT, -0.1]] }, jaw: { rx: [[320, 0.2], [HIT, 0.9], [450, 0.2], [500, 0.9], [550, 0.2], [600, 0.9]] }, hands: { rz: whirl(-2, 100, 700) },
    wave0: { rx: shake(100, 700, 0.5, 80) }, wave1: { rx: shake(100, 700, -0.5, 80) }, wingL: { rz: shake(HIT, 660, 0.8, 50) }, wingR: { rz: shake(HIT, 660, -0.8, 50) },
  }),
  /** Attention! One, two, bayonet. Legs stay perfectly straight. */
  "enemy/tinsoldier": vary(thrust, {
    legL: { rx: [[90, -0.8], [180, 0], [270, 0.5], [HIT, -0.9, "in"], [580, -0.8]] }, legR: { rx: [[90, 0.4], [180, 0], [270, -0.8], [HIT, 0.6, "in"], [580, 0.5]] },
    torso: { ry: [[270, -0.4], [330, -0.45], [HIT, 0.35, "in"], [580, 0.3]], rx: [[HIT, 0.3, "in"], [580, 0.28]] }, head: { rx: [[90, -0.15], [HIT, -0.15], [580, -0.1]] }, root: { ry: turn(0.65), py: [[90, 0.05], [180, 0], [270, 0.05], [HIT, 0]] },
  }),
  /** Spring Punch: the key whirrs and a claw flies out. */
  "enemy/windupbot": clip({
    root: { ry: turn(0.5), px: shake(150, 340, 0.03, 30), rx: [[HIT, 0.12], [560, 0.08]] },
    spinY: { ry: whirl(4, 60, 640) }, hands: { rz: whirl(3, 100, 640) },
    torso: { ry: [[270, -0.6], [HIT, 0.45, "in"], [560, 0.4]] }, armR: { rx: [[270, -0.4], [560, -0.6]], pz: [[270, -0.25], [330, -0.3], [HIT, 0.75, "in"], [500, 0.6], [600, 0]] },
    armL: { rx: [[270, 0.5], [HIT, 0.2]] }, head: { ry: shake(180, 360, 0.2, 40), py: [[330, -0.04], [HIT, 0.12], [520, 0]] }, jaw: { rx: [[HIT, 0.3], [600, 0.2]] },
  }),
  /** Swings left. Swings right. */
  "enemy/pendulumknight": vary(slash, {
    torso: { ry: [[170, 0.6], [300, -0.75], [HIT, 0.6, "in"], [520, 0.8, "out"], [660, -0.3]], rx: [[300, 0.05], [HIT, 0.2, "in"]] },
    armR: { rx: [[170, 0.2], [HIT, 0.6, "in"], [560, 0.5]], rz: [[170, -0.6], [300, 0.7], [HIT, -0.5, "in"], [520, -0.8, "out"]] }, weapon: { rx: [[170, 0.7], [HIT, 1.0], [600, 0.8]], rz: [[170, -1.0], [300, 1.0], [HIT, -0.6, "in"], [520, -1.0, "out"], [660, 0.3]] }, spin: { rz: whirl(2, 100, 700) },
  }),
  /** Time runs backwards, then a cog comes the right way. */
  "enemy/clockmaster": vary(cast, {
    hands: { rz: whirl(4, 60, 700) }, spin: { rz: whirl(3, 60, 700) },
    armR: { rx: [[250, -0.8], [330, -0.9], [HIT, 0.6, "in"], [450, 0.45], [600, 0.5]] }, armL: { rx: [[250, -0.9], [HIT, 0.1, "in"]], rz: [[250, 0.8], [HIT, 0.2]] },
    root: { ry: turn(0.4), py: [[250, 0.2], [330, 0.22], [HIT, 0, "in"]] }, jaw: { rx: [[250, 0.3], [600, 0.2]] }, tail: { rx: [[250, -0.2], [HIT, 0.45], [600, 0]] }, shot: { ...thrown(340, 1.2), rz: [[340, 0], [600, 6]] },
  }),

  // Neon city
  /** Stutters out of place and comes back as a headbutt. */
  "enemy/glitchbot": clip({
    root: { ry: turn(0.45), px: [[120, 0], [125, 0.18], [180, 0.18], [185, -0.2], [240, -0.2], [245, 0.1], [300, 0.1], [305, 0]], py: [[120, 0], [125, 0.1], [180, 0.1], [185, 0], [240, 0], [245, 0.18], [300, 0.18], [305, 0]] },
    torso: { rx: [[300, -0.4], [HIT, 0.5, "in"], [560, 0.35]] }, head: { rx: [[300, -0.3], [HIT, 0.5, "in"], [560, 0.2]], ry: [[180, 0], [185, 0.5], [240, 0.5], [245, -0.4], [300, 0]], pz: [[300, -0.1], [HIT, 0.3, "in"], [560, 0.1]] },
    glitch: { px: shake(80, 700, 0.2, 35) }, armL: { rx: shake(100, 340, 1.2, 40) }, armR: { rx: shake(100, 340, -1.2, 40) },
  }),
  /** Lines up. Laser. */
  "enemy/drone": clip({
    root: { ry: turn(0.4), rx: [[250, -0.2], [340, 0.12], [HIT, -0.2, "out"], [560, 0]], pz: [[250, -0.2], [340, -0.1], [HIT, -0.3, "out"], [600, 0]], py: [[250, 0.15], [600, 0.05]] },
    eye1: { s: [[250, -0.1], [350, 0.35], [HIT, 0.1], [450, 0.3], [560, 0.2]], rz: shake(100, 340, 0.4, 60) }, rotor: { ry: whirl(4, 0, 800) }, shot: { show: [[360, 0], [HIT, 1, "in"], [440, 0.6], [470, 1], [540, 1], [580, 0]] },
  }),
  /** Comes apart into rows of pixels and closes up again on you. */
  "enemy/pixelghost": clip({
    root: { ry: turn(0.4), pz: [[260, -0.2], [HIT, 0.3, "in"], [580, 0.2]] },
    ...Object.fromEntries([0, 1, 2, 3, 4, 5].map((i) => [`row${i}`, { px: [[230, i % 2 ? 0.28 : -0.28], [320, i % 2 ? -0.3 : 0.3], [HIT, 0, "in"], [470, i % 2 ? 0.1 : -0.1], [540, 0]] as Key[], pz: [[320, -0.1], [HIT, 0.35 - i * 0.05, "in"], [560, 0]] as Key[] }])), shot: thrown(350, 0.6),
  }),
  /** Clunk. Clunk. Two cans, no change. */
  "enemy/vendingmimic": clip({
    root: { ry: turn(0.4), rz: shake(60, 320, 0.09, 45), rx: [[300, -0.18], [HIT, 0.15, "in"], [450, -0.05], [510, 0.12, "in"], [600, 0]], py: [[300, 0.08], [HIT, 0, "in"]] },
    jaw: { rx: [[300, 0.1], [360, 0.9, "out"], [540, 0.8], [620, 0]], py: [[360, -0.08], [540, -0.08], [620, 0]] }, tongue: { pz: [[330, 0], [HIT, 0.25], [560, 0.1]] }, eye: { s: [[300, 0.3], [560, 0.2]] }, shot: { ...thrown(330, 1.4), rx: [[330, 0], [540, 4]] }, shotB: { ...thrown(430, 1.3), rx: [[430, 0], [560, 4]] },
  }),
  /** Types something, hits enter, and the tail plugs you in. */
  "enemy/hackerrat": clip({
    root: { ry: turn(0.4), rx: [[270, -0.1], [HIT, 0.15, "in"]] },
    armL: { rx: shake(40, 300, 0.35, 40) }, armR: { rx: shake(40, 300, -0.35, 40) }, head: { rx: [[60, 0.2], [270, 0.2], [HIT, -0.1]], ry: [[HIT, 0.1]] },
    cable: { ry: [[270, -0.5], [320, -0.6], [HIT, 2.2, "in"], [470, 2.4, "out"], [600, 1.2]], rx: [[270, -0.3], [HIT, 0.4, "in"], [600, 0]], s: [[320, 0], [HIT, 0.5, "in"], [600, 0.1]] }, jaw: { rx: [[HIT, 0.4], [600, 0.2]] },
  }),
  /** Every cable lashes out under a wall of light. */
  "enemy/mainframe": clip({
    root: { ry: turn(0.35), px: shake(140, 330, 0.03, 30), rx: [[330, -0.1], [HIT, 0.12, "in"], [560, 0.05]] },
    armL: { rx: [[260, 0.6], [HIT, -0.9, "in"], [500, -0.2], [570, -0.8, "in"]], s: [[260, -0.1], [HIT, 0.4]] }, armR: { rx: [[300, 0.6], [450, -0.9, "in"], [540, -0.2], [620, -0.8, "in"]], s: [[260, -0.1], [450, 0.4]] },
    cableL: { ry: [[260, 0.4], [HIT, -0.5, "in"], [560, 0.2]], s: [[HIT, 0.3]] }, cableR: { ry: [[260, -0.4], [450, 0.5, "in"], [560, -0.2]], s: [[HIT, 0.3]] },
    head: { rx: [[260, -0.2], [HIT, 0.2, "in"], [560, 0.1]] }, eye: { s: [[150, 0.3], [200, -0.3], [260, 0.3], [HIT, 0.35], [600, 0.1]] }, glitch: { px: shake(80, 700, 0.12, 40) }, shot: { show: [[360, 0], [HIT, 1, "in"], [540, 1], [600, 0]] },
  }),

  // Sky islands
  /** Backs up, lowers the horns, and rams. */
  "enemy/cloudram": vary(horn, {
    root: { ry: turn(0.6), pz: [[230, -0.5], [310, -0.55], [HIT, 0.5, "in"], [470, 0.25], [600, 0.3]], rx: [[230, 0.05], [330, 0.12], [HIT, 0.15], [470, -0.12, "out"], [600, 0]] },
    head: { rx: [[230, 0.55], [HIT, 0.75], [470, 0.35], [600, 0.2]], pz: [[330, -0.05], [HIT, 0.15, "in"], [450, 0]] }, legL: { rx: shake(60, 420, 0.8, 55) }, legR: { rx: shake(60, 420, -0.8, 55) },
  }),
  /** One great clap of the wings, and the sky answers. */
  "enemy/thunderbird": clip({
    root: { ry: turn(0.45), py: [[250, 0.35, "out"], [330, 0.38], [HIT, 0.1, "in"], [600, 0.1]], rx: [[250, -0.35], [HIT, 0.3, "in"], [560, 0.15]] },
    wingL: { rz: [[250, 0.9], [330, 1.0], [HIT, -0.5, "in"], [560, -0.2]], ry: [[330, 0], [HIT, -1.2, "in"], [540, -0.9]] }, wingR: { rz: [[250, -0.9], [330, -1.0], [HIT, 0.5, "in"], [560, 0.2]], ry: [[330, 0], [HIT, 1.2, "in"], [540, 0.9]] },
    head: { rx: [[250, -0.4], [HIT, 0.25, "in"]] }, jaw: { rx: [[250, 0.7], [600, 0.5]] }, legL: { rx: [[250, 0.6], [HIT, -0.6]] }, legR: { rx: [[250, 0.6], [HIT, -0.6]] }, shot: { ...thrown(360, 1.2), rz: shake(360, 600, 0.3, 40) },
  }),
  /** Swings in under the kite with both boots. */
  "enemy/kitebandit": clip({
    root: { ry: turn(0.6), py: [[220, 0.25, "out"], [320, 0.4], [HIT, 0.22, "in"], [560, 0.15]], rx: [[250, 0.45], [310, 0.5], [HIT, -0.75, "in"], [560, -0.5]] },
    kite: { rx: [[250, -0.4], [HIT, 0.6], [560, 0.4]], rz: shake(100, 700, 0.08, 80) }, legL: { rx: [[250, 0.6], [HIT, -0.95, "in"], [560, -0.7]] }, legR: { rx: [[250, 0.5], [HIT, -0.85, "in"], [560, -0.6]] }, tail: { rx: [[250, -0.5], [HIT, 0.6]] }, head: { rx: [[HIT, 0.4], [560, 0.3]] }, earR: { ry: shake(100, 700, 0.5, 60) },
  }),
  /** Breathes in, plants a foot, and a palm comes out like thunder. */
  "enemy/stormmonk": clip({
    root: { ry: turn(0.5), sy: [[250, 0.06], [HIT, -0.08, "in"], [560, -0.04]] },
    torso: { ry: [[250, 0.5], [320, 0.55], [HIT, -0.5, "in"], [580, -0.45]], rx: [[250, -0.1], [HIT, 0.18, "in"], [580, 0.15]] },
    armL: { rx: [[250, 0.9], [320, 1.0], [HIT, -0.35, "in"], [580, -0.3]], pz: [[250, -0.1], [HIT, 0.35, "in"], [580, 0.3]] }, armR: { rx: [[250, -0.3], [HIT, 0.3]] }, head: { rx: [[250, -0.15], [HIT, 0.1]] },
    eye: { sy: [[120, -0.88], [300, -0.88], [340, 0]] }, shot: thrown(370, 0.8), tail: { rx: [[HIT, 0.5], [600, -0.2]] },
  }),
  /** Becomes the whirlwind and lets a small one loose. */
  "enemy/winddjinn": clip({
    root: { ry: whirl(2, 100, 430), py: [[250, 0.15], [HIT, 0, "in"]], sy: [[250, 0.15], [HIT, -0.05, "in"]] },
    spinY: { ry: whirl(4, 60, 760), s: [[250, 0.25], [HIT, 0], [600, 0.1]] }, torso: { rx: [[250, 0.05], [HIT, 0.3, "in"], [600, 0.2]] }, armR: { rx: [[250, 0.5], [HIT, -0.3, "in"], [600, -0.2]] }, armL: { rz: [[250, 0.6], [HIT, 0]] },
    orb: { s: [[300, 0.7], [HIT, -0.9], [640, -0.9]] }, shot: { ...thrown(350, 1.3), ry: [[350, 0], [600, 8]] },
  }),
  /** Raises the bolt to the sky, holds it there, and drops the sky. */
  "enemy/stormtitan": vary(smash, {
    root: { ry: turn(0.5), sy: [[230, 0.08], [330, 0.1], [HIT + 10, -0.13, "in"], [500, 0.03]] },
    armR: { rx: [[210, -1.5], [330, -1.55], [HIT, 1.3, "in"], [460, 1.1], [600, 1.15]], rz: [[210, -0.3], [330, -0.3], [HIT, 0, "in"]] }, armL: { rx: [[210, -2.3], [330, -2.4], [HIT, -0.6, "in"], [600, -0.6]] }, weapon: { s: [[210, 0.1], [330, 0.35], [HIT, 0.2], [600, 0]], rz: shake(200, 340, 0.12, 25) },
    torso: { rx: [[230, -0.25], [330, -0.28], [HIT, 0.4, "in"], [600, 0.32]] }, head: { rx: [[230, -0.35], [HIT, 0.2, "in"]] }, jaw: { rx: [[230, 0.3], [600, 0.2]] },
  }),

  // Night city
  /** Swipe, swipe, swipe. */
  "enemy/alleycat": clip({
    root: { ry: turn(0.5), sy: [[220, -0.14], [330, 0.05, "in"]], rx: [[220, -0.1], [330, 0.15], [600, 0.12]], py: [[230, 0], [310, 0.15, "out"], [390, 0, "in"]] },
    armR: { rx: [[220, -1.1], [310, -1.2], [HIT, 0.7, "in"], [500, -1.0], [580, 0.6, "in"]], rz: [[220, 0.3], [HIT, -0.4, "in"], [500, 0.3], [580, -0.4, "in"]] }, armL: { rx: [[330, -1.4], [420, -1.6], [490, 0.1, "in"], [600, -0.3]], rz: [[420, -0.3], [490, 0.4, "in"]] },
    torso: { ry: [[220, -0.4], [HIT, 0.4, "in"], [490, -0.4, "in"], [580, 0.4, "in"]] }, tail: { rz: shake(100, 700, 0.35, 90) }, earL: { rx: [[220, -0.5], [600, -0.4]] }, earR: { rx: [[220, -0.5], [600, -0.4]] },
  }),
  /** The loot bag goes all the way over the shoulder. It is full of vowels. */
  "enemy/goon": clip({
    ...STEP_IN,
    torso: { ry: [[240, -0.8], [310, -0.85], [HIT, 0.55, "in"], [540, 0.8, "out"]], rx: [[240, -0.15], [HIT, 0.3, "in"], [560, 0.25]] },
    armR: { rx: [[240, 0.6], [310, 0.7], [HIT, -1.9, "in"], [500, -1.5], [600, -1.4]], rz: [[240, -0.4], [HIT, 0.3, "in"]] }, weapon: { rx: [[240, 0.2], [HIT, -0.6, "in"], [480, 0.3]], s: [[HIT, 0.12], [520, 0]] }, armL: { rx: [[240, -0.5], [HIT, 0.8, "in"]] }, head: { rz: [[240, 0.15], [HIT, -0.15]] },
  }),
  /** Clamps on and death-rolls. */
  "enemy/gator": clip({
    root: { ry: turn(0.65), rx: [[240, -0.15], [HIT, 0.5, "in"], [620, 0.4]], pz: [[240, -0.2], [HIT, 0.25, "in"], [620, 0.2]] },
    head: { rx: [[240, -0.35], [340, -0.45], [HIT, -0.15, "in"], [620, -0.15]], rz: [[HIT, 0], [450, 0.7], [510, -0.7], [570, 0.6], [630, 0]] }, jaw: { rx: [[240, 0.4], [340, 0.85, "out"], [HIT, 0, "in"]] },
    tail: { ry: [[240, 0.6], [HIT, -0.6], [510, 0.6], [620, -0.3]] }, armL: { rx: [[240, 0.4], [HIT, -0.6, "in"]] }, armR: { rx: [[240, 0.4], [HIT, -0.5, "in"]] }, legL: { rx: [[HIT, -0.4], [600, -0.3]] }, legR: { rx: [[HIT, 0.5], [600, 0.4]] },
  }),
  /** Fills in three squares, across, down, and you. */
  "enemy/crook": vary(thrust, {
    armR: { pz: [[120, 0.15], [180, 0], [240, 0.15], [310, -0.35], [330, -0.38], [HIT, 0.5, "in"], [560, 0.45]], px: [[120, 0.12], [180, -0.12], [240, 0.12], [310, 0]], py: [[120, 0.12], [240, -0.12], [560, -0.05]] },
    head: { rz: [[120, 0.2], [240, -0.2], [HIT, 0]], rx: [[240, 0.1], [HIT, -0.1]] }, armL: { rz: [[240, 0.5], [HIT, -0.5], [600, -0.4]], rx: [[HIT, 0.3]] },
  }),
  /** Spins the lock and shoves the whole door at you. */
  "enemy/bruiser": clip({
    ...STEP_IN,
    root: { ry: turn(0.6), sy: [[250, -0.06], [HIT, 0.04, "in"]], pz: [[250, -0.2], [HIT, 0.25, "in"], [560, 0.2]] }, spin: { rz: whirl(3, 60, 700) },
    torso: { ry: [[250, -0.6], [320, -0.65], [HIT, 0.4, "in"], [560, 0.35]], rx: [[250, -0.1], [HIT, 0.25, "in"], [560, 0.2]] },
    armR: { rx: [[250, 0.3], [HIT, -0.45, "in"], [560, -0.4]], pz: [[250, -0.25], [320, -0.28], [HIT, 0.4, "in"], [560, 0.35]] }, armL: { rx: [[250, -0.4], [HIT, 0.7, "in"]] }, jaw: { rx: [[250, 0.2], [600, 0.2]] }, head: { rx: [[250, 0.15], [HIT, 0.1]] },
  }),
  /** Twirls the key to the city, taps you with it, and serves the papers. */
  "enemy/nightmayor": vary(slash, {
    weapon: { rz: whirl(-1, 80, 330), rx: [[330, -0.4], [430, 0.4, "in"], [560, 0.3]] },
    armR: { rx: [[250, -0.8], [320, -0.9], [HIT, 1.0, "in"], [560, 1.1]], rz: [[250, 0.3], [HIT, -0.35, "in"]] }, armL: { rx: [[330, 0.5], [450, -0.8, "in"], [600, -0.6]] },
    tail: { rx: [[250, -0.3], [HIT, 0.55], [600, 0.1]], rz: [[250, 0.2], [HIT, -0.2]] }, jaw: { rx: shake(440, 720, 0.18, 50) }, head: { rx: [[250, -0.2], [HIT, 0.1], [600, -0.25]] }, shot: { ...thrown(420, 1.2), rz: [[420, 0], [600, 0.8]] },
  }),
};
