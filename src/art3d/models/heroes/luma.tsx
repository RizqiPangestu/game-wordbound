import { Detailed } from "../../Detailed";
import { Ball, Box, Cone, Eye, Flat, G, Joint, Pair, Ring, Tube, sided, type V3 } from "../../kit";
import { Sculpt, ball, both, limb, loop, paint, type Lump } from "../../sculpt";
import { BigHead, Hand, MouthLine, Snout, pleats } from "../flesh";
import type { HeroModelProps } from "../heroes";

const FUR = "#f4ecff";
const GREY = "#e2d4f2";
const PINK = "#eaa3b4";
const GOLD = "#e3b04b";

const FOOT: Lump[] = [
  limb([0.15, 0.32, 0.02], [0.15, 0.12, 0.02], 0.1, 0.075),
  ball([0.15, 0.065, 0.14], [0.085, 0.065, 0.2]),
  ...[-0.045, 0, 0.045].map((x) => ball([0.15 + x, 0.055, 0.31], [0.033, 0.04, 0.045], { k: 0.04 })),
];
const ROBE: Lump[] = [
  limb([0, 0.92, 0], [0, 0.52, 0], 0.2, 0.25),
  ...both(ball([0.19, 0.95, 0], 0.1)),
  ...pleats({ n: 10, top: [0.62, 0.17, 0.075], bottom: [0.2, 0.4, 0.1] }),
  // hem
  paint([0, 0.1, 0], [0.9, 0.105, 0.9], GOLD),
  paint([0, 0.08, 0], [0.9, 0.055, 0.9], "#f7e3a8"),
];
const MANTLE: Lump[] = [
  loop([0, 1.0, 0.0], 0.15, 0.08),
  ...pleats({ n: 22, top: [1.0, 0.13, 0.07], bottom: [0.85, 0.3, 0.05] }),
  paint([0, 0.8, 0], [0.9, 0.05, 0.9], GOLD),
];
/** A wide sleeve from the shoulder, opening at the wrist. `w` is the wrist. */
const sleeve = (w: V3, x: number): Lump[] => {
  const a: V3 = [x * 0.2, 0.93, 0.02];
  const mid = a.map((v, i) => v + (w[i] - v) * 0.55) as V3;
  return [
    limb(a, mid, 0.095, 0.1),
    limb(mid, w, 0.1, 0.12),
    limb([w[0], w[1] - 0.02, w[2] - 0.02], [w[0] - x * 0.02, w[1] - 0.17, w[2] - 0.08], 0.1, 0.05, { k: 0.08 }),
    paint([w[0] + (w[0] - mid[0]) * 0.35, w[1] - 0.1, w[2] + (w[2] - mid[2]) * 0.25], [0.12, 0.2, 0.1], GOLD),
  ];
};
const WRIST_R: V3 = [-0.46, 0.8, 0.27];
const WRIST_L: V3 = [0.42, 0.68, 0.16];
const SLEEVE_R = sleeve(WRIST_R, -1);
const SLEEVE_L = sleeve(WRIST_L, 1);
const HEAD: Lump[] = [
  ball([0, 1.4, -0.02], [0.315, 0.31, 0.32]),
  ball([0, 1.32, 0.12], [0.24, 0.2, 0.23]),
  // short rabbit muzzle: two puffs over a small chin
  limb([0, 1.4, 0.24], [0, 1.345, 0.38], 0.12, 0.07, { k: 0.08 }),
  ...both(
    ball([0.062, 1.3, 0.36], [0.078, 0.066, 0.075], { k: 0.06 }),
    ball([0.19, 1.28, 0.16], [0.13, 0.12, 0.13]),
    limb([0.24, 1.3, 0.04], [0.42, 1.16, 0.0], 0.11, 0.005, { k: 0.07 }),
    limb([0.18, 1.25, 0.1], [0.27, 1.06, 0.08], 0.1, 0.005, { k: 0.07 }),
    ball([0.13, 1.525, 0.22], [0.09, 0.045, 0.07]),
    paint([0.27, 1.3, 0.27], [0.1, 0.06, 0.12], "#f3b9c6"),
  ),
  ball([0, 1.235, 0.31], [0.06, 0.05, 0.06], { k: 0.06 }),
  paint([0, 1.62, 0.15], [0.13, 0.25, 0.3], GREY),
];
const EAR_UP: Lump[] = [
  limb([0, 0, 0], [0.02, 0.36, 0], 0.075, 0.115),
  limb([0.02, 0.36, 0], [0.05, 0.68, -0.02], 0.115, 0.02, { k: 0.1 }),
  paint([0.02, 0.32, 0.13], [0.062, 0.29, 0.1], PINK),
  paint([0.05, 0.72, 0], [0.12, 0.13, 0.3], GREY),
];
/** Folds over halfway, and hangs down beside the face. */
const EAR_DOWN: Lump[] = [
  limb([0, 0, 0], [-0.14, 0.1, 0], 0.07, 0.095),
  limb([-0.14, 0.1, 0], [-0.24, -0.06, 0.03], 0.095, 0.115, { k: 0.06 }),
  limb([-0.24, -0.06, 0.03], [-0.27, -0.4, 0.06], 0.115, 0.03, { k: 0.08 }),
  paint([-0.25, -0.16, 0.18], [0.06, 0.2, 0.1], PINK),
  paint([-0.27, -0.42, 0.05], [0.14, 0.11, 0.2], GREY),
];
/** A soft hat with a bent, crumpled tip. */
const HAT: Lump[] = [
  ball([0, 0, 0], [0.5, 0.05, 0.48]),
  ...both(ball([0.4, 0.02, 0.05], [0.14, 0.04, 0.2])),
  limb([0, 0.02, 0], [0.01, 0.3, -0.03], 0.285, 0.19, { k: 0.05 }),
  limb([0.01, 0.3, -0.03], [0.0, 0.54, -0.07], 0.19, 0.115, { k: 0.02 }),
  limb([0.0, 0.54, -0.07], [-0.09, 0.72, -0.17], 0.118, 0.07, { k: 0.02 }),
  limb([-0.09, 0.72, -0.17], [-0.26, 0.71, -0.3], 0.07, 0.022, { k: 0.02 }),
];
const TAIL: Lump[] = [ball([0, 0.5, -0.36], 0.12), ...[0, 1, 2, 3, 4].map((i) => limb([0, 0.5, -0.38], [Math.sin(i * 1.26) * 0.15, 0.5 + Math.cos(i * 1.26) * 0.15, -0.44], 0.07, 0.004, { k: 0.06 }))];
const STAR: [number, number][] = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 0.45 : 1;
  return [Math.sin((i / 10) * Math.PI * 2) * r, Math.cos((i / 10) * Math.PI * 2) * r];
});
const Star = ({ p, rot, r }: { p: V3; rot?: V3; r: number }) => <Flat outline={STAR} depth={0.2} s={r} p={p} rot={rot} color="#ffe07a" glow line={0.45} />;

