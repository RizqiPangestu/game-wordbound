import { useMemo } from "react";
import { Detailed } from "../../Detailed";
import { Ball, Box, Cyl, Eye, Flat, G, Joint, Pair, Ring, Tube, sided, type V3 } from "../../kit";
import { Sculpt, ball, both, limb, loop, paint, type Lump } from "../../sculpt";
import { BigHead, Hand, MouthLine, Snout, pleats } from "../flesh";
import type { HeroModelProps } from "../heroes";

const FUR = "#5b5f69";
const BLACK = "#26272c";
const WHITE = "#f1ede4";
const STEEL = "#b9c1cd";
const SHADE = "#8892a2";
const GOLD = "#d9a441";

const LEG: Lump[] = [
  limb([0.17, 0.48, 0], [0.18, 0.3, 0.01], 0.15, 0.12),
  limb([0.18, 0.28, 0.01], [0.18, 0.12, 0.01], 0.125, 0.115, { k: 0.02 }),
  ball([0.18, 0.31, 0.1], [0.085, 0.085, 0.07], { k: 0.015 }),
  ball([0.18, 0.08, 0.1], [0.12, 0.085, 0.18], { k: 0.02 }),
  loop([0.18, 0.13, 0.01], 0.11, 0.028, { k: 0.01 }),
];
const PLATE: Lump[] = [
  ball([0, 0.86, 0.02], [0.37, 0.29, 0.31]),
  limb([0, 0.62, 0], [0, 0.52, 0], 0.28, 0.27, { k: 0.05 }),
  limb([0, 1.0, 0.25], [0, 0.7, 0.33], 0.02, 0.03, { k: 0.08 }),
  loop([0, 1.07, 0], 0.2, 0.05, { k: 0.06 }),
];
const SKIRT: Lump[] = [0, 1, 2].map((i) => loop([0, 0.56 - i * 0.075, 0], 0.27 + i * 0.022, 0.052, { k: 0.035 }));
const PAULDRON: Lump[] = [
  ball([0.39, 1.0, 0], [0.18, 0.16, 0.19]),
  ball([0.44, 0.92, 0], [0.165, 0.12, 0.175], { k: 0.04 }),
  ball([0.475, 0.85, 0.01], [0.14, 0.1, 0.15], { k: 0.04 }),
];
const UPPER_L: Lump[] = [limb([0.42, 0.92, 0.02], [0.5, 0.74, 0.1], 0.1, 0.09)];
const FORE_L: Lump[] = [ball([0.5, 0.72, 0.1], 0.105), limb([0.5, 0.72, 0.12], [0.44, 0.67, 0.34], 0.085, 0.09, { k: 0.02 }), limb([0.455, 0.68, 0.29], [0.44, 0.67, 0.35], 0.105, 0.115, { k: 0.01 })];
const UPPER_R: Lump[] = [limb([-0.42, 0.92, 0.02], [-0.54, 0.7, 0.03], 0.1, 0.09)];
const FORE_R: Lump[] = [ball([-0.545, 0.69, 0.02], 0.105), limb([-0.55, 0.66, 0.04], [-0.54, 0.47, 0.17], 0.09, 0.09, { k: 0.02 }), limb([-0.545, 0.52, 0.14], [-0.54, 0.47, 0.17], 0.105, 0.115, { k: 0.01 })];
const HEAD: Lump[] = [
  ball([0, 1.44, -0.02], [0.35, 0.31, 0.33]),
  ball([0, 1.34, 0.12], [0.28, 0.2, 0.26]),
  limb([0, 1.36, 0.26], [0, 1.315, 0.54], 0.14, 0.066, { k: 0.1 }),
  limb([0, 1.255, 0.22], [0, 1.25, 0.44], 0.09, 0.045, { k: 0.06 }),
  ...both(
    limb([0.24, 1.37, 0.06], [0.47, 1.22, -0.02], 0.15, 0.005),
    limb([0.22, 1.3, 0.1], [0.36, 1.08, 0.04], 0.12, 0.005, { k: 0.06 }),
    ball([0.14, 1.555, 0.25], [0.1, 0.05, 0.07]),
    paint([0.36, 1.3, 0.1], [0.22, 0.2, 0.3], WHITE),
    // the black stripe runs from the nose through the eye to the ear
    paint([0.15, 1.5, 0.22], [0.088, 0.27, 0.42], BLACK, [0.25, 0.18, 0]),
  ),
  paint([0, 1.24, 0.3], [0.2, 0.09, 0.35], WHITE),
  paint([0, 1.55, 0.3], [0.068, 0.34, 0.42], WHITE),
];
const HELM: Lump[] = [
  ball([0, 1.6, -0.06], [0.375, 0.28, 0.375]),
  loop([0, 1.62, -0.05], 0.365, 0.035, { k: 0.015 }),
  // neck guard
  ball([0, 1.47, -0.23], [0.33, 0.19, 0.24], { k: 0.07 }),
  limb([0, 1.62, 0.32], [0, 1.88, 0.05], 0.025, 0.03, { k: 0.06 }),
  limb([0, 1.88, 0.05], [0, 1.76, -0.32], 0.03, 0.025, { k: 0.06 }),
];
const PLUME: Lump[] = [
  limb([0, 1.86, 0.02], [0, 2.1, -0.06], 0.05, 0.095),
  limb([0, 2.1, -0.06], [0, 2.08, -0.32], 0.1, 0.095),
  limb([0, 2.08, -0.32], [0.02, 1.76, -0.52], 0.09, 0.01),
  limb([0, 2.12, 0.0], [0, 2.24, -0.22], 0.08, 0.005, { k: 0.06 }),
  limb([0, 2.12, -0.22], [0, 2.12, -0.5], 0.08, 0.005, { k: 0.06 }),
];
const CAPE: Lump[] = pleats({ n: 9, from: Math.PI - 1.15, to: Math.PI + 1.15, top: [1.05, 0.26, 0.05], bottom: [0.2, 0.52, 0.062] });

