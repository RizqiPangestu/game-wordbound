import { useMemo } from "react";
import { Detailed } from "../../Detailed";
import { Ball, Box, Cone, Cyl, Eye, G, Joint, Lathe, Pair, Ring, Tube, sided, type V3 } from "../../kit";
import { Sculpt, ball, both, limb, loop, paint, type Lump } from "../../sculpt";
import { BigHead, Feather, Hand, MouthLine, Snout } from "../flesh";
import type { HeroModelProps } from "../heroes";

const FOX = { fur: "#ef8434", deep: "#ef8434", cream: "#fbeedd", dark: "#3a241c" };
const PIP_LEG: Lump[] = [limb([0.13, 0.46, 0], [0.155, 0.27, 0.03], 0.125, 0.1)];
const BOOT: Lump[] = [
  limb([0.155, 0.3, 0.02], [0.155, 0.09, 0], 0.098, 0.085),
  ball([0.155, 0.075, 0.1], [0.095, 0.075, 0.15]),
  loop([0.155, 0.3, 0.02], 0.09, 0.028, { k: 0.02 }),
  paint([0.155, 0, 0.06], [0.3, 0.035, 0.4], "#2a1a12"),
];
const PIP_SHIRT: Lump[] = [
  limb([0, 0.56, 0], [0, 0.9, 0.01], 0.235, 0.215),
  ball([0, 0.84, 0.03], [0.27, 0.17, 0.2]),
  ...both(ball([0.23, 0.92, 0], 0.1)),
];
const PIP_VEST: Lump[] = [
  limb([0, 0.55, 0], [0, 0.88, 0.0], 0.258, 0.235),
  ball([0, 0.83, 0.02], [0.285, 0.17, 0.212]),
  // The shirt shows down the front.
  paint([0, 0.98, 0.26], [0.115, 0.36, 0.2], "#efe3cb"),
];
const PIP_SCARF = (c: string): Lump[] => [
  loop([0, 1.03, 0.01], 0.17, 0.075, { c }),
  loop([0, 0.985, 0.03], 0.21, 0.06, { c, k: 0.025 }),
  ball([0.13, 0.96, 0.22], [0.07, 0.06, 0.055], { c, k: 0.02 }),
  limb([0.14, 0.95, 0.24], [0.2, 0.7, 0.29], 0.045, 0.06, { c, k: 0.02 }),
  limb([0.18, 0.95, 0.2], [0.29, 0.77, 0.22], 0.04, 0.055, { c, k: 0.02 }),
];
const FOX_HEAD: Lump[] = [
  ball([0, 1.46, -0.02], [0.345, 0.315, 0.33]),
  ball([0, 1.36, 0.14], [0.26, 0.19, 0.24]),
  // muzzle and chin
  limb([0, 1.37, 0.26], [0, 1.325, 0.56], 0.135, 0.058, { k: 0.09 }),
  limb([0, 1.27, 0.24], [0, 1.262, 0.46], 0.085, 0.042, { k: 0.06 }),
  // brows and ruffs of cheek fur
  ...both(
    ball([0.15, 1.57, 0.25], [0.1, 0.05, 0.07]),
    limb([0.26, 1.38, 0.06], [0.52, 1.25, -0.04], 0.13, 0.004),
    limb([0.24, 1.32, 0.07], [0.43, 1.12, -0.01], 0.11, 0.004, { k: 0.06 }),
    limb([0.27, 1.46, 0], [0.5, 1.42, -0.12], 0.11, 0.004, { k: 0.06 }),
    limb([0.13, 1.27, 0.12], [0.24, 1.07, 0.1], 0.09, 0.004, { k: 0.06 }),
  ),
  limb([0, 1.75, 0.05], [0.03, 1.8, 0.3], 0.06, 0.004),
  // white cheeks, muzzle and chin; darker bridge
  ...both(paint([0.27, 1.24, 0.17], [0.27, 0.165, 0.27], FOX.cream), paint([0.13, 1.65, 0.3], [0.06, 0.035, 0.1], FOX.cream)),
  paint([0, 1.235, 0.36], [0.2, 0.115, 0.32], FOX.cream),
  paint([0, 1.42, 0.42], [0.05, 0.08, 0.2], FOX.deep),
];
const FOX_EAR: Lump[] = [
  limb([0, 0, 0], [0.02, 0.42, 0], 0.17, 0.012),
  ball([0, 0, -0.03], [0.17, 0.12, 0.16]),
  paint([0, 0.1, 0.2], [0.095, 0.24, 0.16], FOX.dark),
  paint([0.02, 0.46, 0], [0.1, 0.13, 0.3], FOX.dark),
  limb([-0.05, -0.02, 0.12], [-0.03, 0.18, 0.15], 0.035, 0.004, { c: FOX.cream, k: 0.02 }),
  limb([0.03, -0.02, 0.12], [0.05, 0.13, 0.15], 0.035, 0.004, { c: FOX.cream, k: 0.02 }),
];
const FOX_TAIL: Lump[] = [
  limb([-0.06, 0.42, -0.2], [-0.32, 0.32, -0.38], 0.06, 0.13),
  limb([-0.32, 0.32, -0.38], [-0.62, 0.48, -0.44], 0.13, 0.19, { k: 0.1 }),
  limb([-0.62, 0.48, -0.44], [-0.76, 0.82, -0.4], 0.19, 0.155, { k: 0.1 }),
  limb([-0.76, 0.82, -0.4], [-0.66, 1.2, -0.34], 0.155, 0.006, { k: 0.1 }),
  limb([-0.7, 0.5, -0.44], [-0.98, 0.74, -0.42], 0.13, 0.005, { k: 0.07 }),
  limb([-0.78, 0.76, -0.4], [-0.9, 1.05, -0.38], 0.11, 0.005, { k: 0.07 }),
  paint([-0.7, 1.13, -0.36], [0.34, 0.25, 0.3], FOX.cream),
];
const SLEEVE_L: Lump[] = [limb([0.25, 0.92, 0.01], [0.4, 0.74, 0.02], 0.1, 0.088), loop([0.4, 0.72, 0.02], 0.055, 0.045, { k: 0.02 })];
const SLEEVE_R: Lump[] = [limb([-0.25, 0.92, 0.01], [-0.43, 0.76, 0.08], 0.1, 0.09), ball([-0.45, 0.76, 0.1], 0.1, { k: 0.02 })];
const FOREARM_L: Lump[] = [limb([0.4, 0.74, 0.02], [0.46, 0.52, 0.1], 0.075, 0.058), paint([0.47, 0.5, 0.1], 0.13, FOX.dark)];
const FOREARM_R: Lump[] = [limb([-0.45, 0.77, 0.1], [-0.6, 0.92, 0.21], 0.076, 0.056), paint([-0.62, 0.95, 0.22], 0.13, FOX.dark)];
const HAT: [number, number][] = [[0, -0.04], [0.3, -0.045], [0.45, -0.065], [0.59, 0.0], [0.58, 0.02], [0.46, -0.03], [0.32, 0], [0.3, 0.05], [0.27, 0.25], [0.2, 0.33], [0.1, 0.33], [0, 0.3]];

