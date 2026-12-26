import { useMemo, type ReactNode } from "react";
import { Ball, Flat, G, Joint, Tube, type V3 } from "../kit";
import { Sculpt, ball, limb, type Lump } from "../sculpt";

/** Parts the detailed characters (heroes and pets) share: big heads, hands, noses, feathers and folded cloth. */

/** Everything above the neck at `at`, drawn `s` times bigger than it was sculpted: big heads suit this game. */
export const BigHead = ({ at, s, children }: { at: V3; s: number; children: ReactNode }) => (
  <Joint name="head" at={at}>
    <G p={at.map((v) => v * (1 - s)) as V3} s={s}>
      {children}
    </G>
  </Joint>
);

/** An animal nose with a shine. */
export const Snout = ({ p, r = 0.06, color = "#2a1c1a" }: { p: V3; r?: number; color?: string }) => (
  <G p={p}>
    <Ball r={r} s={[1.2, 0.85, 0.8]} color={color} line={0.6} />
    <Ball r={r * 0.28} s={[1.4, 0.8, 0.5]} p={[-r * 0.3, r * 0.4, r * 0.6]} color="#ffffff" glow line={false} />
  </G>
);

/** The line of a mouth, from cheek to cheek under a nose. */
export const MouthLine = ({ points, r = 0.014 }: { points: V3[]; r?: number }) => <Tube points={points} r={r} color="#2a1614" line={false} />;

const HANDS = {
  open: [ball([0, -0.04, 0], [0.085, 0.1, 0.07]), limb([-0.05, 0, 0.02], [-0.085, -0.05, 0.065], 0.035, 0.032, { k: 0.03 })],
  // Around a handle that stands along y, in front of the palm.
  fist: [ball([0, 0, 0.035], [0.105, 0.095, 0.1]), limb([-0.07, 0.02, 0.06], [-0.02, 0.05, 0.135], 0.035, 0.032, { k: 0.02 })],
};

/** A mitten of a hand: `grip` closes it around a handle standing along its y axis. */
export const Hand = ({ p, rot, s = 1, color, grip = false }: { p: V3; rot?: V3; s?: number; color: string; grip?: boolean }) => (
  <Sculpt shape={HANDS[grip ? "fist" : "open"]} color={color} cell={0.034} p={p} rot={rot} s={s} />
);

/** Folds of hanging cloth: `n` thick pleats around the y axis, between the angles `from` and `to` (0 is the front). */
export function pleats({ n, from = 0, to = Math.PI * 2, top, bottom, c }: { n: number; from?: number; to?: number; top: [y: number, r: number, thick: number]; bottom: [y: number, r: number, thick: number]; c?: string }): Lump[] {
  const whole = to - from > 6.2;
  return Array.from({ length: n }, (_, i) => {
    const a = from + ((to - from) * i) / (whole ? n : n - 1);
    const wide = bottom[1] * (i % 2 ? 1 : 0.93);
    return limb([Math.sin(a) * top[1], top[0], Math.cos(a) * top[1]], [Math.sin(a) * wide, bottom[0], Math.cos(a) * wide], top[2], bottom[2], { k: 0.09, c });
  });
}

/** One long feather, quill end at the origin, pointing up. */
export function Feather({ p, rot, len = 0.5, w = 0.09, color, shaft }: { p?: V3; rot?: V3; len?: number; w?: number; color: string; shaft?: string }) {
  const outline = useMemo(
    (): [number, number][] => [[0, 0], [w * 0.55, len * 0.16], [w, len * 0.4], [w * 0.97, len * 0.6], [w * 0.8, len * 0.62], [w * 0.85, len * 0.74], [w * 0.45, len * 0.93], [0, len], [-w * 0.6, len * 0.86], [-w * 0.8, len * 0.66], [-w * 0.72, len * 0.45], [-w * 0.55, len * 0.43], [-w * 0.6, len * 0.3], [-w * 0.3, len * 0.12]],
    [len, w],
  );
  return (
    <G p={p} rot={rot}>
      <Flat outline={outline} depth={0.018} color={color} line={0.7} />
      {shaft && <Tube points={[[0, -len * 0.05, 0.018], [w * 0.08, len * 0.45, 0.024], [0, len * 0.93, 0.016]]} r={0.011} taper={0.7} color={shaft} line={false} />}
    </G>
  );
}