/** A glowing letter "A" inside sparkling magic. */
function GlowLetter({ p }: { p: V3 }) {
  const c = "#fff0a8";
  return (
    <G p={p}>
      <Ball r={0.23} color="#ffd75e" glow opacity={0.16} line={false} />
      <Ball r={0.17} color="#ffe58a" glow opacity={0.28} line={false} />
      <Pair>{(x) => <Box size={[0.05, 0.27, 0.05]} p={[x * 0.052, 0, 0]} rot={[0, 0, x * 0.38]} color={c} glow line={0.5} round={0.02} />}</Pair>
      <Box size={[0.12, 0.04, 0.05]} p={[0, -0.03, 0]} color={c} glow line={0.4} round={0.02} />
      <Ring r={0.215} tube={0.009} rot={[0.5, 0.75, 0]} color="#fff6cf" glow line={false} />
      <Ring r={0.235} tube={0.007} rot={[-0.55, -0.1, 0]} color="#d9b3ff" glow line={false} />
      <Star p={[0.2, 0.14, 0.05]} r={0.036} />
      <Star p={[-0.19, 0.17, 0]} r={0.03} />
      <Star p={[-0.15, -0.19, 0.08]} r={0.024} />
    </G>
  );
}

/** Luma, a rabbit enchanter with a starry hat and a glowing letter. */
export function Luma({ accent }: HeroModelProps) {
  return (
    <Detailed>
      <Sculpt shape={TAIL} color="#ffffff" />
      <Pair>
        {(x) => (
          <Joint name={sided("leg", x)} at={[x * 0.15, 0.34, 0.03]}>
            <Sculpt shape={FOOT} color={FUR} cell={0.034} s={[x, 1, 1]} />
          </Joint>
        )}
      </Pair>
      <Joint name="torso" at={[0, 0.3, 0]}>
        <Sculpt shape={ROBE} color={accent} />
        {/* sash with a crystal, potion and charms */}
        <Ring r={0.245} tube={0.035} p={[0, 0.66, 0]} rot={[Math.PI / 2, 0, 0]} s={[1, 1, 1.5]} color={GOLD} line={0.6} />
        <Tube points={[[0.05, 0.65, 0.27], [0.08, 0.5, 0.34], [0.06, 0.33, 0.4]]} r={0.03} color={GOLD} line={0.6} />
        <Tube points={[[0.03, 0.65, 0.27], [0.0, 0.53, 0.33], [-0.02, 0.41, 0.38]]} r={0.028} color={GOLD} line={0.6} />
        <Ball r={0.055} s={[1, 1.2, 0.7]} p={[0.03, 0.665, 0.285]} color="#7be3ea" line={0.6} />
        <G p={[-0.2, 0.52, 0.235]} rot={[0.15, -0.6, 0]}>
          <Ball r={0.062} color="#e65f9a" line={0.6} />
          <Ring r={0.026} tube={0.011} p={[0, 0.062, 0]} rot={[Math.PI / 2, 0, 0]} color={GOLD} line={0.4} />
          <Box size={[0.034, 0.045, 0.034]} p={[0, 0.085, 0]} color="#a5713d" line={0.5} round={0.01} />
        </G>
        <Joint name="armR" at={[-0.22, 0.94, 0.02]}>
          <Sculpt shape={SLEEVE_R} color={accent} />
          <Hand s={0.95} p={[-0.52, 0.81, 0.36]} rot={[-2.0, -0.35, 0]} color={FUR} />
        </Joint>
        <Joint name="armL" at={[0.22, 0.94, 0.02]}>
          <Sculpt shape={SLEEVE_L} color={accent} />
          <Hand s={0.95} p={[0.47, 0.59, 0.2]} rot={[-0.5, 0.2, 0.35]} color={FUR} />
        </Joint>
        <Sculpt shape={MANTLE} color={accent} />
        <G p={[0, 0.96, 0.24]}>
          <Star p={[0, 0, 0.02]} r={0.062} />
        </G>
        <Joint name="orb" at={[-0.6, 1.08, 0.46]}>
          <GlowLetter p={[-0.6, 1.08, 0.46]} />
        </Joint>
        <BigHead at={[0, 1.02, 0]} s={1.22}>
          <Sculpt shape={HEAD} color={FUR} cell={0.036} />
          <Snout p={[0, 1.362, 0.442]} r={0.036} color="#d9788f" />
          <MouthLine points={[[0.11, 1.26, 0.375], [0.055, 1.243, 0.42], [0, 1.3, 0.435], [-0.055, 1.243, 0.42], [-0.11, 1.26, 0.375]]} r={0.009} />
          <Pair>{(x) => <Box size={[0.026, 0.04, 0.015]} p={[x * 0.014, 1.245, 0.385]} color="#ffffff" line={0.3} round={0.005} />}</Pair>
          <Pair>{(x) => <Eye p={[x * 0.14, 1.44, 0.242]} r={0.107} />}</Pair>
          {/* ears: one up beside the hat, one folded over */}
          <Joint name="earL" at={[0.2, 1.66, -0.08]}>
            <Sculpt shape={EAR_UP} color={FUR} cell={0.036} p={[0.22, 1.66, -0.12]} rot={[-0.1, 0.2, -0.3]} s={[1, 1, 0.55]} />
          </Joint>
          <Joint name="earR" at={[-0.24, 1.62, 0]}>
            <Sculpt shape={EAR_DOWN} color={FUR} cell={0.036} p={[-0.25, 1.6, -0.03]} s={[1, 1, 0.65]} />
          </Joint>
          {/* wizard hat with stars */}
          <G p={[0.0, 1.66, -0.03]} rot={[-0.1, 0, 0.03]}>
            <Sculpt shape={HAT} color={accent} cell={0.032} />
            <Ring r={0.285} tube={0.032} p={[0, 0.075, 0]} rot={[Math.PI / 2, 0, 0]} color={GOLD} line={0.6} />
            <Star p={[-0.05, 0.08, 0.315]} r={0.07} />
            <Star p={[-0.13, 0.26, 0.17]} rot={[-0.3, -0.5, 0.3]} r={0.045} />
            <Star p={[0.09, 0.36, 0.13]} rot={[-0.3, 0.4, 0]} r={0.036} />
            <Star p={[-0.04, 0.5, 0.065]} rot={[-0.3, -0.2, 0.4]} r={0.03} />
            <Cone r={0.03} h={0.09} p={[-0.27, 0.65, -0.31]} rot={[Math.PI, 0, 0]} color="#7be3ea" line={0.5} />
          </G>
        </BigHead>
      </Joint>
    </Detailed>
  );
}
