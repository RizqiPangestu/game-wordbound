import { Detailed } from "../../Detailed";
import { Ball, Eye, Flat, G, Joint, Pair, sided, type V3 } from "../../kit";
import { Sculpt, ball, both, limb, paint, type Lump } from "../../sculpt";
import { BigHead, MouthLine } from "../flesh";

const RED = "#e5533a";
const DEEP = "#c23a26";
const GOLD = "#ffd27a";
const HORN = "#ead6a4";
const CLAW = "#2b1c18";

const claws = (at: V3, d: V3, spread: number): Lump[] => [-1, 0, 1].flatMap((i): Lump[] => {
  const a: V3 = [at[0] + i * spread, at[1], at[2]];
  const b: V3 = [a[0] + d[0] + i * spread * 0.4, a[1] + d[1], a[2] + d[2]];
  return [ball(a, 0.036, { k: 0.02 }), limb(a, b, 0.025, 0.003, { c: CLAW, k: 0.005 })];
});
const LEG: Lump[] = [
  ball([0.2, 0.26, 0.0], [0.13, 0.16, 0.16]),
  limb([0.21, 0.2, 0.02], [0.2, 0.07, 0.06], 0.085, 0.065),
  ball([0.2, 0.05, 0.12], [0.085, 0.05, 0.12]),
  ...claws([0.2, 0.045, 0.21], [0, -0.025, 0.08], 0.05),
];
const ARM: Lump[] = [limb([0.27, 0.66, 0.08], [0.38, 0.52, 0.16], 0.08, 0.058), limb([0.38, 0.52, 0.16], [0.33, 0.45, 0.31], 0.058, 0.05), ...claws([0.32, 0.435, 0.34], [0, -0.05, 0.055], 0.038)];
/** Along the back, from the neck down the tail. */
const SPINES: Lump[] = ([[0.86, -0.2, 0.13], [0.72, -0.31, 0.14], [0.56, -0.36, 0.13], [0.42, -0.35, 0.1]] as const).map(([y, z, l]) => limb([0, y, z], [0, y + l * 0.6, z - l], 0.05, 0.004, { c: GOLD, k: 0.012 }));
const BODY: Lump[] = [
  ball([0, 0.45, 0], [0.31, 0.32, 0.29]),
  ball([0, 0.68, 0.02], [0.24, 0.2, 0.21], { k: 0.12 }),
  limb([0, 0.75, 0.02], [0, 0.95, 0.03], 0.17, 0.16, { k: 0.1 }),
  paint([0, 0.5, -0.36], [0.2, 0.5, 0.2], DEEP),
];
/** Belly plates, one over the next. */
const PLATES: Lump[] = [0, 1, 2, 3, 4, 5].map((i) => {
  const y = 0.84 - i * 0.11;
  const wide = [0.12, 0.155, 0.185, 0.2, 0.19, 0.14][i];
  return ball([0, y, [0.115, 0.13, 0.155, 0.175, 0.17, 0.13][i]], [wide, 0.074, 0.135], { k: 0.008 });
});
const TAIL: Lump[] = [
  limb([0, 0.36, -0.2], [-0.3, 0.2, -0.4], 0.17, 0.13),
  limb([-0.3, 0.2, -0.4], [-0.62, 0.24, -0.4], 0.13, 0.095, { k: 0.1 }),
  limb([-0.62, 0.24, -0.4], [-0.82, 0.48, -0.3], 0.095, 0.06, { k: 0.1 }),
  limb([-0.82, 0.48, -0.3], [-0.82, 0.68, -0.24], 0.06, 0.04, { k: 0.08 }),
  ...([[-0.24, 0.36, -0.42, 0], [-0.42, 0.32, -0.44, 0], [-0.6, 0.32, -0.43, 0], [-0.76, 0.42, -0.36, 0]] as const).map(([x, y, z]) => limb([x, y, z], [x - 0.09, y + 0.09, z - 0.05], 0.04, 0.004, { c: GOLD, k: 0.012 })),
];
const HEAD: Lump[] = [
  ball([0, 1.1, 0], [0.29, 0.25, 0.28]),
  ball([0, 1.02, 0.14], [0.22, 0.15, 0.2]),
  // snout with raised nostrils
  limb([0, 1.07, 0.2], [0, 1.035, 0.46], 0.155, 0.1, { k: 0.1 }),
  ...both(
    ball([0.062, 1.105, 0.5], [0.052, 0.042, 0.055], { k: 0.035 }),
    paint([0.07, 1.115, 0.55], [0.02, 0.018, 0.035], "#260c0a"),
    ball([0.15, 1.235, 0.18], [0.1, 0.045, 0.1], { k: 0.07 }),
    // frills behind the cheeks
    limb([0.24, 1.08, -0.04], [0.45, 1.13, -0.17], 0.07, 0.004, { k: 0.07 }),
    limb([0.23, 1.0, -0.04], [0.4, 0.95, -0.15], 0.065, 0.004, { k: 0.07 }),
    paint([0.43, 1.05, -0.16], [0.11, 0.2, 0.1], GOLD),
    ball([0.12, 0.985, 0.36], [0.03, 0.025, 0.04], { k: 0.07 }),
  ),
  limb([0, 1.3, 0.12], [0, 1.4, 0.03], 0.05, 0.004, { c: GOLD, k: 0.012 }),
  limb([0, 1.32, -0.04], [0, 1.44, -0.16], 0.055, 0.004, { c: GOLD, k: 0.012 }),
  limb([0, 1.24, -0.19], [0, 1.33, -0.33], 0.055, 0.004, { c: GOLD, k: 0.012 }),
  paint([0, 1.32, -0.05], [0.12, 0.14, 0.4], DEEP),
];
const JAW: Lump[] = [limb([0, 0.955, 0.12], [0, 0.94, 0.42], 0.12, 0.08), paint([0, 0.87, 0.3], [0.2, 0.09, 0.4], GOLD)];
const HORNS: Lump[] = [
  limb([0.13, 1.28, -0.06], [0.2, 1.44, -0.16], 0.052, 0.042),
  limb([0.2, 1.44, -0.16], [0.24, 1.6, -0.16], 0.042, 0.004, { k: 0.05 }),
  paint([0.13, 1.27, -0.05], 0.09, "#8a5c36"),
];
const WING_BONE: Lump[] = [
  limb([0, 0, 0], [0.17, 0.27, 0], 0.045, 0.032),
  limb([0.17, 0.27, 0], [0.56, 0.5, 0], 0.032, 0.01, { k: 0.02 }),
  limb([0.17, 0.27, 0], [0.61, 0.2, 0], 0.027, 0.009, { k: 0.02 }),
  limb([0.17, 0.27, 0], [0.46, -0.06, 0], 0.025, 0.009, { k: 0.02 }),
  limb([0.17, 0.27, 0], [0.13, 0.39, 0.01], 0.026, 0.003, { c: HORN, k: 0.01 }),
];