/** A feather pen, nib down. */
function Quill({ p, rot }: { p: V3; rot: V3 }) {
  return (
    <G p={p} rot={rot}>
      <Feather len={0.86} w={0.13} color="#fbf6ea" shaft="#d9c08a" />
      <Cyl top={0.02} bottom={0.024} h={0.2} p={[0, -0.03, 0]} color="#8a5a2b" line={0.7} />
      <Cyl top={0.034} bottom={0.03} h={0.07} p={[0, -0.12, 0]} color="#d9a441" line={0.7} />
      <Cone r={0.03} h={0.13} p={[0, -0.21, 0]} rot={[Math.PI, 0, 0]} color="#e8bf5a" line={0.7} />
      <Cone r={0.017} h={0.06} p={[0, -0.255, 0]} rot={[Math.PI, 0, 0]} color="#1d2a5c" line={false} />
    </G>
  );
}

/** Pip, a fox adventurer with an explorer hat, a satchel and a word-slinging quill. */
export function Pip({ accent }: HeroModelProps) {
  const scarf = useMemo(() => PIP_SCARF(accent), [accent]);
  return (
    <Detailed>
      <Joint name="tail" at={[-0.06, 0.42, -0.2]}>
        <Sculpt shape={FOX_TAIL} color={FOX.fur} cell={0.050} />
      </Joint>
      <Pair>
        {(x) => (
          <Joint name={sided("leg", x)} at={[x * 0.13, 0.44, 0]}>
            <G s={[x, 1, 1]}>
              <Sculpt shape={PIP_LEG} color="#6e5a3c" />
              <Sculpt shape={BOOT} color="#6b3f22" cell={0.034} />
              <Tube points={[[0.07, 0.2, 0.09], [0.15, 0.21, 0.125], [0.24, 0.2, 0.08]]} r={0.012} color="#c99a5b" line={false} />
              <Tube points={[[0.075, 0.15, 0.115], [0.15, 0.165, 0.16], [0.235, 0.15, 0.115]]} r={0.012} color="#c99a5b" line={false} />
            </G>
          </Joint>
        )}
      </Pair>
      <Joint name="torso" at={[0, 0.4, 0]}>
        <Sculpt shape={PIP_SHIRT} color="#efe3cb" />
        <Sculpt shape={PIP_VEST} color="#7d4f2a" cell={0.034} />
        {[0.74, 0.64].map((y) => <Ball key={y} r={0.018} p={[0.015, y, 0.275]} color="#d9a441" line={0.4} />)}
        {/* belt */}
        <Ring r={0.262} tube={0.03} p={[0, 0.52, 0]} rot={[Math.PI / 2, 0, 0]} s={[1, 1, 1.4]} color="#4a2c18" line={0.6} />
        <Box size={[0.11, 0.1, 0.03]} p={[0, 0.52, 0.292]} color="#d9a441" round={0.012} line={0.7} />
        <Box size={[0.06, 0.05, 0.035]} p={[0, 0.52, 0.296]} color="#4a2c18" round={0.008} line={false} />
        {/* satchel on its strap */}
        <Tube points={[[-0.23, 0.97, 0.1], [-0.13, 0.86, 0.245], [0.05, 0.7, 0.285], [0.24, 0.55, 0.19], [0.33, 0.5, 0.08]]} r={0.024} color="#4a2c18" line={0.7} />
        <G p={[0.35, 0.44, 0.12]} rot={[0, 0.9, 0]}>
          <Box size={[0.27, 0.23, 0.12]} color="#96602f" line={0.8} />
          <Box size={[0.285, 0.13, 0.135]} p={[0, 0.06, 0.004]} color="#7d4a22" line={0.7} />
          <Box size={[0.04, 0.09, 0.02]} p={[0, 0, 0.074]} color="#4a2c18" line={false} round={0.008} />
          <Box size={[0.055, 0.04, 0.02]} p={[0, -0.01, 0.08]} color="#d9a441" line={0.4} round={0.008} />
          <Cyl top={0.03} h={0.24} p={[-0.06, 0.13, 0]} rot={[0, 0, 0.12]} color="#f3e4bf" line={0.6} />
        </G>
        <Joint name="armL" at={[0.26, 0.92, 0.01]}>
          <Sculpt shape={FOREARM_L} color={FOX.fur} />
          <Sculpt shape={SLEEVE_L} color="#efe3cb" />
          <Hand p={[0.475, 0.46, 0.11]} rot={[-0.25, 0.3, 0.12]} color={FOX.dark} />
        </Joint>
        <Joint name="armR" at={[-0.26, 0.9, 0.02]}>
          <Sculpt shape={FOREARM_R} color={FOX.fur} />
          <Sculpt shape={SLEEVE_R} color="#efe3cb" />
          <Joint name="weapon" at={[-0.62, 0.93, 0.22]}>
            <Hand grip p={[-0.625, 0.965, 0.22]} rot={[0.2, 0, 0.3]} color={FOX.dark} />
            <Quill p={[-0.65, 1.06, 0.29]} rot={[0.2, 0, 0.3]} />
          </Joint>
        </Joint>
        <Sculpt shape={scarf} color={accent} cell={0.036} />
        <BigHead at={[0, 1.08, 0]} s={1.2}>
          <Sculpt shape={FOX_HEAD} color={FOX.fur} cell={0.036} />
          <Snout p={[0, 1.355, 0.615]} r={0.055} />
          <MouthLine points={[[0.17, 1.33, 0.3], [0.1, 1.285, 0.44], [0.0, 1.3, 0.555], [-0.1, 1.285, 0.44], [-0.17, 1.33, 0.3]]} />
          <Pair>{(x) => <Eye p={[x * 0.145, 1.49, 0.262]} r={0.100} />}</Pair>
          <Pair>
            {(x) => (
              <Joint name={sided("ear", x)} at={[x * 0.24, 1.74, -0.12]}>
                <Sculpt shape={FOX_EAR} color={FOX.fur} cell={0.036} p={[x * 0.27, 1.78, -0.13]} rot={[-0.08, x * 0.25, x * -0.3]} s={[x, 1, 0.55]} />
              </Joint>
            )}
          </Pair>
          {/* explorer hat with a dented crown */}
          <G p={[0, 1.735, 0.0]} rot={[-0.06, 0, 0.05]}>
            <Lathe smooth outline={HAT} s={[0.86, 0.9, 0.92]} color="#b98a4e" seg={36} line={0.9} />
            <Cyl top={0.262} bottom={0.274} h={0.07} p={[0, 0.055, 0]} s={[1, 1, 1.07]} color="#4a2c18" line={0.4} seg={32} />
            <Feather p={[0.24, 0.05, 0.1]} rot={[-0.5, 0.5, -0.5]} len={0.34} w={0.05} color={accent} shaft="#fbf6ea" />
          </G>
        </BigHead>
      </Joint>
    </Detailed>
  );
}