const COVER = "#1f3f8f";

/** The giant dictionary: leather boards, brass corners, thick pages and a clasp. It faces +z. */
const Dictionary = () => (
  <group>
    <Box size={[0.62, 0.82, 0.04]} p={[0, 0, 0.1]} color={COVER} round={0.02} />
    <Box size={[0.62, 0.82, 0.04]} p={[0, 0, -0.1]} color={COVER} round={0.02} />
    <Box size={[0.57, 0.76, 0.17]} p={[0.015, 0, 0]} color="#efe1bd" line={0.5} round={0.01} />
    {[-0.05, -0.017, 0.017, 0.05].map((z) => <Box key={z} size={[0.578, 0.768, 0.006]} p={[0.015, 0, z]} color="#cdb98a" line={false} round={0.002} />)}
    <Cyl top={0.12} h={0.82} p={[-0.3, 0, 0]} s={[0.45, 1, 1]} color="#183272" />
    {[-0.27, -0.09, 0.09, 0.27].map((y) => <Cyl key={y} top={0.13} h={0.035} p={[-0.302, y, 0]} s={[0.47, 1, 1]} color={GOLD} line={0.5} />)}
    {([[0.26, 0.36], [0.26, -0.36], [-0.2, 0.36], [-0.2, -0.36]] as const).map(([x, y]) => <Box key={`${x}${y}`} size={[0.12, 0.12, 0.055]} p={[x, y, 0.1]} color={GOLD} line={0.6} round={0.015} />)}
    <Box size={[0.42, 0.56, 0.012]} p={[0.03, 0, 0.122]} color={GOLD} line={false} round={0.005} />
    <Box size={[0.395, 0.535, 0.014]} p={[0.03, 0, 0.123]} color={COVER} line={false} round={0.005} />
    {/* a gilded A */}
    <G p={[0.03, 0.02, 0.135]}>
      <Pair>{(x) => <Box size={[0.055, 0.34, 0.03]} p={[x * 0.065, 0, 0]} rot={[0, 0, x * 0.38]} color={GOLD} line={0.5} round={0.01} />}</Pair>
      <Box size={[0.14, 0.045, 0.03]} p={[0, -0.05, 0]} color={GOLD} line={0.4} round={0.01} />
    </G>
    <Box size={[0.13, 0.09, 0.05]} p={[0.3, 0, 0.09]} color={GOLD} line={0.6} round={0.015} />
    <Box size={[0.05, 0.09, 0.2]} p={[0.335, 0, 0]} color="#5b3a1e" line={0.6} round={0.015} />
    <Flat outline={[[0, 0], [0.05, 0], [0.05, -0.2], [0.025, -0.16], [0, -0.2]]} depth={0.01} p={[0.12, -0.36, 0.02]} color="#c4303a" line={0.5} />
  </group>
);

const BOOK_AT: V3 = [0.36, 0.72, 0.46];

