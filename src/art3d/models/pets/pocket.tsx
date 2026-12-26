import { Detailed } from "../../Detailed";
import { Ball, Box, Cyl, Eye, G, Joint, Pair, Tube, sided, type V3 } from "../../kit";
import { Sculpt, ball, both, limb, loop, paint, type Lump } from "../../sculpt";
import { BigHead, Hand, MouthLine, Snout } from "../flesh";

const FUR = "#9b98a3";
const DARK = "#3d3a42";
const PALE = "#e9e4e6";

const TAIL_AT: V3[] = [[-0.06, 0.3, -0.18], [-0.3, 0.2, -0.36], [-0.58, 0.26, -0.42], [-0.76, 0.5, -0.38], [-0.78, 0.76, -0.32]];
const between = (t: number): V3 => {
  const i = Math.min(TAIL_AT.length - 2, Math.floor(t));
  return TAIL_AT[i].map((v, n) => v + (TAIL_AT[i + 1][n] - v) * (t - i)) as V3;
};
const TAIL: Lump[] = [
  limb(TAIL_AT[0], TAIL_AT[1], 0.07, 0.13),
  limb(TAIL_AT[1], TAIL_AT[2], 0.13, 0.165, { k: 0.1 }),
  limb(TAIL_AT[2], TAIL_AT[3], 0.165, 0.15, { k: 0.1 }),
  limb(TAIL_AT[3], TAIL_AT[4], 0.15, 0.09, { k: 0.1 }),
  limb(TAIL_AT[4], [-0.72, 0.98, -0.3], 0.1, 0.005, { k: 0.06 }),
  // rings
  ...[1.15, 1.8, 2.45, 3.1].map((t) => {
    const [a, b] = [between(t - 0.1), between(t + 0.1)];
    return paint(between(t), [0.055, 0.26, 0.26], DARK, [0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])]);
  }),
  paint([-0.76, 0.9, -0.3], [0.2, 0.13, 0.2], DARK),
];
const LEG: Lump[] = [
  ball([0.16, 0.26, 0.0], [0.13, 0.16, 0.15]),
  limb([0.17, 0.2, 0.02], [0.17, 0.08, 0.03], 0.085, 0.07),
  ball([0.17, 0.05, 0.1], [0.08, 0.052, 0.14]),
  ...[-0.045, 0, 0.045].flatMap((x): Lump[] => [ball([0.17 + x, 0.045, 0.21], [0.028, 0.032, 0.045], { k: 0.015 }), limb([0.17 + x, 0.045, 0.245], [0.17 + x, 0.02, 0.29], 0.014, 0.003, { c: "#d8ccc4", k: 0.004 })]),
  paint([0.17, 0.02, 0.1], [0.2, 0.15, 0.3], DARK),
];
const BODY: Lump[] = [
  ball([0, 0.45, 0], [0.29, 0.29, 0.26]),
  ball([0, 0.68, 0.01], [0.23, 0.17, 0.19], { k: 0.12 }),
  ...both(limb([0.08, 0.82, 0.12], [0.07, 0.66, 0.24], 0.07, 0.005)),
  limb([0, 0.82, 0.12], [0, 0.62, 0.27], 0.075, 0.005),
  paint([0, 0.5, 0.28], [0.18, 0.34, 0.2], PALE),
];
const ARM_R: Lump[] = [limb([-0.22, 0.72, 0.02], [-0.35, 0.55, 0.06], 0.085, 0.068), limb([-0.35, 0.55, 0.06], [-0.28, 0.5, 0.24], 0.066, 0.05), paint([-0.27, 0.5, 0.24], 0.1, DARK)];
const ARM_L: Lump[] = [limb([0.22, 0.72, 0.02], [0.36, 0.56, 0.05], 0.085, 0.068), limb([0.36, 0.56, 0.05], [0.4, 0.68, 0.2], 0.066, 0.05), paint([0.4, 0.69, 0.21], 0.1, DARK)];
const HEAD: Lump[] = [
  ball([0, 1.08, -0.02], [0.32, 0.26, 0.28]),
  ball([0, 1.01, 0.1], [0.25, 0.17, 0.21]),
  limb([0, 1.03, 0.2], [0, 0.985, 0.42], 0.115, 0.05, { k: 0.08 }),
  limb([0, 0.94, 0.17], [0, 0.935, 0.34], 0.075, 0.036, { k: 0.06 }),
  ...both(
    ball([0.13, 1.18, 0.2], [0.1, 0.045, 0.06]),
    limb([0.24, 1.02, 0.02], [0.47, 0.9, -0.05], 0.12, 0.005),
    limb([0.25, 1.08, 0], [0.48, 1.05, -0.09], 0.1, 0.005, { k: 0.06 }),
    limb([0.2, 0.96, 0.06], [0.35, 0.8, 0.02], 0.1, 0.005, { k: 0.06 }),
    paint([0.3, 0.93, 0.1], [0.24, 0.13, 0.28], PALE),
    // white brows over the black bandit mask
    paint([0.15, 1.195, 0.24], [0.15, 0.055, 0.14], PALE, [0, 0, -0.25]),
    paint([0.17, 1.075, 0.22], [0.16, 0.075, 0.22], DARK, [0, 0, -0.35]),
  ),
  paint([0, 0.95, 0.32], [0.13, 0.08, 0.24], PALE),
  paint([0, 1.12, 0.3], [0.035, 0.18, 0.24], DARK),
];
const EAR: Lump[] = [
  ball([0, 0, 0], [0.1, 0.13, 0.06]),
  ball([0, 0.06, 0], [0.07, 0.1, 0.05]),
  paint([0, 0.02, 0.08], [0.06, 0.085, 0.055], DARK),
  paint([0, 0.15, 0], [0.1, 0.05, 0.1], PALE),
  limb([-0.03, -0.07, 0.04], [-0.02, 0.04, 0.065], 0.025, 0.003, { c: PALE, k: 0.01 }),
];
const SCARF: Lump[] = [
  loop([0, 0.84, 0.01], 0.17, 0.06),
  loop([0, 0.8, 0.03], 0.195, 0.045, { k: 0.02 }),
  ball([-0.1, 0.78, 0.2], [0.055, 0.045, 0.045], { k: 0.015 }),
  limb([-0.1, 0.78, 0.21], [-0.2, 0.62, 0.23], 0.03, 0.042, { k: 0.015 }),
  limb([-0.1, 0.78, 0.21], [-0.08, 0.6, 0.27], 0.03, 0.042, { k: 0.015 }),
];

