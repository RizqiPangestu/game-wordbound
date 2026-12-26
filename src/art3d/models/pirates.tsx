import { Ball, Box, Capsule, Cone, Cyl, Eye, Flat, G, INK, Joint, Pair, Ring, Tube, sided } from "../kit";
import { Arm, Band, Eyes, Head, Legs, Mouth, Shot, Teeth, Torso } from "./parts";

/** The pirate coast's enemies. */

/** A crab's or scorpion's pincer, opening along z; `claw` joints snap. */
export function Pincer({ side, color, s = 1 }: { side: 1 | -1; color: string; s?: number }) {
  return (
    <G s={s}>
      <Ball r={0.22} s={[1, 0.8, 1.1]} color={color} />
      <Cone r={0.13} h={0.42} p={[side * 0.1, 0, 0.3]} rot={[Math.PI / 2, 0, side * 0.25]} color={color} />
      <group position={[-side * 0.08, 0, 0.1]} userData={{ joint: sided("claw", side) }}>
        <Cone r={0.09} h={0.36} p={[-side * 0.04, 0, 0.18]} rot={[Math.PI / 2, 0, side * -0.3]} color={color} />
      </group>
    </G>
  );
}

/** Snippy Crab. */
export function Crab() {
  const red = "#e5533a";
  return (
    <group>
      <Pair>{(x) => [0, 1, 2].map((i) => <Joint key={i} name={`${sided("leg", x)}${i}`} at={[x * 0.5, 0.4, 0.1 - i * 0.22]}><Tube points={[[x * 0.5, 0.4, 0.1 - i * 0.22], [x * 0.85, 0.42, 0.1 - i * 0.3], [x * 1.0, 0.02, 0.12 - i * 0.34]]} r={0.06} taper={0.5} color="#b83a26" /></Joint>)}</Pair>
      <Torso y={0.35}>
        <Ball r={0.62} s={[1.2, 0.68, 0.9]} p={[0, 0.52, 0]} color={red} />
        <Mouth p={[0, 0.46, 0.55]} w={0.16} curve={0.05} />
        <Pair>{(x) => <Capsule r={0.05} len={0.2} p={[x * 0.2, 1.0, 0.25]} color="#b83a26" />}</Pair>
        <Eyes x={0.2} y={1.18} z={0.27} r={0.14} />
        <Pair>
          {(x) => (
            <Joint name={sided("arm", x)} at={[x * 0.6, 0.62, 0.2]}>
              <Capsule r={0.09} len={0.32} p={[x * 0.76, 0.76, 0.34]} rot={[0.5, 0, x * -0.7]} color="#b83a26" />
              <G p={[x * 0.92, 0.98, 0.5]} rot={[-0.25, 0, 0]}><Pincer side={x} color={red} s={1.25} /></G>
            </Joint>
          )}
        </Pair>
      </Torso>
    </group>
  );
}

/** Squawk the parrot. */
export function Parrot() {
  const red = "#e23b45";
  return (
    <group>
      <Joint name="tail" at={[0, 0.45, -0.25]}>
        {["#2f6fd6", "#ffc93c", "#e23b45"].map((c, i) => <Box key={c} size={[0.14, 0.6, 0.06]} p={[(i - 1) * 0.13, 0.25, -0.42]} rot={[0.6, 0, (i - 1) * 0.15]} color={c} round={0.03} />)}
      </Joint>
      <Legs x={0.13} y={0.24} r={0.05} color="#6b7280" foot="#6b7280" />
      <Torso y={0.3}>
        <Ball r={0.42} s={[0.95, 1.25, 0.95]} p={[0, 0.72, 0]} color={red} />
        <Pair>
          {(x) => (
            <Joint name={sided("wing", x)} at={[x * 0.36, 1.0, -0.02]}>
              <Ball r={0.3} s={[0.32, 1.2, 0.85]} p={[x * 0.42, 0.74, -0.06]} color="#2f6fd6" />
              <Ball r={0.2} s={[0.35, 0.9, 0.9]} p={[x * 0.47, 0.9, -0.02]} color="#ffc93c" line={0.6} />
            </Joint>
          )}
        </Pair>
        <Head at={[0, 1.15, 0]}>
          <Ball r={0.4} p={[0, 1.45, 0.02]} color={red} />
          <Eyes x={0.2} y={1.5} z={0.3} r={0.12} />
          <Cone r={0.17} h={0.42} p={[0, 1.42, 0.5]} rot={[Math.PI / 2 + 0.45, 0, 0]} color="#ffb52e" />
          <Joint name="jaw" at={[0, 1.32, 0.34]}><Cone r={0.11} h={0.24} p={[0, 1.27, 0.44]} rot={[Math.PI / 2 + 0.4, 0, 0]} color="#e08f12" /></Joint>
          <PirateHat p={[0, 1.78, 0]} s={0.75} />
        </Head>
      </Torso>
    </group>
  );
}