/** Sparky, a little fire dragon. Hovers. */
export function Sparky() {
  return (
    <Detailed>
      {/* tail with a burning tip */}
      <Joint name="tail" at={[0, 0.36, -0.2]}>
        <Sculpt shape={TAIL} color={RED} />
        <Flat outline={[[0, -0.14], [0.1, -0.06], [0.12, 0.05], [0.06, 0.12], [0.07, 0.24], [-0.01, 0.16], [-0.05, 0.33], [-0.1, 0.12], [-0.13, 0.02], [-0.09, -0.09]]} depth={0.09} p={[-0.82, 0.83, -0.22]} color="#ff7a1c" glow line={0.8} />
        <Flat outline={[[0, -0.1], [0.06, -0.03], [0.05, 0.06], [0, 0.04], [-0.03, 0.17], [-0.07, 0.03], [-0.05, -0.06]]} depth={0.13} p={[-0.825, 0.81, -0.22]} color="#ffd23e" glow line={false} />
        <Ball r={0.035} s={[1, 1.5, 1]} p={[-0.82, 0.78, -0.145]} color="#fff6cf" glow line={false} />
      </Joint>
      {/* bat wings: skin between long finger bones */}
      <Pair>
        {(x) => (
          <Joint name={sided("wing", x)} at={[x * 0.16, 0.76, -0.22]}>
            <G p={[x * 0.16, 0.76, -0.24]} rot={[0.25, x * 0.75, x * -0.12]} s={[x * 1.15, 1.15, 1.15]}>
              <Flat outline={[[0, 0], [0.17, 0.27], [0.56, 0.5], [0.535, 0.36], [0.61, 0.2], [0.5, 0.1], [0.46, -0.06], [0.31, -0.06], [0.16, -0.14], [0.06, -0.1]]} depth={0.014} color="#8a4fd0" line={0.8} />
              <Sculpt shape={WING_BONE} color={RED} cell={0.022} line={0.6} />
            </G>
          </Joint>
        )}
      </Pair>
      <Pair>
        {(x) => (
          <Joint name={sided("leg", x)} at={[x * 0.18, 0.28, 0]}>
            <Sculpt shape={LEG} color={RED} cell={0.032} s={[x, 1, 1]} />
          </Joint>
        )}
      </Pair>
      <Joint name="torso" at={[0, 0.25, 0]}>
        <Sculpt shape={BODY} color={RED} />
        <Sculpt shape={SPINES} color={GOLD} cell={0.030} line={0.8} />
        <Sculpt shape={PLATES} color={GOLD} cell={0.031} line={0.6} />
        <Pair>
          {(x) => (
            <Joint name={sided("arm", x)} at={[x * 0.25, 0.68, 0.06]}>
              <Sculpt shape={ARM} color={RED} cell={0.029} s={[x, 1, 1]} />
            </Joint>
          )}
        </Pair>
        <BigHead at={[0, 0.85, 0]} s={1.14}>
          <Sculpt shape={HEAD} color={RED} cell={0.032} />
          <Pair>{(x) => <Sculpt shape={HORNS} color={HORN} cell={0.026} s={[x, 1, 1]} line={0.8} />}</Pair>
          <Joint name="jaw" at={[0, 0.97, 0.12]}>
            <Sculpt shape={JAW} color={RED} cell={0.032} />
          </Joint>
          <MouthLine points={[[0.17, 1.03, 0.22], [0.125, 0.985, 0.38], [0.06, 0.985, 0.52], [0, 0.98, 0.545], [-0.06, 0.985, 0.52], [-0.125, 0.985, 0.38], [-0.17, 1.03, 0.22]]} />
          <Pair>{(x) => <Ball r={0.02} s={[0.8, 1.8, 0.8]} p={[x * 0.085, 0.965, 0.5]} color="#fff8ea" line={0.4} />}</Pair>
          <Pair>{(x) => <Eye p={[x * 0.145, 1.155, 0.2]} r={0.105} />}</Pair>
          {/* its breath of fire */}
          <Joint name="flame" at={[0, 0.94, 0.5]} hidden>
            <Ball r={0.1} p={[0, 0.94, 0.62]} color="#fff3b0" glow line={false} />
            <Ball r={0.16} p={[0, 0.96, 0.78]} color="#ffd23e" glow line={0.8} />
            <Ball r={0.2} p={[0, 0.94, 0.99]} color="#ff8a24" glow line={0.8} />
            <Ball r={0.15} p={[0.05, 0.94, 0.98]} s={[1.3, 1, 1]} color="#ffd23e" glow line={false} />
            <Ball r={0.1} p={[0.05, 1.0, 1.12]} color="#ff6a1a" glow line={0.8} />
          </Joint>
        </BigHead>
      </Joint>
    </Detailed>
  );
}
