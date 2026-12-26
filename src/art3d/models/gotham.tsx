import { Ball, Box, Capsule, Cone, Cyl, Flat, G, INK, Joint, Lathe, Pair, Ring, Tube, sided } from "../kit";
import { Arm, Band, Cape, Eyes, Head, Legs, Mouth, Shot, Torso } from "./parts";

/** The night city's crooks. */

/** Alley Cat. */
export function AlleyCat() {
  const fur = "#4a4760";
  const Claws = () => <>{[-0.07, 0, 0.07].map((x) => <Cone key={x} r={0.025} h={0.16} p={[x, 0.02, 0.17]} rot={[Math.PI / 2, 0, 0]} color="#ffffff" line={0.4} />)}</>;
  return (
    <group>
      <Joint name="tail" at={[0, 0.35, -0.35]}><Tube points={[[0, 0.35, -0.35], [-0.3, 0.3, -0.7], [-0.65, 0.6, -0.65], [-0.55, 1.0, -0.6]]} r={0.1} color={fur} /></Joint>
      <Legs x={0.2} y={0.26} r={0.12} color={fur} foot="#ffffff" />
      <Torso y={0.3}>
        <Ball r={0.4} s={[1, 1.15, 0.92]} p={[0, 0.65, 0]} color={fur} /><Ball r={0.26} s={[1, 1.3, 0.5]} p={[0, 0.6, 0.27]} color="#dcdcf0" line={0.6} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.32, 0.92, 0.05]} r={0.085} len={0.38} pose={[x === 1 ? -1.4 : -0.6, 0, x * 0.5]} color={fur}><Claws /></Arm>}</Pair>
        <Head at={[0, 1.02, 0]}>
          <Ball r={0.45} s={[1.1, 0.92, 0.95]} p={[0, 1.38, 0]} color={fur} />
          <Box size={[0.86, 0.24, 0.24]} p={[0, 1.42, 0.32]} color="#1f1d2b" round={0.1} line={0.5} /><Eyes x={0.19} y={1.43} z={0.4} r={0.115} glow="#ffd23f" />
          <Ball r={0.05} p={[0, 1.27, 0.45]} color="#ff8fb0" line={0.5} />
          <Joint name="jaw" at={[0, 1.2, 0.3]}><Mouth p={[0, 1.19, 0.43]} w={0.1} curve={-0.03} /></Joint>
          <Pair>{(x) => [0, 1].map((i) => <Capsule key={i} r={0.01} len={0.3} p={[x * 0.42, 1.26 - i * 0.07, 0.34]} rot={[0, x * 0.4, Math.PI / 2 + x * (0.1 - i * 0.25)]} color={INK} line={false} />)}</Pair>
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.3, 1.68, 0]}><Cone r={0.17} h={0.42} p={[x * 0.32, 1.84, 0]} rot={[0, 0, x * -0.2]} color={fur} /><Cone r={0.09} h={0.24} p={[x * 0.32, 1.8, 0.09]} rot={[0, 0, x * -0.2]} color="#ff9ab0" line={false} /></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** Getaway Goon and the loot. */
export function Goon() {
  const skin = "#f0b98a";
  return (
    <group>
      <Legs color="#2f3a5c" foot="#22222c" />
      <Torso>
        <Capsule r={0.38} len={0.26} p={[0, 0.74, 0]} color="#f5f2ea" />{[0.5, 0.68, 0.86, 1.02].map((y) => <Band key={y} y={y} r={y > 0.95 ? 0.32 : 0.38} color="#22222c" />)}
        <Arm side={-1} at={[-0.38, 0.98, 0]} color="#f5f2ea" hand="#22222c" pose={[-0.9, 0, -0.3]}><Cyl top={0.04} h={0.9} p={[0, 0.15, 0]} color="#d6404a" /><Ring r={0.1} tube={0.04} arc={3.4} p={[0.1, 0.6, 0]} color="#d6404a" /></Arm>
        <Arm side={1} at={[0.38, 1.0, 0]} color="#f5f2ea" hand="#22222c" pose={[0.5, 0, 0.8]}>
          <Ball r={0.38} s={[1, 1.05, 0.95]} p={[0.08, -0.25, -0.12]} color="#c99a5a" /><Cone r={0.17} h={0.26} p={[0.02, 0.12, -0.05]} rot={[Math.PI, 0, 0]} color="#c99a5a" />
          <G p={[0.2, -0.27, 0.22]} rot={[0, 0.5, 0]}><Pair>{(x) => <Capsule r={0.025} len={0.24} p={[x * 0.055, 0, 0.02]} rot={[0, 0, x * 0.38]} color="#5a3f1f" line={false} />}</Pair><Capsule r={0.02} len={0.08} p={[0, -0.03, 0.02]} rot={[0, 0, Math.PI / 2]} color="#5a3f1f" line={false} /></G>
        </Arm>
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.38} p={[0, 1.45, 0]} color={skin} /><Box size={[0.7, 0.2, 0.22]} p={[0, 1.5, 0.26]} color="#22222c" round={0.07} line={0.5} /><Eyes x={0.14} y={1.5} z={0.36} r={0.08} />
          <Ball r={0.07} p={[0, 1.39, 0.4]} color="#e39a6c" line={0.5} /><Joint name="jaw" at={[0, 1.3, 0.2]}><Mouth p={[0, 1.24, 0.34]} w={0.1} /></Joint>
          <Ball r={0.41} s={[1.05, 0.55, 1.05]} p={[0, 1.7, -0.02]} color="#4f5f85" /><Ball r={0.32} s={[1, 0.16, 0.9]} p={[0, 1.63, 0.4]} color="#4f5f85" />
        </Head>
      </Torso>
    </group>
  );
}

