import { Outlines, RoundedBox } from "@react-three/drei";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import * as THREE from "three";

/**
 * The kit every 3D model is built from: simple shapes with cartoon (toon) shading in three flat bands and a dark
 * ink outline, so the 3D art keeps the hand-drawn feel of the 2D game.
 *
 * Models stand on y = 0, face the camera (+z) and are about 2 units tall. The stage turns them towards their
 * side of the battle and fits them into the picture.
 */

export const INK = "#2b1d14";

/**
 * Ink outline width in pixels, the same on every model however big it is drawn: a 512-pixel picture gets lines
 * about as thick as the 2D drawings had. A live scene in a small canvas sets a thinner one.
 * (drei's Outlines takes pixels when `screenspace` is off, in the version used here.)
 */
export const InkWidth = createContext(8);

/** Set by `Detailed`: outlines are drawn for the whole joint at once (merge.ts), so shapes only say how wide theirs is. */
export const Joining = createContext(false);

let gradient: THREE.DataTexture | null = null;

/** The light steps of toon shading: shadow, mid and lit. Made once and shared. */
export function toonGradient(): THREE.DataTexture {
  if (gradient) return gradient;
  const steps = new Uint8Array([120, 200, 255]);
  const data = new Uint8Array(steps.length * 4);
  steps.forEach((v, i) => data.set([v, v, v, 255], i * 4));
  gradient = new THREE.DataTexture(data, steps.length, 1, THREE.RGBAFormat);
  gradient.minFilter = THREE.NearestFilter;
  gradient.magFilter = THREE.NearestFilter;
  gradient.generateMipmaps = false;
  gradient.needsUpdate = true;
  return gradient;
}

export type V3 = [number, number, number];

interface Common {
  color: string;
  p?: V3;
  rot?: V3;
  /** A number scales evenly; three numbers stretch it into an oval, a slab… */
  s?: number | V3;
  /** Ink outline: false for none, or a share of the normal width (0.5 for fine detail). */
  line?: boolean | number;
  /** Glows: not shaded by the light (eyes, fire, magic). */
  glow?: boolean;
  opacity?: number;
}

function useLine(line: boolean | number | undefined): { width: number; userData?: { ink: { line: number } } } {
  const ink = useContext(InkWidth);
  const joining = useContext(Joining);
  const share = line === undefined || line === true ? 1 : line === false ? 0 : line;
  return joining ? { width: 0, userData: { ink: { line: share } } } : { width: ink * share };
}

export function Toon({ color, glow, opacity }: { color: string; glow?: boolean; opacity?: number }) {
  const transparent = opacity !== undefined && opacity < 1;
  return glow ? (
    <meshBasicMaterial color={color} transparent={transparent} opacity={opacity ?? 1} toneMapped={false} />
  ) : (
    <meshToonMaterial color={color} gradientMap={toonGradient()} transparent={transparent} opacity={opacity ?? 1} />
  );
}

function Shape({ color, p, rot, s, line, glow, opacity, children }: Common & { children: ReactNode }) {
  const { width, userData } = useLine(line);
  return (
    <mesh position={p} rotation={rot} scale={s} userData={userData}>
      {children}
      <Toon color={color} glow={glow} opacity={opacity} />
      {width > 0 && <Outlines thickness={width} color={INK} />}
    </mesh>
  );
}

/** A sphere; stretch it with `s` for eggs, bellies and blobs. */
export const Ball = ({ r = 0.5, seg = 24, ...c }: Common & { r?: number; seg?: number }) => (
  <Shape {...c}>
    <sphereGeometry args={[r, seg, Math.round(seg * 0.75)]} />
  </Shape>
);

/** A pill: arms, legs, bodies. `len` is the straight part, along y. */
export const Capsule = ({ r = 0.2, len = 0.6, ...c }: Common & { r?: number; len?: number }) => (
  <Shape {...c}>
    <capsuleGeometry args={[r, len, 6, 16]} />
  </Shape>
);

/** A box with rounded edges. */
export function Box({ size = [1, 1, 1], round = 0.06, ...c }: Common & { size?: V3; round?: number }) {
  const { width, userData } = useLine(c.line);
  return (
    <RoundedBox args={size} radius={Math.min(round, ...size.map((v) => v / 2 - 0.001))} smoothness={3} position={c.p} rotation={c.rot} scale={c.s} userData={userData}>
      <Toon color={c.color} glow={c.glow} opacity={c.opacity} />
      {width > 0 && <Outlines thickness={width} color={INK} />}
    </RoundedBox>
  );
}

/** A cone along y, point up: ears, horns, hats, spikes, teeth. */
export const Cone = ({ r = 0.2, h = 0.5, seg = 16, ...c }: Common & { r?: number; h?: number; seg?: number }) => (
  <Shape {...c}>
    <coneGeometry args={[r, h, seg]} />
  </Shape>
);

/** A cylinder along y; different top and bottom radii make a cup or a trunk. */
export const Cyl = ({ top = 0.2, bottom, h = 0.5, seg = 20, ...c }: Common & { top?: number; bottom?: number; h?: number; seg?: number }) => (
  <Shape {...c}>
    <cylinderGeometry args={[top, bottom ?? top, h, seg]} />
  </Shape>
);

/** A ring around z: belts, halos, rims. `arc` < 2π for part of a ring. */
export const Ring = ({ r = 0.4, tube = 0.06, arc = Math.PI * 2, ...c }: Common & { r?: number; tube?: number; arc?: number }) => (
  <Shape {...c}>
    <torusGeometry args={[r, tube, 10, 32, arc]} />
  </Shape>
);

