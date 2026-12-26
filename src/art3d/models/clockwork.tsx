import { Ball, Box, Capsule, Cone, Cyl, G, INK, Joint, Lathe, Pair, Ring, Tube, sided, type V3 } from "../kit";
import { Arm, Band, Cape, Eyes, Gear, Head, Legs, Shot, Teeth, Torso } from "./parts";

/** The clockwork city's enemies. */

/** A clock face, looking along z. Its hands are the `hands` joint. */
const Clock = ({ p, r }: { p: V3; r: number }) => (
  <G p={p}>
    <Cyl top={r} h={0.08} rot={[Math.PI / 2, 0, 0]} color="#e0b03a" />
    <Cyl top={r * 0.82} h={0.1} rot={[Math.PI / 2, 0, 0]} color="#fff8e6" line={0.4} />
    <group userData={{ joint: "hands" }}><Box size={[r * 0.12, r * 0.6, 0.03]} p={[0, r * 0.25, 0.07]} color={INK} line={false} round={0.01} /><Box size={[r * 0.45, r * 0.12, 0.03]} p={[r * 0.18, 0, 0.07]} color={INK} line={false} round={0.01} /></group>
  </G>
);

/** A wind-up key: always turning. */
const Key = ({ p, rot, color = "#e0a93a" }: { p: V3; rot?: V3; color?: string }) => (
  <G p={p} rot={rot}>
    <Joint name="spinY">
      <Cyl top={0.05} h={0.4} p={[0, 0.18, 0]} color={color} />
      <Pair>{(x) => <Ring r={0.11} tube={0.05} p={[x * 0.12, 0.46, 0]} color={color} />}</Pair>
    </Joint>
  </G>
);

/** Gear Mouse, on wheels. */
export function GearMouse() {
  const tin = "#c3cad6";
  return (
    <group>
      <Pair>{(x) => [0.35, -0.45].map((z) => <Joint key={z} name="wheel" at={[x * 0.4, 0.15, z]}><Cyl top={0.15} h={0.1} p={[x * 0.42, 0.15, z]} rot={[0, 0, Math.PI / 2]} color="#4a505c" /><Box size={[0.12, 0.05, 0.22]} p={[x * 0.42, 0.15, z]} color="#8b93a0" line={false} /></Joint>)}</Pair>
      <Joint name="tail" at={[0, 0.4, -0.8]}><Tube points={[[0, 0.4, -0.75], [0, 0.35, -1.05], [0.1, 0.6, -1.15], [0.1, 0.7, -0.95]]} r={0.05} color="#8b93a0" /></Joint>
      <Torso y={0.2} z={-0.4}>
        <Ball r={0.52} s={[0.95, 0.88, 1.5]} p={[0, 0.55, -0.1]} color={tin} />
        <Ring r={0.45} tube={0.025} p={[0, 0.55, 0.15]} s={[1, 0.95, 1]} color="#8b93a0" line={false} />
        <Key p={[0, 0.98, -0.3]} />
        <Head at={[0, 0.55, 0.4]}>
          <Cone r={0.38} h={0.72} p={[0, 0.5, 0.75]} rot={[Math.PI / 2, 0, 0]} color={tin} />
          <Ball r={0.09} p={[0, 0.5, 1.12]} color="#ff7e9a" />
          <Joint name="jaw" at={[0, 0.36, 0.65]}><Ball r={0.16} s={[0.8, 0.35, 1.2]} p={[0, 0.3, 0.82]} color="#8b93a0" line={0.7} /></Joint>
          <Teeth p={[0, 0.34, 1.0]} w={0.08} n={2} h={0.13} bow={0} />
          <Eyes x={0.18} y={0.7} z={0.76} r={0.11} />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.28, 0.85, 0.35]}><Ball r={0.23} s={[1, 1, 0.35]} p={[x * 0.33, 1.02, 0.35]} color={tin} /><Ball r={0.14} s={[1, 1, 0.3]} p={[x * 0.33, 1.02, 0.41]} color="#ff9ab0" line={false} /></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** Cuckoo: a clock with a bird on a spring. */
