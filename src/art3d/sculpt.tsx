import { useMemo } from "react";
import * as THREE from "three";
import { toonGradient, type V3 } from "./kit";

/**
 * Bodies sculpted like clay: lumps that melt into each other (`ball`, `limb`, `loop`) and paint for the markings
 * (`paint`). The result is one smooth skin, made in the browser when the character first appears, so a head with a
 * muzzle, cheeks and brows costs no download.
 *
 * Works on distances: every lump can say how far a point is from it. The skin is where the melted distance is zero;
 * it is found on a grid ("surface nets"), then each point is moved exactly onto it.
 */

export type Lump =
  | { t: "ball"; p: V3; r: V3; rot?: V3; c?: string; k?: number }
  | { t: "limb"; a: V3; b: V3; ra: number; rb: number; c?: string; k?: number }
  | { t: "loop"; p: V3; r: number; tube: number; c?: string; k?: number }
  | { t: "cut"; y: number }
  | { t: "paint"; p: V3; r: V3; rot?: V3; c: string };

interface Opt {
  /** Its own colour. */
  c?: string;
  /** How far it melts into what came before. */
  k?: number;
  rot?: V3;
}

const v3 = (r: number | V3): V3 => (typeof r === "number" ? [r, r, r] : r);
/** An egg. */
export const ball = (p: V3, r: number | V3, o: Opt = {}): Lump => ({ t: "ball", p, r: v3(r), ...o });
/** From a to b, with its own thickness at each end: limbs, muzzles, tufts of fur (rb near 0). */
export const limb = (a: V3, b: V3, ra: number, rb: number, o: Omit<Opt, "rot"> = {}): Lump => ({ t: "limb", a, b, ra, rb, ...o });
/** A lying ring: collars, cuffs, scarves. */
export const loop = (p: V3, r: number, tube: number, o: Omit<Opt, "rot"> = {}): Lump => ({ t: "loop", p, r, tube, ...o });
/** Colours the skin inside this egg, without changing its shape. Later paint covers earlier paint. */
export const paint = (p: V3, r: number | V3, c: string, rot?: V3): Lump => ({ t: "paint", p, r: v3(r), c, rot });

/** Slices everything below this height off flat. */
export const cut = (y: number): Lump => ({ t: "cut", y });

const flip = ([x, y, z]: V3): V3 => [-x, y, z];
const mirror = (l: Lump): Lump => {
  if (l.t === "cut") return l;
  if (l.t === "limb") return { ...l, a: flip(l.a), b: flip(l.b) };
  if (l.t === "loop") return { ...l, p: flip(l.p) };
  return { ...l, p: flip(l.p), rot: l.rot && [l.rot[0], -l.rot[1], -l.rot[2]] };
};
/** The same lumps on both sides. */
export const both = (...lumps: Lump[]): Lump[] => lumps.flatMap((l) => [l, mirror(l)]);

/** The part itself, and the copy its ink outline is drawn from. */
interface Skin {
  body: THREE.BufferGeometry;
  ink: THREE.BufferGeometry;
}

type Dist = (x: number, y: number, z: number) => number;

function egg(p: V3, r: V3, rot?: V3): Dist {
  const m = rot && new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rot)).elements;
  const [px, py, pz] = p;
  const [a, b, c] = r;
  const small = Math.min(a, b, c);
  return (x, y, z) => {
    x -= px; y -= py; z -= pz;
    if (m) {
      const u = m[0] * x + m[1] * y + m[2] * z;
      const v = m[4] * x + m[5] * y + m[6] * z;
      z = m[8] * x + m[9] * y + m[10] * z;
      x = u; y = v;
    }
    const k0 = Math.sqrt((x / a) ** 2 + (y / b) ** 2 + (z / c) ** 2);
    const k1 = Math.sqrt((x / (a * a)) ** 2 + (y / (b * b)) ** 2 + (z / (c * c)) ** 2);
    return k1 < 1e-6 ? -small : (k0 * (k0 - 1)) / k1;
  };
}

function distance(l: Exclude<Lump, { t: "cut" }>): Dist {
  if (l.t === "limb") {
    const [ax, ay, az] = l.a;
    const bx = l.b[0] - ax, by = l.b[1] - ay, bz = l.b[2] - az;
    const len = bx * bx + by * by + bz * bz || 1e-9;
    return (x, y, z) => {
      x -= ax; y -= ay; z -= az;
      const h = Math.min(1, Math.max(0, (x * bx + y * by + z * bz) / len));
      return Math.hypot(x - bx * h, y - by * h, z - bz * h) - (l.ra + (l.rb - l.ra) * h);
    };
  }
  if (l.t === "loop") return (x, y, z) => Math.hypot(Math.hypot(x - l.p[0], z - l.p[2]) - l.r, y - l.p[1]) - l.tube;
  return egg(l.p, l.r, l.rot);
}

