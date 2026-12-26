import type * as THREE from "three";
import { ATTACKS, POUNCE } from "./attacks";

/**
 * How the 3D characters move. A model marks its moving parts with `<Joint name="…">` (kit.tsx); a clip says how far
 * each joint turns or shifts over time, on top of the pose the model was built in. Nothing here is a file to
 * download: every movement is a few numbers.
 *
 * Joints: `root` (the whole character, pivot at the feet), `torso`, `head`, `jaw`, `armL`/`armR` (with whatever the
 * hand holds), `legL`/`legR`, `tail`, `earL`/`earR`, `wingL`/`wingR`, `eye`, and extras a single model needs. A joint a
 * model doesn't have is skipped, so any clip can play on any character. The attacks are in attacks.ts.
 *
 * Models face +z, so `rx` above 0 tips something that points up forwards, and lifts a hanging arm backwards.
 */

/**
 * rx, ry, rz: turn (radians). px, py, pz: shift. s: grow (0.2 = 20% bigger). sy: stretch upwards; bodies get thinner as
 * they stretch. show: how far a hidden joint (a tongue, a flame) is out, 0 to 1.
 */
export type Channel = "rx" | "ry" | "rz" | "px" | "py" | "pz" | "s" | "sy" | "show";

/** Time in ms, value, and how to get there: "in" speeds up (a strike), "out" slows down; smooth both ways if left out. */
export type Key = [ms: number, value: number, ease?: "in" | "out"];

export interface Clip {
  ms: number;
  /** Stays in the last pose instead of returning to rest. */
  hold?: boolean;
  tracks: Record<string, Partial<Record<Channel, Key[]>>>;
}

/** One-shot movements every character shares. The names are the battle's animations (ActorAnim in combat.ts). */
const REACTIONS: Record<string, Clip> = {
  /** Knocked back with eyes shut, then shakes it off. */
  hurt: {
    ms: 520,
    tracks: {
      root: { rx: [[90, -0.3, "out"], [240, -0.2], [380, 0.06]], sy: [[90, -0.1, "out"], [240, 0.04]] },
      torso: { ry: [[90, 0.3, "out"], [300, -0.12]] },
      head: { rx: [[110, -0.35, "out"], [280, 0.15]], rz: [[110, 0.2, "out"], [240, -0.16], [360, 0.1]] },
      armL: { rx: [[110, -0.8, "out"], [320, -0.2]], rz: [[110, 0.5, "out"]] },
      armR: { rx: [[110, 0.4, "out"], [320, 0.1]], rz: [[110, -0.35, "out"]] },
      tail: { rx: [[110, -0.4, "out"], [320, 0.2]] },
      jaw: { rx: [[90, 0.4, "out"], [300, 0.1]] },
      eye: { sy: [[60, -0.88, "out"], [300, -0.88]] },
    },
  },
  /** Staggers, then falls over backwards. The page fades it out. */
  die: {
    ms: 800,
    hold: true,
    tracks: {
      root: { rx: [[140, -0.2, "out"], [280, -0.1], [620, -1.45, "in"], [700, -1.36], [800, -1.42]], py: [[620, 0.12], [800, 0.1]] },
      torso: { ry: [[140, 0.25], [300, -0.15]] },
      head: { rx: [[140, -0.3], [300, 0.3], [620, -0.25]], rz: [[300, 0.2], [620, 0.3]] },
      armL: { rx: [[300, -0.5], [620, -1.4]], rz: [[620, 0.5]] },
      armR: { rx: [[300, 0.2], [620, -0.5]] },
      legL: { rx: [[300, 0.1], [620, -0.5], [800, -0.2]] },
      legR: { rx: [[300, -0.1], [620, -0.3], [800, 0]] },
      eye: { sy: [[100, -0.88, "out"]] },
    },
  },
  /** Leans out of the way. */
  dodge: {
    ms: 500,
    tracks: {
      root: { rx: [[150, -0.45, "out"], [260, -0.4]], ry: [[150, -0.5, "out"], [260, -0.45]], sy: [[150, -0.08, "out"]] },
      head: { rx: [[150, 0.3, "out"], [260, 0.25]] },
      legL: { rx: [[150, -0.6, "out"], [260, -0.5]] },
      armL: { rx: [[150, -0.7, "out"], [260, -0.6]] },
      tail: { ry: [[150, 0.5, "out"], [320, -0.3]] },
    },
  },
  /** Takes a breath and perks up. */
  heal: {
    ms: 700,
    tracks: {
      root: { sy: [[160, -0.08], [360, 0.08, "out"], [520, -0.02]], py: [[160, 0], [340, 0.14, "out"], [500, 0, "in"]] },
      head: { rx: [[160, 0.15], [360, -0.25, "out"], [520, -0.1]] },
      armL: { rz: [[160, -0.1], [360, 0.9, "out"], [520, 0.6]] },
      tail: { ry: [[200, 0.4], [380, -0.4], [540, 0.3]] },
      earL: { rz: [[360, -0.2]] },
      earR: { rz: [[360, 0.2]] },
    },
  },
  /** Calls up a skill: gathers itself, then rises with arms raised. */
  cast: {
    ms: 700,
    tracks: {
      root: { sy: [[180, -0.14], [340, 0.1, "out"], [520, 0.03]], py: [[180, 0], [340, 0.12, "out"], [500, 0, "in"]] },
      torso: { rx: [[180, 0.18], [340, -0.15, "out"]] },
      head: { rx: [[180, 0.25], [340, -0.35, "out"], [520, -0.2]] },
      armL: { rx: [[180, 0.4], [340, -1.6, "out"], [540, -1.3]] },
      armR: { rx: [[180, 0.3], [340, -0.5, "out"], [540, -0.4]] },
      jaw: { rx: [[180, 0], [340, 0.7, "out"], [540, 0.5]] },
      wingL: { rz: [[180, -0.4], [340, 0.6, "out"]] },
      wingR: { rz: [[180, 0.4], [340, -0.6, "out"]] },
      orb: { py: [[180, -0.1], [360, 0.4, "out"]], s: [[360, 0.8]] },
      eye: { s: [[340, 0.2]] },
    },
  },
};