function PirateHat({ p, s = 1 }: { p: [number, number, number]; s?: number }) {
  return (
    <G p={p} s={s}>
      <Ball r={0.4} s={[1.1, 0.75, 0.9]} color="#22222c" />
      <Flat outline={[[-0.78, 0.12], [-0.4, 0.3], [0, 0.38], [0.4, 0.3], [0.78, 0.12], [0.4, -0.1], [0, -0.14], [-0.4, -0.1]]} depth={0.07} p={[0, 0.02, 0.36]} color="#22222c" />
      <Tube points={[[-0.66, 0.04, 0.42], [0, -0.1, 0.44], [0.66, 0.04, 0.42]]} r={0.03} color="#e0b03a" line={0.4} />
      <Ball r={0.11} p={[0, 0.16, 0.43]} s={[1, 1, 0.5]} color="#ffffff" line={0.5} />
    </G>
  );
}

/** Swabbie, with his mop. */
export function Swabbie() {
  const skin = "#f0b98a";
  return (
    <group>
      <Legs color="#2f4f8a" foot="#2b2b33" />
      <Torso>
        <Ball r={0.45} s={[1, 1.02, 0.9]} p={[0, 0.72, 0]} color="#ffffff" />
        {[0.5, 0.68, 0.86].map((y) => <Band key={y} y={y} r={0.43 - Math.abs(y - 0.7) * 0.35} color="#e23b45" s={[1, 0.9, 1]} />)}
        <Arm side={-1} at={[-0.38, 0.98, 0]} color="#ffffff" hand={skin} />
        <Arm side={1} at={[0.38, 0.98, 0.05]} pose={[-1.0, 0, 0.5]} color="#ffffff" hand={skin}>
          <Cyl top={0.045} h={1.6} p={[0, 0.35, 0]} color="#8a5a33" />
          <Box size={[0.34, 0.12, 0.14]} p={[0, 1.18, 0]} color="#6b7280" round={0.03} />
          {[-0.14, -0.05, 0.05, 0.14].map((x) => <Capsule key={x} r={0.05} len={0.24} p={[x * 1.3, 1.36, 0]} rot={[0, 0, -x * 2]} color="#e9eef2" line={0.6} />)}
        </Arm>
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.42} p={[0, 1.48, 0]} color={skin} />
          <Eyes y={1.52} z={0.34} />
          <Ball r={0.07} p={[0, 1.43, 0.42]} color="#e39a6c" line={0.5} />
          <Ball r={0.34} s={[1.05, 0.55, 0.8]} p={[0, 1.24, 0.12]} color="#4a3022" />
          <Ball r={0.43} s={[1.03, 0.6, 1.03]} p={[0, 1.7, -0.02]} color="#e23b45" />
          <Joint name="earR" at={[-0.3, 1.7, -0.25]}><Cone r={0.1} h={0.3} p={[-0.42, 1.72, -0.3]} rot={[0, 0, 1.2]} color="#e23b45" /></Joint>
          <Ring r={0.07} tube={0.02} p={[0.43, 1.32, 0.05]} color="#ffc93c" line={0.4} />
        </Head>
      </Torso>
    </group>
  );
}

/** Inkling the octopus: eight waving arms and an eye patch. */
export function Octopus() {
  const skin = "#8e4cc0";
  return (
    <group>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        const [x, z] = [Math.cos(a), Math.sin(a)];
        return <Joint key={i} name={`wave${i}`} at={[x * 0.35, 0.5, z * 0.35]}><Tube points={[[x * 0.35, 0.5, z * 0.3], [x * 0.62, 0.25, z * 0.55], [x * 0.85, 0.08, z * 0.8], [x * 1.05, 0.28, z * 0.95]]} r={0.14} taper={0.6} color={skin} /></Joint>;
      })}
      <Torso y={0.5}>
        <Ball r={0.6} s={[1, 1.12, 0.95]} p={[0, 1.1, 0]} color={skin} />
        <Eye p={[0.22, 1.12, 0.5]} r={0.17} angry={1} />
        <Ball r={0.17} s={[1, 1, 0.4]} p={[-0.24, 1.12, 0.52]} color="#22222c" />
        <Ring r={0.6} tube={0.025} p={[0, 1.35, 0]} rot={[Math.PI / 2, 0.35, 0]} s={[0.95, 0.92, 1]} color="#22222c" line={false} />
        <Joint name="jaw" at={[0, 0.85, 0.5]}><Ball r={0.09} s={[1.2, 0.9, 0.5]} p={[0, 0.84, 0.55]} color={INK} line={false} /></Joint>
        <Ball r={0.09} p={[0.25, 1.6, 0.25]} color="#c08be6" line={false} />
      </Torso>
      <Shot at={[0, 0.85, 0.65]}><Ball r={0.2} color="#2a1440" /><Ball r={0.13} p={[0.14, 0.08, -0.25]} color="#2a1440" /><Ball r={0.1} p={[-0.14, -0.05, -0.3]} color="#2a1440" /></Shot>
    </group>
  );
}

