import { Ball, Box, Capsule, Cone, Cyl, Flat, G, INK, Joint, Lathe, Pair, Tube, sided } from "../kit";
import { Arm, Band, Cape, Crown, Eyes, Head, Horns, Legs, Mouth, Shot, Teeth, Torso, Wings } from "./parts";

/** The haunted castle's enemies. */

/** Castle Guard, behind a shield. */
export function Guard() {
  const steel = "#c3c9d4";
  return (
    <group>
      <Legs color="#8f97a6" foot="#6b7280" />
      <Torso>
        <Capsule r={0.37} len={0.28} p={[0, 0.76, 0]} color={steel} />
        <Box size={[0.42, 0.66, 0.1]} p={[0, 0.72, 0.36]} color="#b3263a" />
        <Box size={[0.07, 0.42, 0.04]} p={[0, 0.76, 0.43]} color="#ffc93c" line={false} /><Box size={[0.26, 0.07, 0.04]} p={[0, 0.82, 0.43]} color="#ffc93c" line={false} />
        <Joint name="shield" at={[-0.45, 0.75, 0.35]}>
          <G p={[-0.5, 0.72, 0.42]} rot={[0, 0.35, 0]}>
            <Flat outline={[[-0.32, 0.4], [0.32, 0.4], [0.32, -0.05], [0, -0.48], [-0.32, -0.05]]} depth={0.1} color="#2f5fb8" />
            <Box size={[0.08, 0.6, 0.05]} p={[0, 0, 0.09]} color="#ffc93c" line={false} /><Box size={[0.42, 0.08, 0.05]} p={[0, 0.12, 0.09]} color="#ffc93c" line={false} />
          </G>
        </Joint>
        <Arm side={1} at={[0.38, 1.0, 0.05]} pose={[-0.9, 0, 0.5]} color={steel}>
          <Cyl top={0.04} h={1.7} p={[0, 0.2, 0]} color="#8a5a33" />
          <Cone r={0.11} h={0.34} p={[0, 1.2, 0]} seg={6} color="#e8edf2" />
        </Arm>
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.4} s={[1, 1.05, 1]} p={[0, 1.48, 0]} color={steel} />
          <Box size={[0.66, 0.16, 0.24]} p={[0, 1.5, 0.3]} color="#22222c" round={0.06} line={0.6} />
          <Eyes x={0.14} y={1.5} z={0.4} r={0.06} glow="#5ad7ff" angry={false} />
          <Joint name="earR" at={[0, 1.85, 0]}><Tube points={[[0, 1.86, 0.1], [0, 2.12, 0], [0, 2.1, -0.3], [0, 1.9, -0.5]]} r={0.09} taper={0.5} color="#e23b45" /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Court Jester, never without something to throw. */
export function Jester() {
  const skin = "#fff0e2";
  return (
    <group>
      <Pair>{(x) => <Joint name={sided("leg", x)} at={[x * 0.17, 0.36, 0]}><Capsule r={0.1} len={0.18} p={[x * 0.17, 0.2, 0]} color={x === 1 ? "#e0b03a" : "#7a3aa8"} /><Tube points={[[x * 0.17, 0.08, -0.05], [x * 0.2, 0.07, 0.25], [x * 0.22, 0.2, 0.36]]} r={0.08} taper={0.6} color={x === 1 ? "#7a3aa8" : "#e0b03a"} /></Joint>}</Pair>
      <Torso>
        <Pair>{(x) => <Ball r={0.36} s={[0.62, 1.1, 0.85]} p={[x * 0.14, 0.72, 0]} color={x === 1 ? "#e0b03a" : "#7a3aa8"} />}</Pair>
        <Box size={[0.16, 0.16, 0.05]} p={[0, 0.78, 0.33]} rot={[0, 0, Math.PI / 4]} color="#e23b45" line={0.6} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.32, 0.98, 0.05]} r={0.08} pose={[-1.2, 0, x * 0.9]} color={x === 1 ? "#e0b03a" : "#7a3aa8"} hand={skin} />}</Pair>
        <Joint name="juggle" at={[0, 1.15, 0.5]}>
          {(["#4fd8f0", "#8fe05a", "#ff8a3c"] as const).map((c, i) => <Ball key={c} r={0.1} p={[Math.cos(i * 2.09) * 0.42, 1.15 + Math.sin(i * 2.09) * 0.42, 0.55]} color={c} />)}
        </Joint>
        <Head at={[0, 1.1, 0]}>
          <Ball r={0.38} p={[0, 1.45, 0]} color={skin} />
          <Eyes y={1.52} z={0.31} r={0.09} angry={false} />
          <Ball r={0.06} p={[0, 1.42, 0.39]} color="#e23b45" line={0.5} />
          <Joint name="jaw" at={[0, 1.34, 0.2]}><Mouth p={[0, 1.27, 0.35]} w={0.17} curve={-0.05} r={0.03} color="#b3263a" /></Joint>
          <Ball r={0.38} s={[1.04, 0.6, 1.02]} p={[0, 1.7, -0.02]} color="#e23b45" />
          <Pair>
            {(x) => (
              <Joint name={sided("ear", x)} at={[x * 0.2, 1.82, 0]}>
                <Tube points={[[x * 0.18, 1.8, 0], [x * 0.42, 2.05, 0], [x * 0.7, 1.95, 0.02], [x * 0.78, 1.75, 0.04]]} r={0.14} taper={0.7} color={x === 1 ? "#e0b03a" : "#7a3aa8"} />
                <Ball r={0.08} p={[x * 0.79, 1.68, 0.04]} color="#ffe14d" />
              </Joint>
            )}
          </Pair>
        </Head>
      </Torso>
      <Shot at={[0.3, 1.1, 0.6]}><Cyl top={0.3} bottom={0.22} h={0.1} rot={[Math.PI / 2, 0, 0]} color="#d9a05a" /><Ball r={0.24} s={[1, 1, 0.6]} p={[0, 0, 0.1]} color="#fffaf0" /></Shot>
    </group>
  );
}