/** Sewer Gator. */
export function Gator() {
  const skin = "#5aa04a";
  return (
    <group>
      <Joint name="tail" at={[0, 0.4, -0.35]}><Tube points={[[0, 0.45, -0.3], [-0.1, 0.25, -0.8], [-0.35, 0.18, -1.15], [-0.6, 0.35, -1.25]]} r={0.24} taper={0.85} color={skin} />{[-0.6, -0.85].map((z) => <Cone key={z} r={0.08} h={0.22} p={[-0.08 + (z + 0.6) * 0.3, 0.55 + (z + 0.6) * 0.3, z]} rot={[-0.6, 0, 0]} color="#3f7a34" line={0.7} />)}</Joint>
      <Legs x={0.24} y={0.32} r={0.14} color={skin} foot={skin} />
      <Torso>
        <Ball r={0.5} s={[1, 1.12, 0.92]} p={[0, 0.78, 0]} color={skin} /><Ball r={0.36} s={[1, 1.2, 0.5]} p={[0, 0.72, 0.31]} color="#d9e89a" line={0.6} />
        {[0.55, 0.75, 0.95].map((y) => <Capsule key={y} r={0.018} len={0.4} p={[0, y, 0.5 - Math.abs(y - 0.72) * 0.2]} rot={[0, 0, Math.PI / 2]} color="#a9bd6a" line={false} />)}
        <Arm side={-1} at={[-0.42, 1.0, 0.05]} r={0.1} pose={[-0.9, 0, -0.4]} color={skin}><Cyl top={0.34} h={0.07} p={[0, 0, 0.14]} rot={[Math.PI / 2, 0, 0]} color="#8b93a0" />{[-0.14, 0, 0.14].map((x) => <Box key={x} size={[0.04, 0.4, 0.03]} p={[x, 0, 0.19]} color="#4a505c" line={false} round={0.01} />)}</Arm>
        <Arm side={1} at={[0.42, 1.0, 0.05]} r={0.1} pose={[-1.1, 0, 0.4]} color={skin}>{[-0.08, 0, 0.08].map((x) => <Cone key={x} r={0.03} h={0.14} p={[x, 0.02, 0.15]} rot={[Math.PI / 2, 0, 0]} color="#ffffff" line={0.4} />)}</Arm>
        <Head at={[0, 1.25, 0]}>
          <Ball r={0.36} s={[1.05, 0.9, 1]} p={[0, 1.5, 0]} color={skin} /><Box size={[0.52, 0.24, 0.85]} p={[0, 1.5, 0.55]} round={0.11} color={skin} />
          <Pair>{(x) => <Ball r={0.06} p={[x * 0.13, 1.63, 0.9]} color={skin} line={0.7} />}</Pair>
          <Pair>{(x) => [0.4, 0.6, 0.8].map((z) => <Cone key={z} r={0.04} h={0.13} p={[x * 0.23, 1.36, z]} rot={[Math.PI, 0, 0]} color="#fffbe8" line={0.35} />)}</Pair>
          <Joint name="jaw" at={[0, 1.36, 0.05]}><Box size={[0.46, 0.13, 0.8]} p={[0, 1.24, 0.5]} round={0.06} color="#7fbf6a" /><Box size={[0.36, 0.04, 0.7]} p={[0, 1.31, 0.5]} color="#b3404a" line={false} round={0.015} /><Pair>{(x) => [0.5, 0.72].map((z) => <Cone key={z} r={0.035} h={0.12} p={[x * 0.19, 1.35, z]} color="#fffbe8" line={0.35} />)}</Pair></Joint>
          <Pair>{(x) => <Ball r={0.16} p={[x * 0.2, 1.82, 0.12]} color={skin} />}</Pair><Eyes x={0.2} y={1.86} z={0.22} r={0.11} glow="#ffd23f" />
        </Head>
      </Torso>
    </group>
  );
}