export function Cuckoo() {
  return (
    <group>
      <Box size={[0.95, 0.85, 0.6]} p={[0, 0.85, -0.2]} color="#9a6436" round={0.05} />
      <Pair>{(x) => <Box size={[0.8, 0.12, 0.8]} p={[x * 0.32, 1.46, -0.2]} rot={[0, 0, x * -0.72]} color="#c4372f" round={0.04} />}</Pair>
      <Clock p={[0, 0.72, 0.12]} r={0.26} />
      <Ball r={0.21} s={[1, 1, 0.4]} p={[0, 1.2, 0.1]} color="#3a2416" />
      {[-0.22, 0.22].map((x, i) => <Joint key={x} name={`wave${i}`} at={[x, 0.45, -0.1]}><Cyl top={0.02} h={0.35} p={[x, 0.3, -0.1]} color="#d9a441" line={0.5} /><Ball r={0.1} s={[0.8, 1.4, 0.8]} p={[x, 0.08, -0.1]} color="#7a4a28" /></Joint>)}
      <Joint name="bird" at={[0, 1.2, 0.1]}>
        <Tube points={[[0, 1.2, 0.1], [0.1, 1.24, 0.2], [-0.1, 1.2, 0.3], [0.1, 1.24, 0.4], [0, 1.22, 0.48]]} r={0.035} color="#c3cad6" line={0.7} />
        <Head at={[0, 1.22, 0.5]}>
          <Ball r={0.26} p={[0, 1.27, 0.65]} color="#ffb52e" />
          <Ball r={0.14} s={[1, 1, 0.6]} p={[0, 1.17, 0.82]} color="#ffe9b0" line={0.5} />
          <Eyes x={0.12} y={1.36} z={0.82} r={0.085} />
          <Cone r={0.08} h={0.3} p={[0, 1.27, 1.0]} rot={[Math.PI / 2, 0, 0]} color={INK} line={0.5} />
          <Joint name="jaw" at={[0, 1.23, 0.85]}><Cone r={0.07} h={0.24} p={[0, 1.2, 0.97]} rot={[Math.PI / 2, 0, 0]} color="#4a3022" line={0.5} /></Joint>
          {[-0.08, 0, 0.08].map((z) => <Ball key={z} r={0.07} p={[0, 1.54, 0.62 + z]} color="#e23b45" line={0.6} />)}
          <Pair>{(x) => <Joint name={sided("wing", x)} at={[x * 0.22, 1.3, 0.6]}><Ball r={0.16} s={[0.3, 0.8, 1.1]} p={[x * 0.26, 1.25, 0.55]} color="#e08a1e" /></Joint>}</Pair>
        </Head>
      </Joint>
    </group>
  );
}