const reach = (l: Exclude<Lump, { t: "cut" }>): [V3, V3] => {
  if (l.t === "limb") {
    const at = (f: (...n: number[]) => number, s: number): V3 => [0, 1, 2].map((i) => f(l.a[i] + s * l.ra, l.b[i] + s * l.rb)) as V3;
    return [at(Math.min, -1), at(Math.max, 1)];
  }
  const [rx, ry, rz] = l.t === "loop" ? [l.r + l.tube, l.tube, l.r + l.tube] : l.rot ? v3(Math.max(...l.r)) : l.r;
  return [[l.p[0] - rx, l.p[1] - ry, l.p[2] - rz], [l.p[0] + rx, l.p[1] + ry, l.p[2] + rz]];
};

const MELT = 0.06;
/** How far around a point to look for a fold. */
const FOLD = 0.07;

function build(shape: Lump[], base: string, cell: number): Skin {
  const solid = shape.filter((l) => l.t !== "paint" && l.t !== "cut").map((l) => ({ d: distance(l), k: l.k ?? MELT, c: new THREE.Color(l.c ?? base) }));
  const paints = shape.flatMap((l) => (l.t === "paint" ? [{ d: distance(l), c: new THREE.Color(l.c) }] : []));
  const bottom = Math.max(-1e3, ...shape.map((l) => (l.t === "cut" ? l.y : -1e3)));
  /** Distance to the skin, measured with some of the lumps only. */
  const skin = (lumps: typeof solid, x: number, y: number, z: number) => {
    let d = 1e3;
    for (const s of lumps) {
      const e = s.d(x, y, z);
      const h = Math.max(s.k - Math.abs(d - e), 0) / s.k;
      d = Math.min(d, e) - h * h * s.k * 0.25;
    }
    return Math.max(d, bottom - y);
  };

  const lo: V3 = [1e3, 1e3, 1e3];
  const hi: V3 = [-1e3, -1e3, -1e3];
  for (const l of shape) {
    if (l.t === "paint" || l.t === "cut") continue;
    const [a, b] = reach(l);
    for (let i = 0; i < 3; i++) {
      lo[i] = Math.min(lo[i], a[i] - cell * 2.5);
      hi[i] = Math.max(hi[i], b[i] + cell * 2.5);
    }
  }
  const [nx, ny, nz] = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / cell) + 1);
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  const grid = new Float32Array(nx * ny * nz).fill(1);
  // Space is handled in blocks. Most are nowhere near the skin and are skipped; the others only look at the lumps near them.
  const B = 6;
  const half = (B / 2) * cell;
  const far = half * Math.sqrt(3) * 1.5;
  const [bx, by] = [Math.ceil(nx / B), Math.ceil(ny / B)];
  const near: (typeof solid)[] = [];
  for (let k = 0; k < nz; k += B) {
    for (let j = 0; j < ny; j += B) {
      for (let i = 0; i < nx; i += B) {
        const [x, y, z] = [lo[0] + i * cell + half, lo[1] + j * cell + half, lo[2] + k * cell + half];
        const lumps = solid.filter((l) => l.d(x, y, z) < far + l.k + FOLD);
        near[i / B + bx * (j / B + by * (k / B))] = lumps;
        if (!lumps.length) continue;
        const middle = skin(solid, x, y, z);
        const skip = Math.abs(middle) > far * 1.3;
        for (let c = k; c < Math.min(nz, k + B); c++) {
          for (let b = j; b < Math.min(ny, j + B); b++) {
            for (let a = i; a < Math.min(nx, i + B); a++) grid[at(a, b, c)] = skip ? middle : skin(lumps, lo[0] + a * cell, lo[1] + b * cell, lo[2] + c * cell);
          }
        }
      }
    }
  }

  // One point in every grid cell the skin passes through…
  const index = new Int32Array(grid.length).fill(-1);
  const pos: number[] = [];
  /** The lumps near each point. */
  const nearby: (typeof solid)[] = [];
  const corner = [0, 1, nx, nx + 1, nx * ny, nx * ny + 1, nx * ny + nx, nx * ny + nx + 1];
  const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const o = at(i, j, k);
        let [x, y, z, n] = [0, 0, 0, 0];
        for (const [a, b] of edges) {
          const da = grid[o + corner[a]];
          const db = grid[o + corner[b]];
          if (da < 0 === db < 0) continue;
          const t = da / (da - db);
          x += (a & 1) + ((b & 1) - (a & 1)) * t;
          y += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t;
          z += (a >> 2) + ((b >> 2) - (a >> 2)) * t;
          n++;
        }
        if (!n) continue;
        index[o] = pos.length / 3;
        nearby.push(near[Math.floor(i / B) + bx * (Math.floor(j / B) + by * Math.floor(k / B))]);
        pos.push(lo[0] + (i + x / n) * cell, lo[1] + (j + y / n) * cell, lo[2] + (k + z / n) * cell);
      }
    }
  }
  // …and a small square wherever a grid line goes through it.
  const faces: number[] = [];
  const step = [1, nx, nx * ny];
  for (let k = 1; k < nz - 1; k++) {
    for (let j = 1; j < ny - 1; j++) {
      for (let i = 1; i < nx - 1; i++) {
        const o = at(i, j, k);
        const inside = grid[o] < 0;
        for (let e = 0; e < 3; e++) {
          if (inside === grid[o + step[e]] < 0) continue;
          const u = step[(e + 1) % 3];
          const v = step[(e + 2) % 3];
          const [a, b, c, d] = [index[o], index[o - u], index[o - u - v], index[o - v]];
          if (inside) faces.push(a, b, c, a, c, d);
          else faces.push(a, c, b, a, d, c);
        }
      }
    }
  }

  // Exact place, and the way it faces.
  const normal: number[] = [];
  const e = 0.004;
  for (let i = 0; i < pos.length; i += 3) {
    let [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]];
    const lumps = nearby[i / 3];
    const d = skin(lumps, x, y, z);
    let gx = skin(lumps, x + e, y, z) - d;
    let gy = skin(lumps, x, y + e, z) - d;
    let gz = skin(lumps, x, y, z + e) - d;
    const g = Math.hypot(gx, gy, gz) || 1;
    gx /= g; gy /= g; gz /= g;
    const by = Math.max(-cell, Math.min(cell, d));
    x -= gx * by; y -= gy * by; z -= gz * by;
    pos[i] = x; pos[i + 1] = y; pos[i + 2] = z;
    normal.push(gx, gy, gz);
  }

  // In folds the ink would poke through the skin as black cracks, so there its copy lies deeper.
  const sunk = pos.slice();
  for (let i = 0; i < pos.length; i += 3) {
    const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]];
    const open = skin(nearby[i / 3], x + normal[i] * FOLD, y + normal[i + 1] * FOLD, z + normal[i + 2] * FOLD) / FOLD;
    const deep = Math.min(1, Math.max(0, (0.85 - open) / 0.3)) * 0.04;
    for (let n = 0; n < 3; n++) sunk[i + n] -= normal[i + n] * deep;
  }
  const ink = new THREE.BufferGeometry();
  ink.setAttribute("position", new THREE.Float32BufferAttribute(sunk, 3));
  ink.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  ink.setIndex(faces);

  const color: number[] = [];
  const c = new THREE.Color();
  const colour = (i: number) => {
    const [x, y, z] = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]];
    let near = 1e3;
    for (const l of nearby[i]) {
      const d = l.d(x, y, z);
      if (d < near) {
        near = d;
        c.copy(l.c);
      }
    }
    for (const p of paints) if (p.d(x, y, z) < 0) c.copy(p.c);
    color.push(c.r, c.g, c.b);
  };
  for (let i = 0; i < pos.length / 3; i++) colour(i);

  // Where two colours meet, the triangles are cut smaller, so the edge looks drawn and not airbrushed.
  let tris = faces;
  for (let pass = 0; pass < 2; pass++) {
    const next: number[] = [];
    const halves = new Map<number, number>();
    const differ = (a: number, b: number) => color[a * 3] !== color[b * 3] || color[a * 3 + 1] !== color[b * 3 + 1] || color[a * 3 + 2] !== color[b * 3 + 2];
    const half = (a: number, b: number) => {
      const id = Math.min(a, b) * 1e6 + Math.max(a, b);
      let m = halves.get(id);
      if (m === undefined) {
        m = pos.length / 3;
        halves.set(id, m);
        for (let n = 0; n < 3; n++) {
          pos.push((pos[a * 3 + n] + pos[b * 3 + n]) / 2);
          normal.push((normal[a * 3 + n] + normal[b * 3 + n]) / 2);
        }
        nearby.push(nearby[a]);
        colour(m);
      }
      return m;
    };
    for (let i = 0; i < tris.length; i += 3) {
      const [a, b, d] = [tris[i], tris[i + 1], tris[i + 2]];
      if (differ(a, b) || differ(b, d)) {
        const [ab, bd, da] = [half(a, b), half(b, d), half(d, a)];
        next.push(a, ab, da, ab, b, bd, da, bd, d, ab, bd, da);
      } else next.push(a, b, d);
    }
    tris = next;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(color, 3));
  geometry.setIndex(tris);
  return { body: geometry, ink };
}

/** Finished skins, so a hero who returns for the next fight isn't sculpted again. */
const made = new Map<string, Skin>();

function sculpted(shape: Lump[], color: string, cell: number) {
  const key = JSON.stringify([shape, color, cell]);
  let g = made.get(key);
  if (!g) made.set(key, (g = build(shape, color, cell)));
  return g;
}

/**
 * A sculpted part, inside `Detailed` (which draws its outline). `cell` is the size of its smallest detail: smaller is finer,
 * and slower to make.
 */
export function Sculpt({ shape, color, cell = 0.042, p, rot, s, line = 1 }: { shape: Lump[]; color: string; cell?: number; p?: V3; rot?: V3; s?: number | V3; line?: number }) {
  const skin = useMemo(() => sculpted(shape, color, cell), [shape, color, cell]);
  const userData = useMemo(() => ({ ink: { line, from: skin.ink } }), [line, skin]);
  return (
    <mesh position={p} rotation={rot} scale={s} userData={userData}>
      <primitive object={skin.body} attach="geometry" />
      <meshToonMaterial vertexColors gradientMap={toonGradient()} />
    </mesh>
  );
}