/** Crossword Crook, armed with a pencil. */
export function Crook() {
  const skin = "#f0b98a";
  return (
    <group>
      <Legs color="#22222c" foot="#22222c" />
      <Torso>
        <Box size={[0.72, 0.68, 0.5]} p={[0, 0.74, 0]} color="#ffffff" round={0.08} />
        {Array.from({ length: 16 }, (_, i) => [i % 4, Math.floor(i / 4)]).filter(([x, y]) => (x + y) % 2 === 0).map(([x, y]) => <Box key={`${x}${y}`} size={[0.155, 0.155, 0.03]} p={[-0.235 + x * 0.157, 0.5 + y * 0.157, 0.25]} color="#22222c" line={false} round={0.01} />)}
        <Pair>{(x) => <Cone r={0.09} h={0.17} p={[x * 0.09, 1.08, 0.28]} rot={[0, 0, x * Math.PI / 2]} color="#7a3aa8" line={0.7} />}</Pair>
        <Arm side={-1} at={[-0.38, 0.98, 0]} r={0.085} pose={[-0.4, 0, -1.0]} color="#ffffff" hand="#7a3aa8" />
        <Arm side={1} at={[0.38, 0.98, 0.05]} r={0.085} pose={[-1.0, 0, 0.5]} color="#ffffff" hand="#7a3aa8">
          <Cyl top={0.09} h={1.05} p={[0, 0.2, 0]} seg={6} color="#ffc93c" /><Cone r={0.09} h={0.24} p={[0, 0.84, 0]} seg={6} color="#f5d9ac" /><Cone r={0.04} h={0.1} p={[0, 0.93, 0]} color={INK} line={0.4} /><Cyl top={0.092} h={0.16} p={[0, -0.4, 0]} color="#ff9ab0" />
        </Arm>
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.37} p={[0, 1.44, 0]} color={skin} /><Box size={[0.7, 0.24, 0.22]} p={[0, 1.5, 0.25]} color="#7a3aa8" round={0.09} line={0.5} /><Eyes x={0.15} y={1.5} z={0.35} r={0.09} />
          <Ball r={0.06} p={[0, 1.38, 0.38]} color="#e39a6c" line={0.5} /><Joint name="jaw" at={[0, 1.3, 0.2]}><Tube points={[[-0.2, 1.34, 0.32], [-0.08, 1.27, 0.38], [0, 1.31, 0.39], [0.08, 1.27, 0.38], [0.2, 1.34, 0.32]]} r={0.028} color={INK} line={false} /></Joint>
          <Cyl top={0.55} h={0.05} p={[0, 1.72, 0]} color="#22222c" /><Ball r={0.34} s={[1, 0.85, 1]} p={[0, 1.78, 0]} color="#22222c" /><Band y={1.79} r={0.34} color="#7a3aa8" tube={0.05} />
        </Head>
      </Torso>
    </group>
  );
}

/** Vault Bruiser: the door is a shield, and a fist. */
export function Bruiser() {
  const suit = "#33395c";
  const skin = "#e0a37a";
  return (
    <group>
      <Legs x={0.24} r={0.15} color={suit} foot="#22222c" />
      <Torso>
        <Ball r={0.58} s={[1.12, 1, 0.88]} p={[0, 0.84, 0]} color={suit} /><Cone r={0.2} h={0.5} p={[0, 1.02, 0.44]} rot={[Math.PI - 0.25, 0, 0]} s={[1, 1, 0.4]} color="#ffffff" line={0.6} /><Cone r={0.07} h={0.4} p={[0, 0.98, 0.52]} rot={[Math.PI - 0.2, 0, 0]} color="#d6404a" line={0.6} />
        <Arm side={-1} at={[-0.6, 1.15, 0]} r={0.17} len={0.52} pose={[-0.4, 0, -0.35]} color={suit} hand={skin} handR={0.21} />
        <Arm side={1} at={[0.6, 1.15, 0.05]} r={0.17} len={0.44} pose={[-1.0, 0, 0.35]} color={suit} hand={skin}>
          <G p={[0.02, -0.02, 0.22]}><Cyl top={0.52} h={0.14} rot={[Math.PI / 2, 0, 0]} color="#8f97a6" /><Cyl top={0.4} h={0.18} rot={[Math.PI / 2, 0, 0]} color="#b7c0ce" line={0.6} />
            <Joint name="spin">{[0, 1, 2].map((i) => <Capsule key={i} r={0.035} len={0.5} p={[0, 0, 0.13]} rot={[0, 0, (i * Math.PI) / 3]} color="#e0b03a" line={0.5} />)}<Ring r={0.24} tube={0.035} p={[0, 0, 0.13]} color="#e0b03a" line={0.5} /><Ball r={0.09} p={[0, 0, 0.14]} color="#e0b03a" line={0.5} /></Joint>
            {Array.from({ length: 8 }, (_, i) => <Ball key={i} r={0.03} p={[Math.cos(i * 0.785) * 0.46, Math.sin(i * 0.785) * 0.46, 0.08]} color="#3a434e" line={false} />)}</G>
        </Arm>
        <Head at={[0, 1.32, 0.02]}>
          <Ball r={0.36} p={[0, 1.55, 0.02]} color={skin} /><Eyes x={0.14} y={1.58} z={0.32} r={0.085} /><Ball r={0.08} p={[0, 1.48, 0.38]} color="#c98560" line={0.5} />
          <Joint name="jaw" at={[0, 1.42, 0.1]}><Ball r={0.27} s={[1.05, 0.5, 0.85]} p={[0, 1.34, 0.16]} color="#c98f6c" line={0.7} /></Joint>
          <Cyl top={0.56} h={0.05} p={[0, 1.78, 0]} rot={[0.08, 0, 0]} color={suit} /><Cyl top={0.3} bottom={0.35} h={0.34} p={[0, 1.95, 0]} color={suit} /><Band y={1.85} r={0.34} color="#d6404a" tube={0.055} />
        </Head>
      </Torso>
    </group>
  );
}