/** Tin Soldier. */
export function TinSoldier() {
  return (
    <group>
      <Legs color="#2f4f9a" foot="#22222c" />
      <Torso>
        <Capsule r={0.34} len={0.3} p={[0, 0.76, 0]} color="#e0404a" />
        <Band y={0.48} r={0.34} color="#22222c" tube={0.07} />
        <Pair>{(x) => <Box size={[0.08, 0.62, 0.04]} p={[0, 0.8, 0.35]} rot={[0, 0, x * 0.7]} color="#ffffff" line={0.4} round={0.02} />}</Pair>
        <Pair>{(x) => <Ball r={0.15} s={[1.2, 0.5, 1]} p={[x * 0.38, 1.05, 0]} color="#ffc93c" />}</Pair>
        <Arm side={-1} at={[-0.38, 0.98, 0]} color="#e0404a" hand="#ffffff" />
        <Arm side={1} at={[0.38, 0.98, 0.05]} pose={[-0.9, 0, 0.5]} color="#e0404a" hand="#ffffff">
          <Cyl top={0.05} h={1.3} p={[0, 0.1, 0]} color="#8a5a33" /><Cone r={0.05} h={0.5} p={[0, 0.98, 0]} color="#e8edf2" />
        </Arm>
        <Head at={[0, 1.1, 0]}>
          <Ball r={0.35} p={[0, 1.4, 0]} color="#ffd9bd" />
          <Eyes x={0.13} y={1.45} z={0.28} r={0.08} />
          <Joint name="jaw" at={[0, 1.3, 0.2]}><Tube points={[[-0.16, 1.27, 0.3], [0, 1.33, 0.36], [0.16, 1.27, 0.3]]} r={0.04} color="#5a3020" line={0.4} /></Joint>
          <Pair>{(x) => <Ball r={0.06} s={[1, 0.8, 0.4]} p={[x * 0.24, 1.33, 0.25]} color="#ff8f8f" line={false} />}</Pair>
          <Cyl top={0.36} bottom={0.33} h={0.58} p={[0, 1.88, 0]} color="#22222c" /><Band y={1.62} r={0.34} color="#ffc93c" />
          <Box size={[0.17, 0.17, 0.05]} p={[0, 1.9, 0.35]} rot={[0, 0, Math.PI / 4]} color="#ffc93c" line={0.6} />
          <Joint name="earR" at={[-0.25, 2.1, 0]}><Tube points={[[-0.25, 2.0, 0.05], [-0.28, 2.3, 0], [-0.4, 2.4, 0]]} r={0.07} color="#e0404a" /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Wind-up Bot. */
export function WindupBot() {
  const teal = "#46a7a5";
  const Claw = ({ side }: { side: 1 | -1 }) => <G rot={[0.3, 0, 0]}><Ring r={0.15} tube={0.05} arc={4.4} p={[0, -0.12, 0.06]} rot={[0, 0, side === 1 ? -0.7 : -0.5]} color="#aab2be" /></G>;
  return (
    <group>
      <Legs x={0.2} y={0.32} r={0.11} color="#6b7280" foot="#6b7280" />
      <Torso>
        <Box size={[0.85, 0.62, 0.6]} p={[0, 0.72, 0]} color={teal} round={0.06} />
        <Clock p={[0, 0.74, 0.31]} r={0.19} />
        <Key p={[0.1, 0.85, -0.3]} rot={[-1.1, 0, 0]} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.45, 0.92, 0.05]} r={0.075} len={0.42} pose={[-0.9, 0, x * 0.6]} color="#8b93a0"><Claw side={x} /></Arm>}</Pair>
        <Head at={[0, 1.05, 0]}>
          <Cyl top={0.12} h={0.14} p={[0, 1.08, 0]} color="#6b7280" />
          <Box size={[0.74, 0.5, 0.52]} p={[0, 1.4, 0]} color="#4fb5b2" round={0.06} />
          <Eyes x={0.18} y={1.47} z={0.25} r={0.11} glow="#ffd23f" />
          <Joint name="jaw" at={[0, 1.28, 0.2]}><Box size={[0.4, 0.13, 0.06]} p={[0, 1.24, 0.27]} color="#22222c" round={0.02} line={0.5} />{[-0.12, -0.04, 0.04, 0.12].map((x) => <Box key={x} size={[0.02, 0.12, 0.02]} p={[x, 1.24, 0.31]} color="#c3cad6" line={false} round={0.005} />)}</Joint>
          <Cyl top={0.03} h={0.24} p={[0, 1.75, 0]} color="#6b7280" /><Ball r={0.1} p={[0, 1.92, 0]} color="#ff8a3c" />
        </Head>
      </Torso>
    </group>
  );
}

