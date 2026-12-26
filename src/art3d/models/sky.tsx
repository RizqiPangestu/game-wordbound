import { Ball, Box, Capsule, Cone, Cyl, Flat, INK, Joint, Lathe, Pair, Ring, Tube, sided } from "../kit";
import { Arm, Band, Bolt, Crown, Eyes, Head, Legs, Mouth, Paws, Shot, Torso, Wings } from "./parts";

/** The sky islands' enemies. */

/** Cloud Ram. */
export function CloudRam() {
  const wool = "#f3f7fd";
  const face = "#7b8699";
  return (
    <group>
      <Paws x={0.25} y={0.4} front={0.3} back={-0.45} r={0.1} color="#6b7688" foot="#3d4553" />
      <Torso y={0.45} z={-0.4}>
        <Ball r={0.52} s={[1, 0.9, 1.35]} p={[0, 0.8, -0.1]} color={wool} />
        {([[0.34, 1.02, 0.15], [-0.34, 1.02, 0.15], [0.36, 1.0, -0.35], [-0.36, 1.0, -0.35], [0, 1.18, -0.1], [0, 1.1, -0.5], [0.42, 0.68, -0.1], [-0.42, 0.68, -0.1], [0, 0.85, -0.75]] as const).map(([x, y, z], i) => <Ball key={i} r={0.27} p={[x, y, z]} color={wool} />)}
        <Head at={[0, 0.95, 0.4]}>
          <Ball r={0.33} s={[1, 1.05, 1.1]} p={[0, 1.05, 0.65]} color={face} /><Ball r={0.22} s={[1, 0.85, 1]} p={[0, 0.92, 0.92]} color="#a3adbd" />
          <Pair>{(x) => <Ball r={0.03} p={[x * 0.07, 0.96, 1.13]} color={INK} line={false} />}</Pair>
          {[-0.18, 0, 0.18].map((x) => <Ball key={x} r={0.17} p={[x, 1.38, 0.5]} color={wool} />)}
          <Eyes x={0.17} y={1.14} z={0.92} r={0.085} />
          <Pair>{(x) => <Tube points={[[x * 0.25, 1.3, 0.5], [x * 0.5, 1.4, 0.35], [x * 0.62, 1.12, 0.25], [x * 0.56, 0.88, 0.45], [x * 0.5, 1.0, 0.68]]} r={0.12} taper={0.65} color="#d9b36a" />}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** Thunderbird. */
export function Thunderbird() {
  const blue = "#3a66cc";
  return (
    <group>
      <Joint name="tail" at={[0, 0.65, -0.35]}>{[-0.25, 0, 0.25].map((a) => <Flat key={a} outline={[[-0.08, 0], [0.08, 0], [0.14, 0.55], [0, 0.45], [-0.14, 0.55]]} depth={0.05} p={[a * 0.3, 0.6, -0.4]} rot={[-2.0, 0, a]} color="#2a4a9a" />)}</Joint>
      <Pair>{(x) => <Joint name={sided("leg", x)} at={[x * 0.14, 0.5, 0.05]}><Capsule r={0.045} len={0.2} p={[x * 0.14, 0.32, 0.05]} color="#ffb52e" />{[-0.3, 0, 0.3].map((a) => <Cone key={a} r={0.04} h={0.2} p={[x * 0.14 + a * 0.25, 0.17, 0.15]} rot={[Math.PI / 2 + 0.3, 0, -a]} color="#ffb52e" line={0.6} />)}</Joint>}</Pair>
      <Torso y={0.5}>
        <Wings at={[0.28, 1.0, -0.1]} s={1.15} color="#2f55b0" feathers up={0.25} />
        <Ball r={0.42} s={[0.95, 1.1, 1.05]} p={[0, 0.85, 0]} color={blue} /><Ball r={0.27} s={[1, 1.2, 0.5]} p={[0, 0.8, 0.31]} color="#d6e8ff" line={0.6} />
        <Bolt p={[0, 0.68, 0.46]} s={0.3} />
        <Head at={[0, 1.2, 0.05]}>
          <Ball r={0.36} p={[0, 1.45, 0.1]} color={blue} /><Cone r={0.15} h={0.42} p={[0, 1.4, 0.56]} rot={[Math.PI / 2 + 0.25, 0, 0]} color="#ffc93c" />
          <Joint name="jaw" at={[0, 1.32, 0.35]}><Cone r={0.1} h={0.28} p={[0, 1.28, 0.5]} rot={[Math.PI / 2 + 0.2, 0, 0]} color="#e0952a" /></Joint>
          <Eyes x={0.17} y={1.52} z={0.37} r={0.095} />
          <Crown p={[0, 1.82, 0.05]} r={0.17} h={0.2} />
        </Head>
      </Torso>
      <Shot at={[0, 1.2, 0.6]}><Bolt p={[-0.2, 0, 0]} rot={[Math.PI / 2, 0, 0]} s={1.1} /><Bolt p={[0.25, 0.1, 0]} rot={[Math.PI / 2, 0, 0]} s={0.9} /></Shot>
    </group>
  );
}

/** Kite Bandit, hanging from the kite. */
export function KiteBandit() {
  const tunic = "#2f6f70";
  return (
    <group>
      <Legs x={0.16} y={0.4} r={0.1} color="#3a3f4a" foot="#6e4426" />
      <Torso y={0.42}>
        <Joint name="kite" at={[0, 1.3, 0]}>
          <Flat outline={[[-1.15, 0], [0, 0.42], [1.15, 0], [0, 0.1]]} depth={0.1} p={[0, 1.95, 0]} rot={[-0.35, 0, 0]} color="#ffd23f" />
          <Pair>{(x) => <Flat outline={[[0, 0], [0.42, 0], [0.12, 0.12]]} depth={0.12} s={[x, 1, 1]} p={[x * 0.7, 1.98, 0.02]} rot={[-0.35, 0, x * -0.1]} color="#e23b45" line={0.5} />}</Pair>
          <Pair>{(x) => <Tube points={[[x * 0.3, 1.45, 0.1], [x * 0.5, 1.72, 0.06], [x * 0.7, 2.0, 0]]} r={0.018} color="#4a3022" line={false} />}</Pair>
        </Joint>
        <Joint name="tail" at={[-0.3, 0.75, -0.3]}><Ball r={0.27} s={[1, 1.1, 0.9]} p={[-0.38, 0.68, -0.35]} color="#c99a5a" /></Joint>
        <Capsule r={0.31} len={0.3} p={[0, 0.75, 0]} color={tunic} /><Band y={0.6} r={0.32} color="#ffb52e" />
        <Pair>{(x) => <Arm side={x} at={[x * 0.3, 1.0, 0.03]} r={0.08} len={0.42} pose={[-2.7, 0, x * 0.15]} color={tunic} hand="#f0b98a" />}</Pair>
        <Head at={[0, 1.05, 0]}>
          <Ball r={0.33} p={[0, 1.35, 0]} color="#f0b98a" /><Ball r={0.35} s={[1.03, 0.6, 1.03]} p={[0, 1.52, -0.03]} color="#6e4426" />
          <Box size={[0.62, 0.17, 0.2]} p={[0, 1.38, 0.22]} color="#22222c" round={0.06} line={0.5} /><Eyes x={0.13} y={1.39} z={0.31} r={0.075} />
          <Mouth p={[0, 1.2, 0.31]} w={0.08} />
          <Joint name="earR" at={[-0.28, 1.4, -0.2]}><Box size={[0.32, 0.1, 0.04]} p={[-0.46, 1.36, -0.26]} rot={[0, 0.5, 0.3]} color="#22222c" round={0.015} /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Storm Monk. */
export function StormMonk() {
  const robe = "#3566b8";
  const skin = "#e8b088";
  return (
    <group>
      <Torso y={0.3}>
        <Lathe outline={[[0, 0], [0.52, 0], [0.44, 0.45], [0.33, 0.98], [0.2, 1.1], [0, 1.12]]} color={robe} />
        <Band y={0.6} r={0.42} color="#ffc93c" tube={0.05} /><Joint name="tail" at={[0.15, 0.6, 0.4]}><Box size={[0.12, 0.38, 0.04]} p={[0.16, 0.4, 0.47]} rot={[-0.12, 0, 0]} color="#ffc93c" round={0.015} /></Joint>
        {[-1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2].map((a) => <Ball key={a} r={0.065} p={[Math.sin(a) * 0.3, 1.03 - Math.cos(a) * 0.1, Math.cos(a) * 0.3 + 0.03]} color="#6ae6ff" line={0.5} />)}
        <Arm side={-1} at={[-0.32, 0.98, 0.05]} r={0.1} pose={[-1.2, 0.4, 0]} color={robe} hand={skin} />
        <Arm side={1} at={[0.32, 0.98, 0.05]} r={0.1} pose={[-1.0, 0, 0.5]} color={robe} hand={skin}>
          <Cyl top={0.04} h={1.6} p={[0, 0.1, 0]} color="#8a5a33" /><Box size={[0.2, 0.12, 0.2]} p={[0, 0.86, 0]} color="#ffc93c" /><Ball r={0.17} p={[0, 1.06, 0]} color="#8fe8ff" glow /><Bolt p={[0, 0.94, 0.17]} s={0.24} color="#2f6fd6" />
        </Arm>
        <Head at={[0, 1.08, 0]}>
          <Ball r={0.37} p={[0, 1.42, 0]} color={skin} /><Pair>{(x) => <Ball r={0.08} s={[0.5, 1, 1]} p={[x * 0.37, 1.4, 0]} color={skin} />}</Pair>
          <Eyes x={0.14} y={1.47} z={0.3} r={0.085} /><Bolt p={[0, 1.58, 0.33]} rot={[-0.4, 0, 0]} s={0.2} color="#2f8fe6" /><Mouth p={[0, 1.27, 0.34]} w={0.1} />
        </Head>
      </Torso>
      <Shot at={[0, 1.0, 0.6]}><Ball r={0.22} color="#8fe8ff" glow /><Bolt p={[0, 0, 0.1]} rot={[Math.PI / 2, 0, 0]} s={0.85} /></Shot>
    </group>
  );
}

/** Wind Djinn, half person and half whirlwind. */
export function WindDjinn() {
  const skin = "#3fb0b8";
  return (
    <group>
      <Joint name="spinY" at={[0, 0.5, 0]}>
        {[[0.12, 0.1], [0.24, 0.27], [0.36, 0.46], [0.46, 0.66]].map(([r, y], i) => <Ball key={y} r={r} s={[1, 0.42, 1]} p={[Math.sin(i * 1.8) * 0.06, y, Math.cos(i * 1.8) * 0.06]} color={i % 2 ? "#d6f3fb" : "#9fdcee"} />)}
        {[0.4, 0.56].map((y, i) => <Ball key={y} r={0.07} s={[1.6, 0.8, 0.8]} p={[i ? 0.42 : -0.36, y, i ? 0.1 : 0.15]} color="#ffffff" line={0.5} />)}
      </Joint>
      <Torso y={0.75}>
        <Band y={0.84} r={0.3} color="#7a3aa8" tube={0.09} /><Ball r={0.33} s={[1.05, 1, 0.85]} p={[0, 1.08, 0]} color={skin} />
        <Arm side={-1} at={[-0.32, 1.22, 0]} r={0.08} len={0.36} pose={[0.2, 0, -0.9]} color={skin} />
        <Arm side={1} at={[0.32, 1.22, 0.05]} r={0.08} len={0.44} pose={[-1.3, 0, 0.5]} color={skin}><Joint name="orb"><Ball r={0.2} s={[1, 1, 0.8]} p={[0, 0.02, 0.16]} color="#e6fbff" /><Ring r={0.13} tube={0.025} arc={4.5} p={[0, 0.02, 0.33]} color="#9fdcee" line={false} /></Joint></Arm>
        <Head at={[0, 1.38, 0]}>
          <Ball r={0.32} p={[0, 1.65, 0]} color={skin} /><Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.3, 1.65, 0]}><Cone r={0.07} h={0.3} p={[x * 0.42, 1.7, 0]} rot={[0, 0, x * -1.2]} color={skin} /></Joint>}</Pair>
          <Eyes x={0.13} y={1.7} z={0.26} r={0.08} /><Mouth p={[0, 1.52, 0.29]} w={0.09} curve={-0.02} />
          <Joint name="earR" at={[0, 1.92, 0]}><Tube points={[[0, 1.92, 0], [0, 2.15, -0.05], [-0.1, 2.25, -0.3], [-0.15, 2.12, -0.5]]} r={0.11} taper={0.7} color="#ffffff" /></Joint>
        </Head>
      </Torso>
      <Shot at={[0.1, 1.0, 0.6]}>{[0.12, 0.2, 0.28, 0.36].map((r, i) => <Ball key={r} r={r} s={[1, 0.4, 1]} p={[Math.sin(i * 2) * 0.05, -0.35 + i * 0.22, 0]} color={i % 2 ? "#d6f3fb" : "#9fdcee"} />)}</Shot>
    </group>
  );
}

/** The Storm Titan, with a lightning blade. */
export function StormTitan() {
  const stone = "#5d6b8a";
  const cloud = "#c3cde2";
  return (
    <group>
      <Legs x={0.28} y={0.36} r={0.18} color="#4a5672" foot="#4a5672" />
      <Torso y={0.42}>
        <Ball r={0.6} s={[1.08, 1.08, 0.88]} p={[0, 0.95, 0]} color={stone} /><Bolt p={[0, 0.82, 0.55]} rot={[-0.1, 0, 0]} s={0.48} />
        {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return <Ball key={i} r={0.23} p={[Math.sin(a) * 0.55, 0.52, Math.cos(a) * 0.46]} color={cloud} />; })}
        <Arm side={-1} at={[-0.62, 1.28, 0]} r={0.17} len={0.6} pose={[-0.3, 0, -0.35]} color={stone} handR={0.23} />
        <Arm side={1} at={[0.62, 1.28, 0.05]} r={0.17} len={0.54} pose={[-1.1, 0, 0.5]} color={stone} handR={0.23}><Bolt p={[0, 0.05, 0]} s={1.25} /></Arm>
        <Pair>{(x) => <group><Ball r={0.27} p={[x * 0.6, 1.38, 0]} color={cloud} /><Ball r={0.2} p={[x * 0.42, 1.48, 0.12]} color={cloud} /></group>}</Pair>
        <Head at={[0, 1.45, 0]}>
          <Ball r={0.37} s={[1, 1.05, 0.95]} p={[0, 1.75, 0]} color="#4a5672" /><Eyes x={0.14} y={1.8} z={0.31} r={0.085} glow="#6af0ff" />
          <Joint name="jaw" at={[0, 1.6, 0.2]}><Mouth p={[0, 1.57, 0.34]} w={0.12} r={0.025} /></Joint>
          <Crown p={[0, 2.12, 0]} r={0.32} h={0.32} gem="#4fd8f0" />
        </Head>
      </Torso>
    </group>
  );
}

export const SKY_MODELS = { cloudram: CloudRam, thunderbird: Thunderbird, kitebandit: KiteBandit, stormmonk: StormMonk, winddjinn: WindDjinn, stormtitan: StormTitan };