/** Pocket, a raccoon treasure finder with a satchel. */
export function Pocket() {
  return (
    <Detailed>
      <Joint name="tail" at={[-0.06, 0.3, -0.18]}>
        <Sculpt shape={TAIL} color="#a7a3aa" cell={0.043} />
      </Joint>
      <Pair>
        {(x) => (
          <Joint name={sided("leg", x)} at={[x * 0.16, 0.28, 0]}>
            <Sculpt shape={LEG} color={FUR} cell={0.032} s={[x, 1, 1]} />
          </Joint>
        )}
      </Pair>
      <Joint name="torso" at={[0, 0.25, 0]}>
        <Sculpt shape={BODY} color={FUR} />
        {/* bulging satchel with treasure peeking out */}
        <Tube points={[[-0.2, 0.8, 0.06], [-0.12, 0.7, 0.21], [0.05, 0.55, 0.285], [0.22, 0.42, 0.23], [0.31, 0.36, 0.1]]} r={0.024} color="#5d3619" line={0.7} />
        <G p={[0.27, 0.32, 0.18]} rot={[0, 0.6, 0]}>
          <Ball r={0.06} s={[1, 1, 0.35]} p={[-0.05, 0.14, 0.0]} rot={[0, 0.3, 0]} color="#f2c84b" line={0.6} />
          <Cyl top={0.03} h={0.2} p={[0.06, 0.13, 0]} rot={[0, 0, -0.25]} color="#f3e4bf" line={0.6} />
          <Ball r={0.045} seg={6} s={[1, 1.4, 1]} p={[0.0, 0.15, -0.02]} color="#5fd0e8" line={0.6} />
          <Box size={[0.26, 0.21, 0.13]} color="#a86a34" round={0.05} line={0.8} />
          <Box size={[0.275, 0.1, 0.145]} p={[0, 0.045, 0.003]} color="#83491f" round={0.04} line={0.7} />
          <Box size={[0.05, 0.05, 0.02]} p={[0, -0.005, 0.08]} color="#d9a441" round={0.01} line={0.5} />
        </G>
        <Joint name="armR" at={[-0.22, 0.74, 0.02]}>
          <Sculpt shape={ARM_R} color={FUR} cell={0.032} />
          <Hand s={0.78} p={[-0.25, 0.485, 0.29]} rot={[-1.0, 0.4, 0.2]} color={DARK} />
        </Joint>
        {/* the other paw flips a coin */}
        <Joint name="armL" at={[0.22, 0.74, 0.02]}>
          <Sculpt shape={ARM_L} color={FUR} cell={0.032} />
          <Hand s={0.78} p={[0.41, 0.73, 0.24]} rot={[-2.3, 0, 0.1]} color={DARK} />
          <Cyl top={0.06} h={0.018} p={[0.42, 0.9, 0.3]} rot={[1.35, 0, 0.3]} color="#f2c84b" line={0.6} />
        </Joint>
        <Sculpt shape={SCARF} color="#2f7f8f" cell={0.031} />
        <BigHead at={[0, 0.8, 0]} s={1.16}>
          <Sculpt shape={HEAD} color="#a09ca5" cell={0.032} />
          <Snout p={[0, 1.01, 0.465]} r={0.045} />
          <MouthLine points={[[0.13, 0.985, 0.24], [0.075, 0.945, 0.34], [0, 0.96, 0.425], [-0.075, 0.945, 0.34], [-0.13, 0.985, 0.24]]} r={0.009} />
          <Pair>{(x) => <Eye p={[x * 0.132, 1.1, 0.21]} r={0.093} />}</Pair>
          <Pair>
            {(x) => (
              <Joint name={sided("ear", x)} at={[x * 0.22, 1.26, -0.05]}>
                <Sculpt shape={EAR} color={FUR} cell={0.028} p={[x * 0.235, 1.31, -0.05]} rot={[0, x * 0.2, x * -0.35]} s={[x, 1, 1]} />
              </Joint>
            )}
          </Pair>
        </BigHead>
      </Joint>
    </Detailed>
  );
}