/** Pendulum Knight. */
export function PendulumKnight() {
  const steel = "#aeb8c8";
  return (
    <group>
      <Legs color="#8f97a6" foot="#6b7280" />
      <Cape color="#2f4f9a" w={0.75} h={0.85} />
      <Torso>
        <Capsule r={0.37} len={0.28} p={[0, 0.76, 0]} color={steel} /><Band y={0.52} r={0.37} color="#e0b03a" />
        <Joint name="spin" at={[0, 0.84, 0.38]}><Gear p={[0, 0.84, 0.38]} r={0.14} /></Joint>
        <Pair>{(x) => <Ball r={0.19} s={[1, 0.8, 1]} p={[x * 0.4, 1.04, 0]} color="#8f9bb0" />}</Pair>
        <Arm side={-1} at={[-0.4, 0.98, 0]} color={steel} />
        <Arm side={1} at={[0.4, 0.98, 0.05]} pose={[-0.8, 0, 1.0]} color={steel}>
          <Cyl top={0.05} h={1.35} p={[0, 0.1, 0]} color="#c98f3a" />
          <Cyl top={0.32} h={0.1} p={[0, 0.98, 0]} rot={[Math.PI / 2, 0, 0]} color="#dfe5ee" /><Cyl top={0.22} h={0.14} p={[0, 0.98, 0]} rot={[Math.PI / 2, 0, 0]} color="#e0a93a" line={0.6} /><Cyl top={0.08} h={0.18} p={[0, 0.98, 0]} rot={[Math.PI / 2, 0, 0]} color="#7a5520" line={0.5} />
        </Arm>
        <Head at={[0, 1.12, 0]}>
          <Cyl top={0.36} bottom={0.38} h={0.5} p={[0, 1.4, 0]} color="#c6d2e2" /><Ball r={0.36} s={[1, 0.5, 1]} p={[0, 1.65, 0]} color="#c6d2e2" />
          <Box size={[0.6, 0.12, 0.2]} p={[0, 1.45, 0.29]} color="#22222c" round={0.04} line={0.5} />
          <Eyes x={0.14} y={1.45} z={0.38} r={0.055} glow="#ffb52e" />
          <Box size={[0.06, 0.32, 0.06]} p={[0, 1.28, 0.38]} color="#8f97a6" line={0.5} round={0.02} />
          <Joint name="earR" at={[0, 1.8, 0]}><Tube points={[[0, 1.8, 0.05], [0, 2.1, -0.02], [0, 2.12, -0.35], [0, 1.95, -0.55]]} r={0.09} taper={0.6} color="#ffb52e" /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** The Clockmaster. */
export function Clockmaster() {
  const robe = "#4a2550";
  return (
    <group>
      <Cape y={1.25} w={1.2} h={1.15} color="#2f1838" />
      <Joint name="spin" at={[-0.62, 1.7, -0.3]}><Gear p={[-0.62, 1.7, -0.3]} r={0.24} color="#a86f35" /></Joint>
      <Joint name="spin" at={[-0.78, 1.22, -0.25]}><Gear p={[-0.78, 1.22, -0.25]} r={0.15} /></Joint>
      <Torso y={0.3}>
        <Lathe outline={[[0, 0], [0.64, 0], [0.54, 0.4], [0.4, 1.0], [0.24, 1.2], [0, 1.22]]} color={robe} />
        <Band y={0.2} r={0.6} color="#e0b03a" tube={0.05} />
        <Clock p={[0, 0.8, 0.47]} r={0.27} />
        <Arm side={-1} at={[-0.4, 1.05, 0.05]} r={0.11} len={0.42} pose={[-0.5, 0, -0.5]} color={robe} hand="#d9903a" />
        <Arm side={1} at={[0.4, 1.05, 0.05]} r={0.11} len={0.44} pose={[-0.95, 0, 0.55]} color={robe} hand="#d9903a">
          <Cyl top={0.045} h={1.65} p={[0, 0.1, 0]} color="#7a4a28" /><Joint name="spin" at={[0, 1.08, 0]}><Gear p={[0, 1.08, 0]} r={0.2} hub="#5ad7ff" /></Joint>
        </Arm>
        <Head at={[0, 1.2, 0]}>
          <Ball r={0.36} p={[0, 1.48, 0]} color="#d9903a" />
          <Eyes x={0.14} y={1.55} z={0.29} r={0.09} glow="#ff5a4a" />
          <Joint name="jaw" at={[0, 1.4, 0.2]}><Tube points={[[-0.22, 1.42, 0.26], [0, 1.27, 0.38], [0.22, 1.42, 0.26]]} r={0.07} color="#f5f7fa" /></Joint>
          <Cyl top={0.56} h={0.06} p={[0, 1.76, 0]} rot={[0.06, 0, 0]} color="#34233f" /><Cone r={0.34} h={0.62} p={[0, 2.06, -0.04]} rot={[-0.15, 0, 0.1]} color="#34233f" /><Band y={1.82} r={0.32} color="#e0b03a" />
        </Head>
      </Torso>
      <Shot at={[0, 0.85, 0.65]}><Gear p={[0, 0, 0]} r={0.26} color="#ffd23f" /></Shot>
    </group>
  );
}

export const CLOCKWORK_MODELS = { gearmouse: GearMouse, cuckoo: Cuckoo, tinsoldier: TinSoldier, windupbot: WindupBot, pendulumknight: PendulumKnight, clockmaster: Clockmaster };
