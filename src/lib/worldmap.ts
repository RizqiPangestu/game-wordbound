/**
 * World map layout. Lands are spread around a globe by their step on the journey (roughly west to
 * east) with random latitude and jitter, so every run gets a different map. Works for any number of
 * lands and steps: spacing shrinks as more are added.
 */

export type Rand = () => number;

export function seededRandom(seed: number): Rand {
  let s = seed >>> 0 || 1;
  return () => {
    // mulberry32
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A point on the globe in degrees. */
export interface GeoPoint {
  lat: number;
  lon: number;
}

export interface Island {
  center: GeoPoint;
  /** Outline in degrees. */
  outline: GeoPoint[];
}

/** Blobby coastline: a circle whose radius wobbles with a few random waves. */
function blob(center: GeoPoint, radius: number, rand: Rand, points = 28): GeoPoint[] {
  const waves = [2, 3, 5].map((k) => ({ k, amp: 0.08 + rand() * 0.14, phase: rand() * Math.PI * 2 }));
  const out: GeoPoint[] = [];
  const lonScale = 1 / Math.max(0.35, Math.cos((center.lat * Math.PI) / 180));
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const r = radius * (1 + waves.reduce((sum, w) => sum + w.amp * Math.sin(w.k * a + w.phase), 0));
    out.push({ lat: center.lat + Math.sin(a) * r, lon: center.lon + Math.cos(a) * r * lonScale });
  }
  return out;
}

export interface WorldLayout {
  lands: Island[];
  /** Small uncharted islands for decoration. */
  decor: Island[];
  clouds: Island[];
}

/**
 * `steps[i]` is land i's step on the journey. Steps go west to east around most of the globe, leaving open sea
 * between the last and the first; lands on the same step (a side road next to the main one) sit above and below each other.
 */
export function layoutWorld(steps: number[], seed: number): WorldLayout {
  const rand = seededRandom(seed);
  const count = Math.max(...steps, 0) + 1;
  // A wide stretch of open sea between the last step and the first, so the road doesn't look like a ring.
  const spacing = 360 / (count + 1.5);
  const startLon = rand() * 360 - 180;
  const radius = Math.min(14, spacing * 0.32);
  const lands: Island[] = new Array(steps.length);
  let lat = (rand() - 0.5) * 50;
  for (let step = 0; step < count; step++) {
    const here = steps.map((s, i) => (s === step ? i : -1)).filter((i) => i >= 0);
    // Neighbouring steps sit at different heights so the route zig-zags; side roads split around that height.
    lat = Math.max(-40, Math.min(40, lat + (rand() < 0.5 ? -1 : 1) * (14 + rand() * 18)));
    if (Math.abs(lat) >= 40) lat *= 0.5;
    if (here.length > 1) lat *= 0.4;
    const lon = startLon + step * spacing + (rand() - 0.5) * spacing * 0.25;
    here.forEach((i, k) => {
      const spread = here.length > 1 ? (k / (here.length - 1) - 0.5) * 50 : 0;
      const center = { lat: lat + spread, lon: lon + (rand() - 0.5) * spacing * 0.15 };
      lands[i] = { center, outline: blob(center, radius * (0.9 + rand() * 0.25), rand) };
    });
  }

  const far = (p: GeoPoint, min: number) => lands.every((l) => angularDistance(l.center, p) > min);
  const decor: Island[] = [];
  for (let tries = 0; decor.length < 12 && tries < 200; tries++) {
    const center = { lat: (rand() - 0.5) * 140, lon: rand() * 360 - 180 };
    if (!far(center, radius * 1.9)) continue;
    decor.push({ center, outline: blob(center, 3 + rand() * 7, rand, 20) });
  }
  const clouds: Island[] = [];
  for (let i = 0; i < 9; i++) {
    const center = { lat: (rand() - 0.5) * 120, lon: rand() * 360 - 180 };
    clouds.push({ center, outline: blob(center, 3 + rand() * 4, rand, 16) });
  }
  return { lands, decor, clouds };
}

const rad = (d: number) => (d * Math.PI) / 180;

export function angularDistance(a: GeoPoint, b: GeoPoint) {
  const cos =
    Math.sin(rad(a.lat)) * Math.sin(rad(b.lat)) +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.cos(rad(a.lon - b.lon));
  return (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;
}

export interface Projected {
  x: number;
  y: number;
  /** > 0 when the point faces the viewer; 1 at the centre of the disc. */
  depth: number;
}

/** Orthographic projection onto a unit disc, looking at `view`. Hidden points are pushed to the rim. */
export function project(p: GeoPoint, view: GeoPoint): Projected {
  const phi = rad(p.lat);
  const dl = rad(p.lon - view.lon);
  const phi0 = rad(view.lat);
  const depth = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(dl);
  let x = Math.cos(phi) * Math.sin(dl);
  let y = Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(dl);
  if (depth < 0) {
    const len = Math.hypot(x, y) || 1;
    x /= len;
    y /= len;
  }
  return { x, y: -y, depth };
}

/** Points along the shortest path between two places, for drawing routes. */
export function greatCircle(a: GeoPoint, b: GeoPoint, steps = 24): GeoPoint[] {
  const toVec = (p: GeoPoint) => [
    Math.cos(rad(p.lat)) * Math.cos(rad(p.lon)),
    Math.cos(rad(p.lat)) * Math.sin(rad(p.lon)),
    Math.sin(rad(p.lat)),
  ];
  const va = toVec(a);
  const vb = toVec(b);
  const omega = Math.acos(Math.max(-1, Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2])));
  const out: GeoPoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const s = Math.sin(omega) || 1;
    const k1 = Math.sin((1 - t) * omega) / s;
    const k2 = Math.sin(t * omega) / s;
    const v = [0, 1, 2].map((j) => va[j] * k1 + vb[j] * k2);
    out.push({
      lat: (Math.atan2(v[2], Math.hypot(v[0], v[1])) * 180) / Math.PI,
      lon: (Math.atan2(v[1], v[0]) * 180) / Math.PI,
    });
  }
  return out;
}