/** The clip a battle animation plays on this character (`file` as in registry.tsx), or null if it has none. */
export function clipFor(file: string, anim: string): Clip | null {
  const id = file.replace(/-twin$/, "");
  // A pet's skill is its own movement, whether the fight calls it an attack or a cast.
  if (anim === "attack" || (anim === "cast" && id.startsWith("pet/"))) return ATTACKS[id] ?? POUNCE;
  return REACTIONS[anim] ?? null;
}

/** Enemies hold their weapon in the left hand, which is nearest the camera; the monkey was made right-handed. */
export const isLeftHanded = (file: string) => file.startsWith("enemy/") && file !== "enemy/monkey";

/* ---------- joints ---------- */

type Sums = Record<Channel, number>;

interface Bone {
  o: THREE.Object3D;
  hidden: boolean;
  rest: { px: number; py: number; pz: number; rx: number; ry: number; rz: number };
  sums: Sums;
}

/** A character's joints by name. Eyes share one name, so a name can hold several. */
export type Rig = Map<string, Bone[]>;

const zero = (): Sums => ({ rx: 0, ry: 0, rz: 0, px: 0, py: 0, pz: 0, s: 0, sy: 0, show: 0 });

/** The same joint on the other side: "armL" for "armR", "legR0" for "legL0". Others stay as they are. */
const otherSide = (name: string) => name.replace(/([LR])(\d?)$/, (_, side: string, n: string) => (side === "L" ? "R" : "L") + n);

/** Finds the joints under `root`. Call it while the model is still in the pose it was built in. */
export function rigOf(root: THREE.Object3D): Rig {
  const rig: Rig = new Map();
  root.traverse((o) => {
    const name = o.userData.joint as string | undefined;
    if (!name) return;
    const { position: p, rotation: r } = o;
    const bone: Bone = { o, hidden: !!o.userData.hidden, rest: { px: p.x, py: p.y, pz: p.z, rx: r.x, ry: r.y, rz: r.z }, sums: zero() };
    rig.set(name, [...(rig.get(name) ?? []), bone]);
  });
  return rig;
}

function sample(keys: Key[], t: number, clip: Clip): number {
  let [t0, v0] = [0, 0];
  for (const [t1, v1, ease] of keys) {
    if (t < t1) {
      const k = (t - t0) / (t1 - t0);
      const e = ease === "in" ? k * k : ease === "out" ? 1 - (1 - k) ** 2 : k * k * (3 - 2 * k);
      return v0 + (v1 - v0) * e;
    }
    [t0, v0] = [t1, v1];
  }
  if (clip.hold || t0 >= clip.ms) return v0;
  const k = Math.min(1, (t - t0) / (clip.ms - t0));
  return v0 * (1 - k * k * (3 - 2 * k));
}

export interface Pose {
  /** Seconds, for the idle and walking loops. */
  time: number;
  /** 0 standing, 1 walking; in between while changing. */
  walk: number;
  /** Which way the character faces: 1 right, -1 left. */
  facing: 1 | -1;
  floating?: boolean;
  /** Shifts the loops, so characters don't breathe in step. */
  seed?: number;
  action?: { clip: Clip; ms: number } | null;
  /** Plays the action with left and right swapped: clips are made for a right-handed fighter. */
  mirror?: boolean;
}