/** Bodo, a badger knight in plate armour who hides behind a giant dictionary. */
export function Bodo({ accent }: HeroModelProps) {
  const cape = useMemo(() => [...CAPE, paint([0, 0.14, -0.4], [0.9, 0.075, 0.5], GOLD)], []);
  return (
    <Detailed>
      {/* cape; it swings like a tail */}
      <Joint name="tail" at={[0, 1.08, -0.2]}>
        <Sculpt shape={cape} color={accent} p={[0, 0, -0.02]} />
      </Joint>
      <Pair>
        {(x) => (
          <Joint name={sided("leg", x)} at={[x * 0.17, 0.44, 0]}>
            <Sculpt shape={LEG} color={STEEL} cell={0.036} s={[x, 1, 1]} />
          </Joint>
        )}
      </Pair>
      <Joint name="torso" at={[0, 0.4, 0]}>
        <Sculpt shape={SKIRT} color={SHADE} cell={0.034} />
        <Sculpt shape={PLATE} color={STEEL} />
        <Ring r={0.295} tube={0.034} p={[0, 0.6, 0]} rot={[Math.PI / 2, 0, 0]} color="#4a2c18" line={0.6} />
        <Box size={[0.13, 0.11, 0.04]} p={[0, 0.6, 0.325]} color={GOLD} line={0.6} round={0.02} />
        {/* a gold star on the breastplate, and the cape's clasps */}
        <Flat outline={STAR} depth={0.02} p={[-0.13, 0.93, 0.31]} rot={[-0.15, -0.42, 0]} color={GOLD} line={0.5} />
        <Pair>{(x) => <Ball r={0.045} s={[1, 1, 0.6]} p={[x * 0.2, 1.06, 0.2]} color={GOLD} line={0.6} />}</Pair>
        <Tube points={[[0.2, 1.05, 0.22], [0, 1.0, 0.3], [-0.2, 1.05, 0.22]]} r={0.014} color={GOLD} line={0.4} />
        <Joint name="armR" at={[-0.4, 0.96, 0]}>
          <Sculpt shape={UPPER_R} color="#4b4f59" />
          <Sculpt shape={FORE_R} color={STEEL} cell={0.036} />
          <Hand s={1.2} p={[-0.54, 0.4, 0.2]} rot={[-0.35, -0.2, 0]} color={SHADE} />
        </Joint>
        <Joint name="armL" at={[0.4, 0.96, 0]}>
          <Sculpt shape={UPPER_L} color="#4b4f59" />
          <Sculpt shape={FORE_L} color={STEEL} cell={0.036} />
        </Joint>
        <Pair>
          {(x) => (
            <G s={[x, 1, 1]}>
              <Sculpt shape={PAULDRON} color={STEEL} cell={0.036} />
              <Ball r={0.028} p={[0.4, 1.06, 0.15]} color={GOLD} line={0.4} />
              <Ball r={0.024} p={[0.47, 0.93, 0.155]} color={GOLD} line={0.4} />
            </G>
          )}
        </Pair>
        <BigHead at={[0, 1.08, 0]} s={1.2}>
          <Sculpt shape={HEAD} color={FUR} cell={0.036} />
          <Snout p={[0, 1.355, 0.595]} r={0.062} />
          <MouthLine points={[[0.17, 1.31, 0.32], [0.1, 1.262, 0.44], [0.0, 1.285, 0.545], [-0.1, 1.262, 0.44], [-0.17, 1.31, 0.32]]} />
          <Pair>{(x) => <Eye p={[x * 0.145, 1.475, 0.262]} r={0.090} />}</Pair>
          <Sculpt shape={HELM} color={STEEL} p={[0, 0.045, -0.02]} />
          <Ring r={0.385} tube={0.02} p={[0, 1.665, -0.07]} rot={[Math.PI / 2, 0, 0]} color={GOLD} line={0.4} />
          <Pair>{(x) => <Ball r={0.04} s={[0.5, 1, 1]} p={[x * 0.37, 1.6, -0.02]} color={GOLD} line={0.6} />}</Pair>
          <Cyl top={0.05} bottom={0.06} h={0.08} p={[0, 1.93, 0]} color={GOLD} line={0.6} />
          <Sculpt shape={PLUME} color={accent} p={[0, 0.06, -0.01]} />
        </BigHead>
        {/* dictionary shield, held in front by its edge */}
        <Joint name="book" at={BOOK_AT}>
          <G p={BOOK_AT} rot={[0, -0.5, 0.05]}>
            <Dictionary />
            <Hand grip s={1.25} p={[0.0, -0.04, -0.19]} rot={[0, 0.2, 0]} color={SHADE} />
          </G>
        </Joint>
      </Joint>
    </Detailed>
  );
}

const STAR: [number, number][] = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 ? 0.035 : 0.085;
  return [Math.sin((i / 10) * Math.PI * 2) * r, Math.cos((i / 10) * Math.PI * 2) * r];
});