/** Gargoyle. */
export function Gargoyle() {
  const stone = "#8b9099";
  return (
    <group>
      <Legs x={0.28} y={0.34} r={0.16} color={stone} foot="#6f747d" />
      <Torso>
        <Wings at={[0.36, 1.0, -0.2]} s={0.95} color="#6f747d" up={0.05} />
        <Ball r={0.55} s={[1.05, 1, 0.92]} p={[0, 0.68, 0]} color={stone} />
        <Tube points={[[0.3, 0.75, 0.43], [0.2, 0.62, 0.5], [0.3, 0.5, 0.46]]} r={0.018} color={INK} line={false} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.48, 0.95, 0.1]} r={0.12} len={0.46} pose={[-0.4, 0, x * 0.3]} color={stone} />}</Pair>
        <Head at={[0, 1.1, 0.05]}>
          <Ball r={0.42} s={[1.05, 0.95, 0.95]} p={[0, 1.42, 0.08]} color="#9aa0aa" />
          <Horns p={[0.22, 1.7, 0.05]} len={0.42} r={0.1} out={0.12} color="#c9bda6" />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.4, 1.45, 0]}><Cone r={0.1} h={0.3} p={[x * 0.5, 1.5, 0]} rot={[0, 0, x * -1.1]} color={stone} /></Joint>}</Pair>
          <Eyes x={0.17} y={1.5} z={0.42} r={0.1} glow="#ff9a2e" />
          <Joint name="jaw" at={[0, 1.28, 0.2]}><Ball r={0.26} s={[1.05, 0.45, 0.9]} p={[0, 1.2, 0.3]} color={stone} line={0.8} /><Teeth p={[0, 1.32, 0.48]} w={0.26} n={2} h={0.14} up /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Court Mage. */
export function Mage() {
  const robe = "#2f4fae";
  return (
    <group>
      <Torso y={0.3}>
        <Lathe outline={[[0, 0], [0.52, 0], [0.42, 0.4], [0.28, 0.98], [0, 1.05]]} color={robe} />
        <Band y={0.12} r={0.5} color="#ffc93c" tube={0.05} />
        <Ball r={0.06} p={[0.2, 0.55, 0.36]} color="#ffe14d" glow line={0.4} /><Ball r={0.05} p={[-0.18, 0.35, 0.42]} color="#ffe14d" glow line={0.4} />
        <Arm side={-1} at={[-0.26, 0.95, 0.05]} r={0.09} pose={[-0.6, 0, -0.5]} color={robe} hand="#f0b98a" />
        <Arm side={1} at={[0.26, 0.95, 0.05]} r={0.09} pose={[-1.1, 0, 0.9]} color={robe} hand="#f0b98a"><Joint name="orb"><Ball r={0.17} p={[0, 0.14, 0.12]} color="#ff9ae8" glow /></Joint></Arm>
        <Head at={[0, 1.02, 0]}>
          <Ball r={0.35} p={[0, 1.32, 0]} color="#f0b98a" />
          <Eyes x={0.13} y={1.38} z={0.29} r={0.08} />
          <Ball r={0.07} p={[0, 1.3, 0.36]} color="#e39a6c" line={0.5} />
          <Joint name="jaw" at={[0, 1.22, 0.15]}><Cone r={0.28} h={0.66} p={[0, 0.95, 0.24]} rot={[Math.PI - 0.12, 0, 0]} s={[1, 1, 0.6]} color="#f5f7fa" /></Joint>
          <Cyl top={0.52} h={0.05} p={[0, 1.56, 0]} rot={[0.08, 0, 0]} color={robe} />
          <Cone r={0.34} h={0.85} p={[0, 1.98, -0.04]} rot={[-0.1, 0, 0.08]} color={robe} />
          <Ball r={0.07} p={[0, 1.82, 0.27]} color="#ffe14d" glow line={0.4} />
        </Head>
      </Torso>
      <Shot at={[0.3, 1.05, 0.65]}><Ball r={0.23} color="#ff9ae8" glow /><Cone r={0.15} h={0.5} p={[0, 0, -0.32]} rot={[-Math.PI / 2, 0, 0]} color="#ffd0f5" glow line={0.5} /></Shot>
    </group>
  );
}

