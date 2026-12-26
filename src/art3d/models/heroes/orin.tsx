import { useMemo } from "react";
import { Detailed } from "../../Detailed";
import { Ball, Cone, Eye, G, Joint, Pair, Ring, Tube, sided, type V3 } from "../../kit";
import { Sculpt, ball, both, limb, loop, paint, type Lump } from "../../sculpt";
import { BigHead, Feather, pleats } from "../flesh";
import type { HeroModelProps } from "../heroes";

const BROWN = "#8a6a4a";
const DARK = "#6b4e33";
const CREAM = "#eedcb8";
const HORN = "#e0a63a";
const GOLD = "#d9a441";
const GEM = "#5eead4";

const LEG: Lump[] = [limb([0.15, 0.42, 0], [0.15, 0.18, 0.02], 0.13, 0.075), limb([0.15, 0.22, 0.05], [0.16, 0.08, 0.06], 0.07, 0.03, { k: 0.07 })];
const TALONS: Lump[] = [
  limb([0.15, 0.16, 0.02], [0.15, 0.06, 0.05], 0.042, 0.045, { c: HORN }),
  ...[-0.09, 0, 0.09].flatMap((x): Lump[] => [
    limb([0.15 + x * 0.3, 0.06, 0.07], [0.15 + x, 0.04, 0.2], 0.042, 0.034, { k: 0.02 }),
    limb([0.15 + x, 0.045, 0.21], [0.15 + x * 1.2, 0.01, 0.3], 0.028, 0.003, { c: "#241a14", k: 0.006 }),
  ]),
  limb([0.15, 0.06, 0.02], [0.15, 0.035, -0.08], 0.036, 0.004, { k: 0.02 }),
];
const BODY: Lump[] = [
  ball([0, 0.68, 0], [0.38, 0.42, 0.33]),
  ball([0, 0.9, 0.03], [0.33, 0.24, 0.29], { k: 0.12 }),
  paint([0, 0.66, 0.34], [0.29, 0.42, 0.24], CREAM),
];
const TAIL: V3[] = [[-0.12, 0, -0.35], [0, 0, 0], [0.12, 0, 0.35]];
/** The wing's arm; the feathers hang from it. It bends at the wrist. */
const WING_L: Lump[] = [limb([0.33, 0.98, -0.02], [0.47, 0.82, 0.0], 0.12, 0.1), limb([0.47, 0.82, 0.0], [0.47, 0.64, 0.08], 0.1, 0.06), paint([0.47, 0.84, 0], [0.14, 0.05, 0.3], CREAM)];
const WING_R: Lump[] = [
  limb([-0.33, 0.98, -0.02], [-0.5, 0.8, 0.06], 0.12, 0.1),
  limb([-0.5, 0.8, 0.06], [-0.52, 0.84, 0.25], 0.1, 0.07),
  // three feather fingers around the staff
  ...[0.07, 0, -0.07].flatMap((y): Lump[] => [limb([-0.52, 0.85 + y, 0.25], [-0.6, 0.85 + y, 0.33], 0.04, 0.036, { k: 0.02 }), limb([-0.6, 0.85 + y, 0.33], [-0.56, 0.84 + y, 0.41], 0.036, 0.012, { k: 0.02 })]),
  paint([-0.5, 0.82, 0.04], [0.14, 0.05, 0.3], CREAM),
];
const HEAD: Lump[] = [
  ball([0, 1.45, -0.03], [0.4, 0.34, 0.34]),
  ball([0, 1.3, 0.02], [0.35, 0.22, 0.31]),
  // two round face discs, with a ridge between them that ends in the beak
  ...both(
    ball([0.165, 1.44, 0.2], [0.2, 0.215, 0.11], { k: 0.07 }),
    limb([0.03, 1.5, 0.33], [0.32, 1.76, 0.16], 0.05, 0.045, { k: 0.05 }),
    limb([0.27, 1.68, 0.1], [0.47, 2.04, 0.02], 0.085, 0.006, { k: 0.1 }),
    paint([0.165, 1.44, 0.33], [0.215, 0.235, 0.15], DARK),
    paint([0.165, 1.44, 0.34], [0.185, 0.205, 0.16], CREAM),
    paint([0.46, 2.0, -0.03], [0.1, 0.14, 0.2], DARK),
  ),
  ball([0, 1.36, 0.28], [0.08, 0.13, 0.08], { k: 0.05 }),
  paint([0, 1.24, 0.3], [0.13, 0.08, 0.15], CREAM),
  paint([0, 1.75, 0.1], [0.1, 0.2, 0.4], DARK),
];
const BEAK: Lump[] = [limb([0, 1.44, 0.32], [0, 1.37, 0.44], 0.045, 0.04), limb([0, 1.37, 0.44], [0, 1.26, 0.44], 0.042, 0.004, { k: 0.05 })];
const MANTLE: Lump[] = [
  ...pleats({ n: 24, from: 0.62, to: Math.PI * 2 - 0.62, top: [1.02, 0.2, 0.085], bottom: [0.72, 0.42, 0.055] }),
  ...pleats({ n: 13, from: Math.PI - 1.25, to: Math.PI + 1.25, top: [0.85, 0.3, 0.06], bottom: [0.2, 0.46, 0.055] }),
  // the hood, down behind the neck
  loop([0, 1.06, -0.02], 0.25, 0.085),
  ball([0, 1.07, -0.31], [0.24, 0.13, 0.13]),
];
const STAFF: Lump[] = [
  limb([0, -0.85, 0], [0.015, -0.3, 0.01], 0.03, 0.038),
  limb([0.015, -0.3, 0.01], [-0.015, 0.25, -0.01], 0.038, 0.034),
  limb([-0.015, 0.25, -0.01], [0, 0.72, 0], 0.034, 0.045),
  // roots that curl around the crystal
  ...[0, 1, 2].flatMap((i): Lump[] => {
    const a = i * 2.1 + 0.5;
    const at = (r: number, y: number, t = 0): V3 => [Math.sin(a + t) * r, y, Math.cos(a + t) * r];
    return [limb([0, 0.7, 0], at(0.13, 0.84), 0.038, 0.032), limb(at(0.13, 0.84), at(0.155, 1.0, 0.25), 0.032, 0.026), limb(at(0.155, 1.0, 0.25), at(0.07, 1.14, 0.5), 0.026, 0.006)];
  }),
  limb([0.01, 0.05, 0], [0.09, 0.13, 0.03], 0.03, 0.006),
  limb([0.0, -0.5, 0], [-0.07, -0.44, 0.03], 0.03, 0.006),
];

