import { Detailed } from "../../Detailed";
import { Ball, Eye, Flat, G, Joint, Pair, Tube, sided, type V3 } from "../../kit";
import { Sculpt, ball, both, cut, limb, loop, paint, type Lump } from "../../sculpt";
import { BigHead, MouthLine } from "../flesh";

const SKIN = "#8fd488";
const DEEP = "#6cb56a";
const PALE = "#d9dd9a";
const HORN = "#3f8a4a";
const EDGE = "#cfe08a";

const foot = (x: number, z: number): Lump[] => [
  limb([x * 0.8, 0.27, z * 0.8], [x, 0.09, z], 0.125, 0.1),
  ball([x, 0.055, z + 0.03], [0.12, 0.055, 0.13], { k: 0.07 }),
  ...[-0.07, 0, 0.07].map((d) => limb([x + d, 0.045, z + 0.13], [x + d * 1.15, 0.025, z + 0.19], 0.03, 0.01, { c: "#efe3bd", k: 0.008 })),
  ...[[0.06, 0.14, 0.1], [-0.04, 0.17, 0.11], [0.1, 0.2, 0.03]].map(([a, y, b]) => paint([x + a, y, z + b], 0.035, DEEP)),
];
const FRONT = foot(0.4, 0.26);
const BACK = foot(0.38, -0.42);

/** One horn plate of the shell: a raised cone of rings, laid on the dome at an angle. */
const DOME = { p: [0, 0.26, -0.09] as V3, r: [0.55, 0.47, 0.59] as V3 };
const plate = (up: number, around: number, size: number): Lump[] => {
  const n: V3 = [Math.sin(up) * Math.sin(around), Math.cos(up), Math.sin(up) * Math.cos(around)];
  const at = (k: number) => n.map((v, i) => DOME.p[i] + v * DOME.r[i] * k) as V3;
  const rot: V3 = [Math.cos(around) * up, 0, -Math.sin(around) * up];
  return [
    ball(at(0.985), [size, 0.045, size], { rot, k: 0.012 }),
    ball(at(1.03), [size * 0.55, 0.04, size * 0.55], { rot, k: 0.06 }),
    paint(at(1), [size * 0.8, 0.2, size * 0.8], "#6cbf6f", rot),
  ];
};
const SHELL: Lump[] = [
  ball(DOME.p, DOME.r),
  cut(0.2),
  ...plate(0, 0, 0.19),
  ...[0, 1, 2, 3, 4, 5].flatMap((i) => plate(0.68, i * (Math.PI / 3) + 0.52, 0.185)),
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((i) => plate(1.2, i * ((Math.PI * 2) / 9), 0.15)),
  // moss where the flower grows
  ...[[0, 0.73, -0.09, 0.09], [0.1, 0.72, -0.03, 0.06], [-0.1, 0.71, -0.05, 0.065], [0.05, 0.71, -0.19, 0.06], [-0.13, 0.69, -0.16, 0.05], [0.18, 0.67, -0.12, 0.045]].map(([x, y, z, r]) => ball([x, y, z], [r, r * 0.6, r], { c: "#6fa03c", k: 0.02 })),
];
const RIM: Lump[] = [
  loop([0, 0.25, 0], 0.55, 0.055),
];
const PLASTRON: Lump[] = [ball([0, 0.2, -0.09], [0.5, 0.11, 0.54])];
const HEAD: Lump[] = [
  limb([0, 0.28, 0.32], [0, 0.44, 0.6], 0.135, 0.125),
  ball([0, 0.56, 0.66], [0.21, 0.185, 0.21], { k: 0.08 }),
  limb([0, 0.53, 0.76], [0, 0.5, 0.9], 0.125, 0.06, { k: 0.08 }),
  limb([0, 0.45, 0.72], [0, 0.44, 0.83], 0.1, 0.06, { k: 0.06 }),
  ...both(
    ball([0.1, 0.66, 0.74], [0.075, 0.04, 0.07], { k: 0.06 }),
    paint([0.16, 0.52, 0.74], [0.07, 0.05, 0.1], "#ff9fb0"),
    paint([0.03, 0.535, 0.96], [0.009, 0.009, 0.05], "#26301c"),
    paint([0.09, 0.73, 0.6], [0.045, 0.04, 0.05], DEEP),
    paint([0.15, 0.66, 0.54], [0.05, 0.05, 0.05], DEEP),
  ),
  paint([0, 0.74, 0.7], [0.03, 0.05, 0.05], DEEP),
  paint([0, 0.38, 0.72], [0.16, 0.1, 0.4], PALE),
];
const TAILTIP: Lump[] = [limb([0, 0.22, -0.6], [0, 0.12, -0.78], 0.06, 0.005)];