/** Puts a character in its pose for this moment. */
export function applyPose(rig: Rig, { time, walk, facing, floating = false, seed = 0, action, mirror = false }: Pose): void {
  for (const bones of rig.values()) for (const b of bones) Object.assign(b.sums, zero());
  const add = (name: string, ch: Channel, v: number) => rig.get(name)?.forEach((b) => (b.sums[ch] += v));
  const t = time + seed * 1.7;
  const wave = (speed: number, phase = 0) => Math.sin(t * speed + phase);

  // Idle: breathing from the chest, the head a beat behind it, small shifts of weight, a blink now and then.
  const idle = 1 - walk;
  add("root", "sy", wave(2.4) * 0.014 * idle);
  add("root", "rz", wave(0.9) * 0.012 * idle);
  add("torso", "rx", wave(2.4, -0.4) * 0.028 * idle);
  add("torso", "ry", wave(0.8) * 0.05 * idle);
  add("head", "rx", wave(2.4, -1.1) * 0.035);
  add("head", "ry", wave(0.6, 1) * 0.1 * idle);
  add("head", "rz", wave(0.9, 2) * 0.03);
  add("armL", "rx", wave(2.4, -0.8) * 0.07 * idle);
  add("armR", "rx", wave(2.4, -0.9) * 0.05 * idle);
  add("weapon", "rx", wave(2.4, -1.5) * 0.05);
  add("book", "py", wave(2.4, -0.6) * 0.02);
  add("orb", "py", wave(2) * 0.06);
  add("tail", "ry", wave(1.7) * 0.22);
  add("tail", "rz", wave(2.6, 1) * 0.06);
  // Now and then: a sharp ear twitch, a tongue flick.
  const flick = Math.max(0, Math.sin((t % 4.3) * 14)) * ((t % 4.3) < 0.45 ? 1 : 0);
  add("earL", "rz", flick * 0.2);
  add("earR", "rz", -flick * 0.12);
  add("tongue", "pz", flick * 0.14);
  if (t % 3.4 < 0.13) add("eye", "sy", -0.88);
  const flap = wave(floating ? 13 : 3);
  add("wingL", "rz", flap * 0.35);
  add("wingR", "rz", -flap * 0.35);
  for (let i = 0; i < 4; i++) {
    add(`legL${i}`, "ry", wave(1.6, i * 1.9) * 0.05);
    add(`legR${i}`, "ry", wave(1.6, i * 1.9 + 1) * 0.05);
  }
  for (let i = 0; i < 8; i++) {
    // Tentacles, cilia, snakes for hair…
    add(`wave${i}`, "rx", wave(2.1, i * 1.3) * 0.11);
    add(`wave${i}`, "rz", wave(1.7, i * 2.1) * 0.09);
  }
  add("spin", "rz", t * 1.1);
  add("spinY", "ry", t * 2.2);
  add("rotor", "ry", t * 38);
  add("juggle", "rz", t * 3.4);
  add("hands", "rz", -Math.floor(t * 2) * (Math.PI / 6));
  add("lure", "rx", wave(1.5) * 0.12);
  add("bird", "py", wave(3) * 0.03);
  add("glitch", "px", flick * 0.12);
  if (floating) add("root", "py", wave(2) * 0.09);

  // Walking: legs and arms swing against each other, the body rises over each step. Two steps every 600 ms.
  if (walk > 0) {
    const step = (time * Math.PI * 2) / 0.6;
    const swing = Math.sin(step) * walk;
    add("legL", "rx", swing * 0.75);
    add("legR", "rx", -swing * 0.75);
    add("armL", "rx", -swing * 0.55);
    add("armR", "rx", swing * 0.22);
    add("torso", "ry", swing * 0.12);
    add("torso", "rx", 0.07 * walk);
    add("head", "ry", -swing * 0.08);
    add("root", "ry", 0.3 * walk);
    add("root", "rz", swing * 0.03);
    if (!floating) add("root", "py", Math.abs(Math.cos(step)) * 0.07 * walk);
  }

  if (action) {
    for (const [name, channels] of Object.entries(action.clip.tracks)) {
      const joint = mirror ? otherSide(name) : name;
      if (!rig.has(joint)) continue;
      for (const [ch, keys] of Object.entries(channels) as [Channel, Key[]][]) {
        // In the mirror, turns to the side go the other way. The root is turned towards the opponent below instead.
        const flip = mirror && name !== "root" && (ch === "ry" || ch === "rz" || ch === "px") ? -1 : 1;
        add(joint, ch, sample(keys, action.ms, action.clip) * flip);
      }
    }
  }

  for (const [name, bones] of rig) {
    // Clips turn the whole body towards the opponent, whichever side that is.
    const side = name === "root" ? facing : 1;
    for (const { o, hidden, rest, sums } of bones) {
      o.position.set(rest.px + sums.px, rest.py + sums.py, rest.pz + sums.pz);
      o.rotation.set(rest.rx + sums.rx, rest.ry + sums.ry * side, rest.rz + sums.rz);
      if (hidden) {
        const v = Math.min(1, sums.show);
        o.visible = v > 0.02;
        const across = Math.max(0.001, Math.min(1, v * 3));
        o.scale.set(across, across, Math.max(0.001, v));
      } else {
        const s = Math.max(0.001, 1 + sums.s);
        const y = Math.max(0.1, 1 + sums.sy);
        const xz = name === "eye" ? s : s / Math.sqrt(y);
        o.scale.set(xz, s * y, xz);
      }
    }
  }
}
