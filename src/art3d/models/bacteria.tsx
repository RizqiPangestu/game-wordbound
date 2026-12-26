import { Ball, Capsule, Cyl, Eye, INK, Joint, Lathe, Tube, type V3 } from "../kit";
import { Crown, Eyes, Head, Mouth, Shot, Torso } from "./parts";

/** The petri dish's enemies. */

/** Points spread evenly over a ball. */
const SPREAD = (n: number): V3[] => Array.from({ length: n }, (_, i) => {
  const y = 1 - ((i + 0.5) / n) * 2;
  const a = i * 2.39996;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

/** Germlet: green, hairy and always about to sneeze. */
export function Germ() {
  return (
    <Torso y={0.15}>
      <Ball r={0.62} s={[1, 0.98, 0.95]} p={[0, 0.72, 0]} color="#7fd64a" />
      {SPREAD(22).filter(([, , z]) => z < 0.72).map(([x, y, z], i) => (
        <Joint key={i} name={`wave${i % 6}`} at={[x * 0.58, 0.72 + y * 0.58, z * 0.55]}>
          <Tube points={[[x * 0.58, 0.72 + y * 0.58, z * 0.55], [x * 0.72, 0.74 + y * 0.72, z * 0.68], [x * 0.8, 0.82 + y * 0.78, z * 0.76]]} r={0.035} color="#4c9f38" line={0.5} />
        </Joint>
      ))}
      <Eyes x={0.19} y={0.86} z={0.5} r={0.14} />
      <Joint name="jaw" at={[0, 0.6, 0.5]}><Ball r={0.11} s={[1.2, 0.7, 0.5]} p={[0, 0.55, 0.57]} color="#2f5a1c" line={0.5} /></Joint>
      <Ball r={0.07} s={[0.7, 1.3, 0.7]} p={[0.04, 0.68, 0.62]} color="#c8f5ff" line={0.5} />
      <Shot at={[0, 0.55, 0.65]}>{SPREAD(7).map(([x, y, z], i) => <Ball key={i} r={0.07 + (i % 3) * 0.03} p={[x * 0.25, y * 0.22, z * 0.3]} color="#c8ff8a" line={0.6} />)}</Shot>
    </Torso>
  );
}

/** Spore Puff: a mushroom that never stops shedding. */
export function Spore() {
  return (
    <group>
      <Cyl top={0.2} bottom={0.27} h={0.65} p={[0, 0.32, 0]} color="#f3e2c0" />
      <Head at={[0, 0.6, 0]}>
        <Lathe outline={[[0, 0.55], [0.6, 0.5], [0.72, 0.62], [0.68, 0.95], [0.45, 1.3], [0.2, 1.42], [0, 1.45]]} smooth color="#b266d0" />
        {([[0.3, 1.2, 0.4, 0.12], [-0.38, 1.12, 0.38, 0.14], [0.0, 1.4, 0.1, 0.11], [0.58, 0.95, 0.2, 0.1], [-0.6, 0.85, 0.1, 0.09]] as const).map(([x, y, z, r]) => <Ball key={x} r={r} s={[1, 1, 0.6]} p={[x, y, z]} color="#ecc6f5" line={0.5} />)}
        <Eyes x={0.18} y={0.9} z={0.6} r={0.12} />
        <Mouth p={[0, 0.7, 0.7]} w={0.14} curve={-0.04} />
      </Head>
      <Joint name="spin" at={[0, 1.5, 0]}>{[0, 1, 2, 3].map((i) => <Ball key={i} r={0.05 + (i % 2) * 0.03} p={[Math.cos(i * 1.57) * 0.6, 1.5 + (i % 2) * 0.2, Math.sin(i * 1.57) * 0.6]} color="#d9a0ea" line={0.5} />)}</Joint>
      <Shot at={[0, 0.95, 0.5]}>{SPREAD(9).map(([x, y, z], i) => <Ball key={i} r={0.09 + (i % 3) * 0.04} p={[x * 0.4, y * 0.35, z * 0.4]} color="#d9a0ea" line={0.6} />)}</Shot>
    </group>
  );
}

/** Amoeba: it has no plan, only a nucleus. */
export function Amoeba() {
  const jelly = "#74cfc6";
  return (
    <Torso y={0.05}>
      <Ball r={0.6} s={[1.15, 0.8, 0.95]} p={[0, 0.55, 0]} color={jelly} />
      {([[-0.6, 0.35, 0.1, 0.32], [0.6, 0.35, 0.1, 0.34], [-0.4, 0.85, 0, 0.32], [0.4, 0.85, 0, 0.3], [0, 1.0, 0, 0.32], [0.05, 0.25, 0.45, 0.28], [0, 0.4, -0.5, 0.35]] as const).map(([x, y, z, r], i) => (
        <Joint key={i} name={`wave${i % 6}`} at={[x * 0.5, y * 0.8, z * 0.5]}><Ball r={r} p={[x, y, z]} color={jelly} /></Joint>
      ))}
      <Ball r={0.52} s={[1.2, 0.85, 0.9]} p={[0, 0.58, 0.16]} color={jelly} line={false} />
      <Ball r={0.17} p={[0.32, 0.42, 0.58]} color="#2f8f86" line={0.7} /><Ball r={0.07} p={[0.28, 0.46, 0.72]} color="#1b5a54" line={false} />
      <Eyes x={0.16} y={0.78} z={0.55} r={0.11} />
      <Joint name="jaw" at={[-0.05, 0.6, 0.6]}><Mouth p={[-0.05, 0.56, 0.68]} w={0.13} curve={-0.04} /></Joint>
      <Shot at={[0, 0.5, 0.5]}><Ball r={0.34} s={[1.1, 1, 1.4]} p={[0, 0, 0.2]} color={jelly} /><Ball r={0.33} p={[0, 0, 0.5]} color={jelly} /></Shot>
    </Torso>
  );
}

/** Rodster: a capsule with somewhere to be. */
export function Bacillus() {
  return (
    <Torso y={0.6}>
      <Capsule r={0.36} len={0.85} p={[0, 0.65, -0.1]} rot={[Math.PI / 2, 0, 0]} color="#f0a050" />
      <Ball r={0.1} s={[0.8, 0.5, 3]} p={[0.12, 0.98, 0]} color="#ffd9a8" line={false} />
      {[-0.12, 0.12].map((x, i) => <Joint key={x} name={`wave${i}`} at={[x, 0.65, -0.85]}><Tube points={[[x, 0.65, -0.8], [x + 0.12, 0.8, -1.05], [x - 0.08, 0.6, -1.3], [x + 0.1, 0.78, -1.55]]} r={0.04} color="#c9702a" /></Joint>)}
      <Eyes x={0.17} y={0.76} z={0.6} r={0.12} />
      <Joint name="jaw" at={[0, 0.55, 0.6]}><Mouth p={[0, 0.5, 0.69]} w={0.12} curve={-0.03} /></Joint>
    </Torso>
  );
}

/** Spiky Virion. */
export function Virus() {
  return (
    <Torso y={0.8}>
      <Joint name="spikes" at={[0, 0.85, 0]}>
        {SPREAD(16).filter(([, , z]) => z < 0.8).map(([x, y, z], i) => (
          <group key={i}>
            <Tube points={[[x * 0.5, 0.85 + y * 0.5, z * 0.5], [x * 0.66, 0.85 + y * 0.66, z * 0.66], [x * 0.8, 0.85 + y * 0.8, z * 0.8]]} r={0.04} color="#8a2a48" line={0.6} />
            <Ball r={0.1} p={[x * 0.84, 0.85 + y * 0.84, z * 0.84]} color="#ff5f86" />
          </group>
        ))}
      </Joint>
      <Ball r={0.55} seg={8} p={[0, 0.85, 0]} color="#c43e66" />
      <Eyes x={0.19} y={0.95} z={0.45} r={0.11} glow="#ffe14d" />
      <Mouth p={[0, 0.68, 0.54]} w={0.15} curve={0.05} r={0.025} />
    </Torso>
  );
}

/** Mother Colony: a sack of germs, and the crowned one is in charge. */
export function Colony() {
  const germs: { p: V3; r: number; color: string }[] = [
    { p: [-0.46, 0.42, 0.5], r: 0.32, color: "#8fd64a" },
    { p: [0.48, 0.45, 0.48], r: 0.31, color: "#e0609a" },
    { p: [0, 0.38, 0.72], r: 0.34, color: "#4fb8c0" },
    { p: [-0.32, 0.95, 0.42], r: 0.29, color: "#f0a050" },
    { p: [0.34, 0.98, 0.42], r: 0.29, color: "#a860d0" },
  ];
  return (
    <group>
      <Torso y={0.05}>
        <Ball r={0.85} s={[1.08, 0.98, 0.9]} p={[0, 0.78, -0.12]} color="#8d8499" />
        {germs.map(({ p, r, color }, i) => (
          <Joint key={i} name={`germ${i}`} at={[p[0] * 0.6, p[1], 0.1]}>
            <Ball r={r} p={p} color={color} />
            <Eye p={[p[0], p[1] + 0.06, p[2] + r * 0.82]} r={0.11} angry={p[0] > 0 ? 1 : -1} />
          </Joint>
        ))}
        <Head at={[0, 1.3, 0.1]}>
          <Ball r={0.33} p={[0, 1.52, 0.18]} color="#8fd64a" />
          <Eyes x={0.12} y={1.58} z={0.44} r={0.085} glow="#ff5a5a" />
          <Joint name="jaw" at={[0, 1.42, 0.44]}><Ball r={0.08} s={[1.4, 0.7, 0.5]} p={[0, 1.4, 0.49]} color={INK} line={false} /></Joint>
          <Crown p={[0, 1.86, 0.14]} r={0.25} />
        </Head>
      </Torso>
    </group>
  );
}

export const BACTERIA_MODELS = { germ: Germ, spore: Spore, amoeba: Amoeba, bacillus: Bacillus, virus: Virus, colony: Colony };