const Staff = () => (
  <G p={[-0.58, 0.95, 0.35]} rot={[0, 0, 0.04]}>
    <Sculpt shape={STAFF} color="#7d5532" cell={0.031} line={0.8} />
    <Ball r={0.085} s={[1, 1.35, 1]} seg={8} p={[0, 0.96, 0]} color={GEM} glow line={0.6} />
    <Ball r={0.04} s={[1, 1.5, 1]} p={[-0.02, 0.99, 0.055]} color="#e6fffa" glow line={false} />
    <Ball r={0.2} p={[0, 0.96, 0]} color={GEM} glow opacity={0.16} line={false} />
    <Ring r={0.047} tube={0.018} p={[0, 0.62, 0]} rot={[Math.PI / 2, 0, 0]} color={GOLD} line={0.5} />
    <Ring r={0.045} tube={0.018} p={[0, -0.24, 0]} rot={[Math.PI / 2, 0, 0]} color={GOLD} line={0.5} />
    <Tube points={[[0.05, 0.6, 0.02], [0.08, 0.5, 0.05], [0.07, 0.42, 0.05]]} r={0.008} color="#4a2c18" line={false} />
    <Feather p={[0.07, 0.43, 0.05]} rot={[0, 0, Math.PI]} len={0.2} w={0.035} color={CREAM} shaft="#8a5a30" />
  </G>
);