/** Iron Golem, with pistons for arms. */
export function Golem() {
  const iron = "#6d7885";
  return (
    <group>
      <Legs x={0.26} y={0.36} r={0.17} color="#525c68" foot="#525c68" />
      <Torso>
        <Box size={[1.05, 0.78, 0.68]} p={[0, 0.82, 0]} color={iron} round={0.08} />
        <Pair>{(x) => [0.56, 1.08].map((y) => <Ball key={y} r={0.045} p={[x * 0.43, y, 0.35]} color="#2b323b" line={false} />)}</Pair>
        <Joint name="core" at={[0, 0.82, 0.34]}><Ball r={0.19} s={[1, 1, 0.5]} p={[0, 0.82, 0.35]} color="#ff9a2e" glow /></Joint>
        <Pair>
          {(x) => (
            <Joint name={sided("arm", x)} at={[x * 0.62, 1.05, 0]}>
              <Box size={[0.32, 0.5, 0.42]} p={[x * 0.72, 0.95, 0]} color="#7d8995" round={0.07} />
              <Joint name={sided("fist", x)} at={[x * 0.72, 0.6, 0.05]}>
                <Cyl top={0.09} h={0.4} p={[x * 0.72, 0.68, 0]} color="#3a434e" />
                <Box size={[0.4, 0.34, 0.46]} p={[x * 0.72, 0.42, 0.05]} color={iron} round={0.08} />
              </Joint>
            </Joint>
          )}
        </Pair>
        <Head at={[0, 1.2, 0]}>
          <Box size={[0.54, 0.42, 0.48]} p={[0, 1.44, 0.04]} color={iron} round={0.07} />
          <Box size={[0.42, 0.12, 0.06]} p={[0, 1.48, 0.28]} color="#ffb347" glow line={0.5} round={0.03} />
        </Head>
      </Torso>
    </group>
  );
}

/** The Shadow King and his dark sword. */
export function ShadowKing() {
  const dark = "#2a1a40";
  return (
    <group>
      <Cape y={1.25} w={1.25} h={1.2} color="#6a2fa0" />
      <Torso y={0.3}>
        <Lathe outline={[[0, 0], [0.66, 0], [0.56, 0.4], [0.42, 1.0], [0.26, 1.22], [0, 1.25]]} color={dark} />
        <Pair>{(x) => <Ball r={0.24} s={[1.2, 0.8, 1]} p={[x * 0.42, 1.12, 0]} color="#3f2a5c" />}</Pair>
        <Box size={[0.34, 0.26, 0.1]} p={[0, 0.88, 0.42]} rot={[-0.2, 0, 0]} color="#4a3a66" line={0.6} />
        <Arm side={-1} at={[-0.45, 1.08, 0.05]} r={0.12} len={0.44} color={dark} />
        <Arm side={1} at={[0.45, 1.08, 0.05]} r={0.12} len={0.44} pose={[-0.95, 0, 0.55]} color={dark}>
          <Box size={[0.15, 1.15, 0.06]} p={[0, 0.72, 0]} color="#4b3a78" round={0.03} />
          <Box size={[0.05, 0.95, 0.09]} p={[0, 0.7, 0]} color="#b78cff" glow line={false} round={0.02} />
          <Cone r={0.08} h={0.22} p={[0, 1.4, 0]} s={[1, 1, 0.45]} color="#4b3a78" />
          <Box size={[0.4, 0.09, 0.13]} p={[0, 0.12, 0]} color="#e0b03a" round={0.03} />
        </Arm>
        <Head at={[0, 1.22, 0]}>
          <Ball r={0.4} s={[1, 1.05, 0.95]} p={[0, 1.55, 0]} color="#17101f" />
          <Eyes x={0.15} y={1.58} z={0.33} r={0.09} glow="#ffe14d" />
          <Joint name="jaw" at={[0, 1.4, 0.2]}><Mouth p={[0, 1.36, 0.36]} w={0.14} curve={0.04} r={0.025} color="#ffe14d" /></Joint>
          <Crown p={[0, 1.94, 0]} r={0.33} h={0.32} />
        </Head>
      </Torso>
    </group>
  );
}

export const CASTLE_MODELS = { guard: Guard, jester: Jester, gargoyle: Gargoyle, mage: Mage, golem: Golem, shadowking: ShadowKing };