/** A tube along a smooth curve through points: tails, snakes, vines, tentacles. `taper` thins it towards the end. */
export function Tube({ points, r = 0.1, taper = 0, closed = false, ...c }: Common & { points: V3[]; r?: number; taper?: number; closed?: boolean }) {
  const key = JSON.stringify(points);
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3((JSON.parse(key) as V3[]).map((v) => new THREE.Vector3(...v)), closed);
    const tubular = Math.max(24, points.length * 12);
    const radial = 12;
    const g = new THREE.TubeGeometry(curve, tubular, r, radial, closed);
    if (taper > 0) {
      // Pull each ring towards the curve, more towards the end.
      const pos = g.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i <= tubular; i++) {
        const centre = curve.getPointAt(i / tubular);
        const k = 1 - taper * (i / tubular);
        for (let j = 0; j <= radial; j++) {
          const idx = i * (radial + 1) + j;
          v.fromBufferAttribute(pos, idx).sub(centre).multiplyScalar(k).add(centre);
          pos.setXYZ(idx, v.x, v.y, v.z);
        }
      }
      g.computeVertexNormals();
    }
    return g;
  }, [key, points.length, r, taper, closed]);
  return (
    <Shape {...c}>
      <primitive object={geometry} attach="geometry" />
    </Shape>
  );
}

/** A flat shape from a 2D outline, given thickness: leaves, feathers, flames, wings, blades. In the x/y plane. */
export function Flat({ outline, depth = 0.06, ...c }: Common & { outline: [number, number][]; depth?: number }) {
  const key = JSON.stringify(outline);
  const geometry = useMemo(() => {
    const shape = new THREE.Shape((JSON.parse(key) as [number, number][]).map(([x, y]) => new THREE.Vector2(x, y)));
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: depth * 0.4, bevelThickness: depth * 0.4, bevelSegments: 2 });
    g.translate(0, 0, -depth / 2);
    return g;
  }, [key, depth]);
  return (
    <Shape {...c}>
      <primitive object={geometry} attach="geometry" />
    </Shape>
  );
}

/**
 * A round body made by spinning a side outline (x = radius, y = height) around y: vases, bells, cakes, bottles.
 * `smooth` runs a curve through the outline's points instead of straight lines.
 */
export function Lathe({ outline, seg = 28, smooth = false, ...c }: Common & { outline: [number, number][]; seg?: number; smooth?: boolean }) {
  const key = JSON.stringify(outline);
  const geometry = useMemo(() => {
    const points = (JSON.parse(key) as [number, number][]).map(([x, y]) => new THREE.Vector2(x, y));
    const line = smooth ? new THREE.SplineCurve(points).getPoints(points.length * 4).map((v) => v.setX(Math.max(0, v.x))) : points;
    return new THREE.LatheGeometry(line, seg);
  }, [key, seg, smooth]);
  return (
    <Shape {...c}>
      <primitive object={geometry} attach="geometry" />
    </Shape>
  );
}

const ORIGIN: V3 = [0, 0, 0];
const EYE_JOINT = { joint: "eye" };

/**
 * A cartoon eye: white ball, dark pupil and a shine. `look` turns the pupil ([x, y], -1..1). `angry` adds a
 * slanted brow: 1 for a left eye (slants down towards the nose), -1 for a right eye. `glow` makes it a glowing
 * iris instead of a white eye.
 */
export function Eye({ p, r = 0.12, look = [0, 0], angry = 0, glow, pupil = INK }: { p: V3; r?: number; look?: [number, number]; angry?: number; glow?: string; pupil?: string }) {
  const [lx, ly] = look;
  const front: V3 = [lx * r * 0.35, ly * r * 0.35, r * 0.78];
  return (
    <group position={p} userData={EYE_JOINT}>
      <Ball r={r} color={glow ?? "#ffffff"} glow={!!glow} line={0.7} />
      {!glow && <Ball r={r * 0.55} p={front} s={[1, 1, 0.5]} color={pupil} line={false} glow />}
      <Ball r={r * 0.2} p={[front[0] - r * 0.22, front[1] + r * 0.25, r * 0.98]} color="#ffffff" line={false} glow />
      {angry !== 0 && <Box size={[r * 2.2, r * 0.42, r * 0.5]} p={[0, r * 1.25, r * 0.55]} rot={[0, 0, 0.45 * angry]} color={INK} line={false} round={0.02} />}
    </group>
  );
}

/** A group with position/rotation/scale, for limbs that turn together. */
export function G({ p, rot, s, children }: { p?: V3; rot?: V3; s?: number | V3; children: ReactNode }) {
  return (
    <group position={p} rotation={rot} scale={s}>
      {children}
    </group>
  );
}

/**
 * A part that moves: everything inside turns around `at` (a shoulder, a neck, a jaw hinge) when motion.ts animates
 * `name`. The parts inside keep the same coordinates as outside it, and joints can sit inside joints. `hidden` parts,
 * such as a frog's tongue, only show while a movement brings them out.
 */
export function Joint({ name, at = ORIGIN, hidden = false, children }: { name: string; at?: V3; hidden?: boolean; children: ReactNode }) {
  return (
    <group position={at} scale={hidden ? 0.001 : 1} visible={!hidden} userData={{ joint: name, hidden }}>
      <group position={[-at[0], -at[1], -at[2]]}>{children}</group>
    </group>
  );
}

/** The left or right joint name for a `Pair` side: `sided("arm", 1)` is "armL". */
export const sided = (name: string, side: 1 | -1) => `${name}${side === 1 ? "L" : "R"}`;

/** Builds a pair, mirrored left and right: `side` is 1 for the model's left (+x) and -1 for its right. */
export function Pair({ children }: { children: (side: 1 | -1) => ReactNode }) {
  return (
    <>
      {children(1)}
      {children(-1)}
    </>
  );
}
