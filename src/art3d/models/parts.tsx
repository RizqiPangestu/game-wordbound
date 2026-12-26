import { useMemo, type ReactNode } from "react";
import * as THREE from "three";
import { Ball, Capsule, Cone, Cyl, Eye, Flat, G, INK, Joint, Pair, Ring, Tube, sided, type V3 } from "../kit";

/**
 * Ready-made body parts for the enemies, with their joints already in place. An enemy's weapon goes in its left hand
 * (side 1): enemies are turned to the left, so that is the hand nearest the camera.
 */

type Outline = [number, number][];

/** Everything above the hips. */
export const Torso = ({ y = 0.4, z = 0, children }: { y?: number; z?: number; children: ReactNode }) => <Joint name="torso" at={[0, y, z]}>{children}</Joint>;
/** Everything above the neck, which is at `at`. */
export const Head = ({ at, children }: { at: V3; children: ReactNode }) => <Joint name="head" at={at}>{children}</Joint>;

/** Two legs from the hips at height `y` down to the ground. */
export function Legs({ x = 0.18, y = 0.36, z = 0, r = 0.12, color, foot }: { x?: number; y?: number; z?: number; r?: number; color: string; foot?: string }) {
  return (
    <Pair>
      {(s) => (
        <Joint name={sided("leg", s)} at={[s * x, y, z]}>
          <Capsule r={r} len={Math.max(0.01, y - 2 * r + 0.06)} p={[s * x, y / 2 + 0.03, z]} color={color} />
          {foot && <Ball r={r * 1.2} s={[1, 0.6, 1.5]} p={[s * x, r * 0.6, z + r * 0.6]} color={foot} />}
        </Joint>
      )}
    </Pair>
  );
}

/** Four legs; opposite corners move together. */
export function Paws({ x = 0.28, y = 0.4, front = 0.4, back = -0.4, r = 0.11, color, foot }: { x?: number; y?: number; front?: number; back?: number; r?: number; color: string; foot?: string }) {
  return (
    <Pair>
      {(s) =>
        [front, back].map((z, i) => (
          <Joint key={i} name={sided("leg", i ? (s === 1 ? -1 : 1) : s)} at={[s * x, y, z]}>
            <Capsule r={r} len={Math.max(0.01, y - 2 * r + 0.06)} p={[s * x, y / 2 + 0.03, z]} color={color} />
            {foot && <Ball r={r * 1.15} s={[1, 0.6, 1.4]} p={[s * x, r * 0.55, z + r * 0.5]} color={foot} />}
          </Joint>
        ))
      }
    </Pair>
  );
}

/**
 * An arm hanging from the shoulder `at`, turned by `pose` (rx below 0 lifts it forwards, rz towards its own side lifts
 * it sideways). `children` are held in the hand: they are placed from the hand, upright, whatever the pose.
 */
export function Arm({ side, at, len = 0.36, r = 0.1, pose = [0, 0, side * 0.4], color, hand = color, handR = r * 1.25, name = "arm", children }: {
  side: 1 | -1; at: V3; len?: number; r?: number; pose?: V3; color: string; hand?: string; handR?: number; name?: string; children?: ReactNode;
}) {
  const [x, y, z] = pose;
  const upright = useMemo(() => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z)).invert(), [x, y, z]);
  return (
    <group position={at} userData={{ joint: sided(name, side) }}>
      <group rotation={pose}>
        <Capsule r={r} len={Math.max(0.01, len - r)} p={[0, -len / 2, 0]} color={color} />
        <group position={[0, -len, 0]} quaternion={upright}>
          <Ball r={handR} color={hand} />
          {children && <group userData={{ joint: "weapon" }}>{children}</group>}
        </group>
      </group>
    </group>
  );
}

export function Eyes({ x = 0.16, y, z, r = 0.1, angry = true, glow, look }: { x?: number; y: number; z: number; r?: number; angry?: boolean; glow?: string; look?: [number, number] }) {
  return <Pair>{(s) => <Eye p={[s * x, y, z]} r={r} angry={angry ? s : 0} glow={glow} look={look} />}</Pair>;
}

/** A drawn mouth. `curve` below 0 smiles, above 0 frowns. */
export const Mouth = ({ p, w = 0.14, curve = 0.05, r = 0.02, color = INK }: { p: V3; w?: number; curve?: number; r?: number; color?: string }) => (
  <Tube points={[[p[0] - w, p[1] - curve, p[2] - w * 0.25], [p[0], p[1] + curve, p[2]], [p[0] + w, p[1] - curve, p[2] - w * 0.25]]} r={r} color={color} line={false} />
);

/** A row of teeth across x, bowed towards the front. */
export function Teeth({ p, w = 0.3, n = 4, h = 0.11, r = 0.04, up = false, bow = 0.08, color = "#fffbe8" }: { p: V3; w?: number; n?: number; h?: number; r?: number; up?: boolean; bow?: number; color?: string }) {
  return (
    <G p={p}>
      {Array.from({ length: n }, (_, i) => {
        const k = n === 1 ? 0 : (i / (n - 1)) * 2 - 1;
        return <Cone key={i} r={r} h={h} p={[(k * w) / 2, 0, -k * k * bow]} rot={[up ? 0 : Math.PI, 0, 0]} color={color} line={0.35} seg={8} />;
      })}
    </G>
  );
}

const BAT_WING: Outline = [[0, 0], [0.15, 0.32], [0.55, 0.5], [0.95, 0.38], [0.86, 0.12], [0.7, 0.16], [0.6, -0.08], [0.42, 0.04], [0.28, -0.16], [0.14, -0.02]];
const FEATHER_WING: Outline = [[0, 0], [0.12, 0.28], [0.5, 0.52], [0.98, 0.56], [0.88, 0.38], [0.92, 0.28], [0.76, 0.16], [0.76, 0.04], [0.56, -0.02], [0.5, -0.14], [0.3, -0.12], [0.1, -0.2]];