/** Rows of flight feathers hanging from the wing's arm. */
const Flight = ({ at, side, turn }: { at: V3; side: 1 | -1; turn: number }) => (
  <G p={at} rot={[0, turn, 0]}>
    {[0, 1, 2, 3, 4].map((i) => <Feather key={i} p={[0, -0.02 - i * 0.015, 0.1 - i * 0.085]} rot={[Math.PI - 0.12 + i * 0.13, side * (Math.PI / 2 - 0.15), 0]} len={0.42 + i * 0.05} w={0.085} color={i % 2 ? "#6f4a2a" : BROWN} shaft={DARK} />)}
    {[0, 1, 2, 3].map((i) => <Feather key={`c${i}`} p={[side * 0.03, 0.04, 0.09 - i * 0.075]} rot={[Math.PI - 0.08 + i * 0.12, side * (Math.PI / 2 - 0.15), 0]} len={0.25} w={0.07} color="#a87a4a" />)}
  </G>
);

/** Orin, an owl mystic with a rune amulet and a reading staff. */
export function Orin({ accent }: HeroModelProps) {
  const mantle = useMemo(() => [...MANTLE, paint([0, 0.66, 0], [0.9, 0.055, 0.9], GOLD), paint([0, 0.16, -0.4], [0.9, 0.07, 0.5], GOLD)], []);
  return (
    <Detailed>
      <Pair>
        {(x) => (
          <Joint name={sided("leg", x)} at={[x * 0.15, 0.4, 0]}>
            <Sculpt shape={LEG} color={CREAM} s={[x, 1, 1]} />
            <Sculpt shape={TALONS} color={HORN} cell={0.026} s={[x, 1, 1]} line={0.8} />
          </Joint>
        )}
      </Pair>
      <Joint name="torso" at={[0, 0.3, 0]}>
        {TAIL.map(([x, , a]) => <Feather key={x} p={[x, 0.46, -0.27]} rot={[Math.PI + 0.45, 0, a]} len={0.42} w={0.085} color={x ? "#6f4a2a" : BROWN} shaft={DARK} />)}
        <Sculpt shape={BODY} color={BROWN} />
        <Joint name="armL" at={[0.34, 0.98, 0]}>
          <Flight at={[0.5, 0.72, 0.02]} side={1} turn={0} />
          <Sculpt shape={WING_L} color={BROWN} />
        </Joint>
        <Joint name="armR" at={[-0.34, 0.98, 0]}>
          <Flight at={[-0.53, 0.74, 0.08]} side={-1} turn={0} />
          <Staff />
          <Sculpt shape={WING_R} color={BROWN} cell={0.034} />
        </Joint>
        <Sculpt shape={mantle} color={accent} />
        {/* rune amulet on its chain */}
        <Tube points={[[0.2, 1.04, 0.2], [0.12, 0.92, 0.34], [0, 0.85, 0.38], [-0.12, 0.92, 0.34], [-0.2, 1.04, 0.2]]} r={0.014} color={GOLD} line={0.4} />
        <Ring r={0.075} tube={0.022} p={[0, 0.8, 0.385]} color={GOLD} line={0.6} />
        <Ball r={0.06} s={[1, 1, 0.5]} p={[0, 0.8, 0.385]} color={GEM} glow line={false} />
        <Ball r={0.018} p={[-0.02, 0.82, 0.415]} color="#ffffff" glow line={false} />
        <BigHead at={[0, 1.08, 0]} s={1.12}>
          <Sculpt shape={HEAD} color={BROWN} cell={0.036} />
          <Sculpt shape={BEAK} color={HORN} cell={0.024} line={0.8} />
          <Pair>{(x) => <Eye p={[x * 0.16, 1.455, 0.262]} r={0.128} />}</Pair>
          <Cone r={0.045} h={0.09} p={[0, 1.67, 0.31]} rot={[-0.2, 0, Math.PI]} color={GEM} line={0.5} />
          <Tube points={[[0.37, 1.68, 0.03], [0.22, 1.7, 0.25], [0, 1.69, 0.31], [-0.22, 1.7, 0.25], [-0.37, 1.68, 0.03]]} r={0.018} color={GOLD} line={0.5} />
        </BigHead>
      </Joint>
    </Detailed>
  );
}