/** Hammerhead Brute: a shark on two legs. */
export function Shark() {
  const skin = "#7f93ad";
  return (
    <group>
      <Joint name="tail" at={[0, 0.6, -0.4]}><Cone r={0.2} h={0.6} p={[0, 0.85, -0.55]} rot={[-0.6, 0, 0]} s={[0.4, 1, 1]} color={skin} /></Joint>
      <Legs color="#2f4f8a" foot="#4f6078" />
      <Torso>
        <Ball r={0.48} s={[1, 1.1, 0.9]} p={[0, 0.78, 0]} color={skin} />
        <Ball r={0.32} s={[1, 1.15, 0.5]} p={[0, 0.76, 0.3]} color="#eef3f8" line={0.6} />
        <Band y={0.48} r={0.42} color="#b5792f" tube={0.06} s={[1, 0.9, 1]} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.44, 1.05, 0.02]} r={0.12} len={0.42} pose={[-0.4, 0, x * 0.6]} color={skin} />}</Pair>
        <Head at={[0, 1.2, 0]}>
          <Ball r={0.36} s={[1, 0.9, 1.05]} p={[0, 1.42, 0.05]} color={skin} />
          <Capsule r={0.17} len={1.1} p={[0, 1.6, 0.2]} rot={[0, 0, Math.PI / 2]} s={[0.8, 1, 1.3]} color={skin} />
          <Eyes x={0.62} y={1.64} z={0.36} r={0.12} />
          <Teeth p={[0, 1.38, 0.42]} w={0.4} n={5} h={0.13} r={0.05} />
          <Joint name="jaw" at={[0, 1.28, 0]}>
            <Ball r={0.3} s={[1, 0.4, 1.15]} p={[0, 1.2, 0.16]} color="#6a7d96" />
            <Ball r={0.24} s={[1, 0.25, 1.15]} p={[0, 1.27, 0.17]} color="#a32a3a" line={false} />
            <Teeth p={[0, 1.32, 0.42]} w={0.36} n={4} h={0.1} r={0.045} up />
          </Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Captain Barnacle: cutlass, hook and a very big hat. */
export function Captain() {
  const coat = "#b3263a";
  const skin = "#f0b98a";
  return (
    <group>
      <Legs x={0.2} color="#22222c" foot="#22222c" r={0.13} />
      <Torso>
        <Ball r={0.5} s={[1.05, 1.02, 0.9]} p={[0, 0.75, 0]} color={coat} />
        <Box size={[0.2, 0.55, 0.08]} p={[0, 0.88, 0.42]} rot={[-0.2, 0, 0]} color="#fff4e6" line={0.6} />
        <Band y={0.56} r={0.5} color="#22222c" tube={0.06} s={[1.02, 0.9, 1]} />
        <Ball r={0.09} p={[0, 0.56, 0.5]} color="#ffc93c" line={0.5} />
        <Arm side={-1} at={[-0.45, 1.02, 0]} r={0.13} color={coat} hand="#22222c"><Ring r={0.13} tube={0.035} arc={4.2} p={[0, -0.12, 0.08]} color="#cfd6de" line={0.6} /></Arm>
        <Arm side={1} at={[0.45, 1.02, 0.05]} r={0.13} pose={[-1.0, 0, 0.55]} color={coat} hand={skin}>
          <Flat outline={[[-0.06, 0.05], [0.08, 0.05], [0.12, 0.5], [0.06, 0.98], [-0.08, 1.15], [-0.04, 0.6]]} depth={0.04} color="#e8edf2" />
          <Box size={[0.3, 0.07, 0.12]} p={[0, 0.06, 0]} color="#e0b03a" round={0.03} />
        </Arm>
        <Head at={[0, 1.15, 0]}>
          <Ball r={0.42} p={[0, 1.48, 0]} color={skin} />
          <Eye p={[0.16, 1.54, 0.34]} r={0.1} angry={1} />
          <Ball r={0.12} s={[1, 1, 0.4]} p={[-0.16, 1.54, 0.38]} color="#22222c" line={0.5} />
          <Ball r={0.08} p={[0, 1.44, 0.43]} color="#e39a6c" line={0.5} />
          <Joint name="jaw" at={[0, 1.36, 0.1]}><Ball r={0.38} s={[1, 0.75, 0.8]} p={[0, 1.2, 0.14]} color="#4a3022" /></Joint>
          <PirateHat p={[0, 1.86, 0]} s={1.05} />
        </Head>
      </Torso>
    </group>
  );
}

export const PIRATES_MODELS = { crab: Crab, parrot: Parrot, swabbie: Swabbie, octopus: Octopus, shark: Shark, captain: Captain };