const PETAL: [number, number][] = [[0, 0], [0.05, 0.05], [0.075, 0.13], [0.06, 0.2], [0.012, 0.235], [0, 0.222], [-0.012, 0.235], [-0.06, 0.2], [-0.075, 0.13], [-0.05, 0.05]];
/** A ring of petals leaning out from the middle by `open` (0 closed, 1.6 flat). */
const Petals = ({ n, open, s, color, turn = 0 }: { n: number; open: number; s: number; color: string; turn?: number }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <G key={i} rot={[0, turn + (i / n) * Math.PI * 2, 0]}>
        <G p={[0, 0, 0.02]} rot={[open, 0, 0]} s={s}>
          <Flat outline={PETAL} depth={0.014} color={color} line={0.7} />
        </G>
      </G>
    ))}
  </>
);
const Leaf = ({ p, rot, s = 1 }: { p: V3; rot: V3; s?: number }) => (
  <G p={p} rot={rot} s={s}>
    <Flat outline={[[0, 0], [0.05, 0.05], [0.065, 0.12], [0.04, 0.2], [0, 0.26], [-0.04, 0.2], [-0.065, 0.12], [-0.05, 0.05]]} depth={0.014} color="#5c9a3f" line={0.7} />
    <Tube points={[[0, 0, 0.013], [0.004, 0.12, 0.016], [0, 0.24, 0.012]]} r={0.006} color="#3c6d2a" line={false} />
  </G>
);

/** Bloom, a turtle with a flower growing on its shell. */
export function Bloom() {
  return (
    <Detailed>
      <Pair>
        {(x) => (
          <group>
            <Joint name={sided("leg", x)} at={[x * 0.34, 0.27, 0.2]}>
              <Sculpt shape={FRONT} color={SKIN} cell={0.034} s={[x, 1, 1]} />
            </Joint>
            <Joint name={sided("leg", x === 1 ? -1 : 1)} at={[x * 0.32, 0.27, -0.34]}>
              <Sculpt shape={BACK} color={SKIN} cell={0.034} s={[x, 1, 1]} />
            </Joint>
          </group>
        )}
      </Pair>
      <Sculpt shape={TAILTIP} color={SKIN} />
      <Sculpt shape={PLASTRON} color={PALE} cell={0.048} />
      <Sculpt shape={SHELL} color={HORN} cell={0.036} />
      <Sculpt shape={RIM} color={EDGE} p={[0, 0, -0.09]} s={[1, 1, 1.07]} line={0.8} />
      {/* flower on top */}
      <Joint name="tail" at={[0, 0.72, -0.09]}>
        <Tube points={[[0, 0.7, -0.09], [0.02, 0.8, -0.1], [0, 0.9, -0.07]]} r={0.024} color="#4d8a35" line={0.7} />
        <Leaf p={[0.02, 0.75, -0.08]} rot={[0.35, 0.5, -1.15]} />
        <Leaf p={[-0.02, 0.75, -0.1]} rot={[0.2, -0.4, 1.2]} s={0.9} />
        <G p={[0, 0.9, -0.07]} rot={[0.5, 0.1, 0]} s={1.15}>
          <Petals n={7} open={1.3} s={1.12} color="#e85f93" />
          <Petals n={6} open={0.88} s={0.95} color="#f58ab0" turn={0.4} />
          <Petals n={5} open={0.45} s={0.72} color="#fbb6cd" turn={0.1} />
          <Ball r={0.055} s={[1, 0.8, 1]} p={[0, 0.045, 0]} color="#ffcf3f" line={0.5} />
          {[0, 1, 2, 3, 4, 5].map((i) => <Ball key={i} r={0.014} p={[Math.sin(i * 1.047) * 0.045, 0.1, Math.cos(i * 1.047) * 0.045]} color="#fff0a8" line={0.3} />)}
        </G>
      </Joint>
      <BigHead at={[0, 0.3, 0.38]} s={1.12}>
        <Sculpt shape={HEAD} color={SKIN} cell={0.029} />
        <MouthLine points={[[0.135, 0.52, 0.8], [0.085, 0.47, 0.875], [0.03, 0.47, 0.94], [-0.03, 0.47, 0.94], [-0.085, 0.47, 0.875], [-0.135, 0.52, 0.8]]} r={0.009} />
        <Pair>{(x) => <Eye p={[x * 0.112, 0.612, 0.785]} r={0.074} />}</Pair>
      </BigHead>
    </Detailed>
  );
}