/** The Night Mayor, holding the key to the city. */
export function NightMayor() {
  const coat = "#2f2950";
  return (
    <group>
      <Cape y={1.25} w={1.25} h={1.15} color="#1d1a3a" />
      <Legs color="#22222c" foot="#22222c" />
      <Torso>
        <Lathe outline={[[0, 0.3], [0.5, 0.32], [0.46, 0.6], [0.4, 1.0], [0.26, 1.18], [0, 1.2]]} color={coat} />
        <Tube points={[[-0.3, 1.08, 0.26], [0, 0.82, 0.45], [0.34, 0.5, 0.4]]} r={0.07} color="#d6404a" /><Ball r={0.1} s={[1, 1, 0.5]} p={[0.28, 0.56, 0.46]} color="#ffc93c" line={0.6} />
        <Arm side={-1} at={[-0.42, 1.08, 0.03]} r={0.11} len={0.44} pose={[-0.7, 0, -0.5]} color={coat} hand="#ffffff" />
        <Arm side={1} at={[0.42, 1.08, 0.05]} r={0.11} len={0.44} pose={[-0.95, 0, 0.55]} color={coat} hand="#ffffff">
          <Cyl top={0.05} h={1.35} p={[0, 0.15, 0]} color="#e0b03a" /><Ring r={0.17} tube={0.055} p={[0, 1.0, 0]} color="#e0b03a" /><Box size={[0.22, 0.09, 0.07]} p={[0.13, -0.38, 0]} color="#e0b03a" round={0.02} /><Box size={[0.16, 0.09, 0.07]} p={[0.1, -0.22, 0]} color="#e0b03a" round={0.02} />
        </Arm>
        <Head at={[0, 1.2, 0]}>
          <Ball r={0.41} s={[1, 1.02, 0.95]} p={[0, 1.55, 0]} color="#f5e4a0" /><Eyes x={0.16} y={1.63} z={0.34} r={0.1} glow="#ff4a4a" /><Ring r={0.14} tube={0.02} p={[0.17, 1.63, 0.42]} color="#e0b03a" line={0.4} />
          <Joint name="jaw" at={[0, 1.45, 0.15]}><Ball r={0.23} s={[1.2, 0.5, 0.6]} p={[0, 1.38, 0.29]} color="#ffffff" line={0.7} />{[-0.14, -0.05, 0.05, 0.14].map((x) => <Box key={x} size={[0.012, 0.18, 0.02]} p={[x, 1.38, 0.435 - x * x * 1.5]} color={INK} line={false} round={0.004} />)}</Joint>
          <Cyl top={0.6} h={0.06} p={[0, 1.88, 0]} rot={[0.05, 0, 0]} color="#1d1a3a" /><Cyl top={0.38} bottom={0.34} h={0.55} p={[0, 2.16, 0]} color="#1d1a3a" /><Band y={1.97} r={0.355} color="#7a3aa8" tube={0.05} />
        </Head>
      </Torso>
      <Shot at={[-0.3, 1.0, 0.6]}><Flat outline={[[-0.24, -0.3], [0.24, -0.3], [0.24, 0.3], [-0.24, 0.3]]} depth={0.03} color="#fffaf0" /><Box size={[0.34, 0.12, 0.04]} p={[0, 0.02, 0.03]} rot={[0, 0, 0.3]} color="#d6404a" line={0.4} round={0.015} /></Shot>
    </group>
  );
}

export const GOTHAM_MODELS = { alleycat: AlleyCat, goon: Goon, gator: Gator, crook: Crook, bruiser: Bruiser, nightmayor: NightMayor };