/** A pair of wings, spread sideways from `at` (for the left one). */
export function Wings({ at, s = 1, color, feathers = false, back = 0.35, up = 0.1 }: { at: V3; s?: number; color: string; feathers?: boolean; back?: number; up?: number }) {
  return (
    <Pair>
      {(x) => (
        <Joint name={sided("wing", x)} at={[x * at[0], at[1], at[2]]}>
          <G p={[x * at[0], at[1], at[2]]} rot={[0, x * back, x * up]}>
            <Flat outline={feathers ? FEATHER_WING : BAT_WING} depth={0.05} s={[x * s, s, s]} color={color} line={0.8} />
          </G>
        </Joint>
      )}
    </Pair>
  );
}

export function Crown({ p, r = 0.26, h = 0.24, color = "#ffd23f", gem = "#e5484d", rot }: { p: V3; r?: number; h?: number; color?: string; gem?: string; rot?: V3 }) {
  return (
    <G p={p} rot={rot}>
      <Cyl top={r * 1.05} bottom={r} h={h * 0.5} color={color} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 2;
        return <Cone key={i} r={r * 0.32} h={h} p={[Math.cos(a) * r * 0.86, h * 0.55, Math.sin(a) * r * 0.86]} color={color} line={0.6} seg={8} />;
      })}
      <Ball r={r * 0.2} p={[0, 0, r * 1.05]} color={gem} line={0.45} />
    </G>
  );
}

/** Horns or tusks curling up and out from the head: `p` is where the left one starts. */
export const Horns = ({ p, len = 0.4, r = 0.08, color = "#efe3c4", out = 0.3, fwd = 0 }: { p: V3; len?: number; r?: number; color?: string; out?: number; fwd?: number }) => (
  <Pair>
    {(x) => <Tube points={[[x * p[0], p[1], p[2]], [x * (p[0] + out), p[1] + len * 0.25, p[2] + fwd * 0.6], [x * (p[0] + out * 0.95), p[1] + len, p[2] + fwd]]} r={r} taper={0.85} color={color} line={0.8} />}
  </Pair>
);

/** Zigzag lightning, pointing up from 0 to 1. */
export const BOLT: Outline = [[-0.08, 0], [0.16, 0.5], [0.0, 0.5], [0.14, 1], [-0.18, 0.42], [0.0, 0.42]];
export const Bolt = ({ p, rot, s = 1, color = "#ffe14d" }: { p: V3; rot?: V3; s?: number; color?: string }) => <Flat outline={BOLT} depth={0.05} p={p} rot={rot} s={s} color={color} glow line={0.6} />;

const FLAME: Outline = [[0, 0], [0.16, 0.08], [0.2, 0.28], [0.1, 0.42], [0.08, 0.62], [-0.06, 0.44], [-0.18, 0.3], [-0.16, 0.08]];
export const Flame = ({ p, rot, s = 1, color = "#ff9a2e" }: { p: V3; rot?: V3; s?: number; color?: string }) => (
  <G p={p} rot={rot} s={s}>
    <Flat outline={FLAME} depth={0.1} color={color} glow line={0.6} />
    <Flat outline={FLAME} depth={0.13} s={0.55} p={[0, 0.02, 0]} color="#ffe066" glow line={false} />
  </G>
);

/** A cogwheel facing z. */
export const Gear = ({ p, r = 0.2, color = "#d9a441", teeth = 8, hub = "#5a3f1f" }: { p: V3; r?: number; color?: string; teeth?: number; hub?: string }) => (
  <G p={p}>
    <Cyl top={r} h={0.08} rot={[Math.PI / 2, 0, 0]} color={color} line={0.6} />
    {Array.from({ length: teeth }, (_, i) => {
      const a = (i / teeth) * Math.PI * 2;
      return <Cyl key={i} top={r * 0.18} bottom={r * 0.24} h={r * 0.4} p={[Math.cos(a) * r * 1.1, Math.sin(a) * r * 1.1, 0]} rot={[0, 0, a - Math.PI / 2]} color={color} line={0.5} seg={8} />;
    })}
    <Cyl top={r * 0.4} h={0.1} rot={[Math.PI / 2, 0, 0]} color={hub} line={0.4} />
  </G>
);

/** Something thrown or shot, hidden until the attack brings it out of `at`. Clips move it along z. */
export const Shot = ({ at, name = "shot", children }: { at: V3; name?: string; children: ReactNode }) => (
  <Joint name={name} at={at} hidden>
    <G p={at}>{children}</G>
  </Joint>
);

/** A cape or robe back that sways like a tail. */
export const Cape = ({ y = 1.05, w = 0.8, h = 0.9, z = -0.34, color }: { y?: number; w?: number; h?: number; z?: number; color: string }) => (
  <Joint name="tail" at={[0, y, z]}>
    <Flat outline={[[-w * 0.35, 0], [w * 0.35, 0], [w * 0.62, -h], [w * 0.3, -h * 0.92], [0, -h], [-w * 0.3, -h * 0.92], [-w * 0.62, -h]]} depth={0.07} p={[0, y, z]} rot={[0.14, 0, 0]} color={color} />
  </Joint>
);

/** A belt or stripe around a round body. */
export const Band = ({ y, r, tube = 0.045, color, z = 0, s }: { y: number; r: number; tube?: number; color: string; z?: number; s?: V3 }) => (
  <Ring r={r} tube={tube} p={[0, y, z]} rot={[Math.PI / 2, 0, 0]} s={s} color={color} line={0.5} />
);
