import { Ball, Box, Capsule, Cone, Cyl, G, INK, Joint, Pair, Tube, sided, type V3 } from "../kit";
import { Arm, Eyes, Head, Legs, Shot, Teeth, Torso } from "./parts";

/** The neon city's enemies. */

const Led = ({ p, color, w = 0.08, h = 0.08 }: { p: V3; color: string; w?: number; h?: number }) => <Box size={[w, h, 0.03]} p={p} color={color} glow line={false} round={0.012} />;
/** A glowing zigzag mouth on a screen. */
const Zigzag = ({ p, w, color }: { p: V3; w: number; color: string }) => <Tube points={Array.from({ length: 7 }, (_, i) => [p[0] + ((i - 3) / 3) * w, p[1] + (i % 2 ? 0.04 : -0.04), p[2]] as V3)} r={0.018} color={color} glow line={false} />;

/** Glitch Bot. */
export function GlitchBot() {
  const body = "#8189a8";
  return (
    <group>
      <Legs x={0.18} y={0.26} r={0.08} color="#4a5068" foot="#4a5068" />
      <Torso y={0.28}>
        <Box size={[0.72, 0.52, 0.5]} p={[0, 0.55, 0]} color={body} round={0.07} />
        <Box size={[0.36, 0.2, 0.05]} p={[0, 0.58, 0.26]} color="#5a6180" line={0.5} round={0.03} /><Led p={[-0.08, 0.58, 0.3]} color="#6aff8a" /><Led p={[0.08, 0.58, 0.3]} color="#ff5a6a" />
        <Pair>{(x) => <Arm side={x} at={[x * 0.38, 0.72, 0.05]} r={0.07} len={0.36} pose={[-0.7, 0, x * 0.7]} color="#a5acc8" />}</Pair>
        <Head at={[0, 0.85, 0]}>
          <Box size={[0.95, 0.66, 0.55]} p={[0, 1.2, 0]} color="#a5acc8" round={0.09} />
          <Box size={[0.74, 0.48, 0.06]} p={[-0.02, 1.2, 0.27]} color="#191a3a" line={0.6} round={0.03} />
          <Led p={[-0.2, 1.27, 0.32]} color="#4fe8ff" w={0.13} h={0.13} /><Led p={[0.08, 1.27, 0.32]} color="#4fe8ff" w={0.18} h={0.1} />
          <Joint name="glitch" at={[0, 1.38, 0.32]}><Led p={[-0.12, 1.39, 0.32]} color="#ff3fc8" w={0.36} h={0.035} /></Joint>
          <Zigzag p={[-0.05, 1.08, 0.32]} w={0.2} color="#4fe8ff" />
          <Tube points={[[0.32, 1.42, 0.31], [0.22, 1.3, 0.32], [0.3, 1.2, 0.32], [0.2, 1.0, 0.31]]} r={0.012} color="#ffffff" glow line={false} />
          <Joint name="earR" at={[0.1, 1.52, 0]}><Cyl top={0.025} h={0.26} p={[0.12, 1.64, 0]} rot={[0, 0, -0.15]} color="#4a5068" /><Ball r={0.09} p={[0.14, 1.82, 0]} color="#ff3fc8" glow /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Spy Drone. */
export function Drone() {
  return (
    <Torso y={0.8}>
      <Ball r={0.46} s={[1.1, 0.72, 1.05]} p={[0, 0.85, 0]} color="#39405e" />
      <Tube points={[[-0.35, 1.04, 0.2], [0, 1.16, 0.26], [0.35, 1.04, 0.2]]} r={0.03} color="#ff3fc8" glow line={0.4} />
      <Pair>
        {(x) => (
          <group>
            <Tube points={[[x * 0.35, 0.98, 0], [x * 0.6, 1.2, 0], [x * 0.72, 1.3, 0]]} r={0.07} color="#4a5272" />
            <Joint name="rotor" at={[x * 0.74, 1.4, 0]}><Cyl top={0.07} h={0.12} p={[x * 0.74, 1.37, 0]} color="#22222c" /><Box size={[0.95, 0.03, 0.12]} p={[x * 0.74, 1.44, 0]} color="#bff2ff" round={0.014} line={0.7} /><Box size={[0.12, 0.03, 0.95]} p={[x * 0.74, 1.44, 0]} color="#bff2ff" round={0.014} line={0.7} /></Joint>
            <Tube points={[[x * 0.2, 0.6, 0], [x * 0.35, 0.4, 0]]} r={0.035} color="#22222c" line={0.6} /><Capsule r={0.04} len={0.4} p={[x * 0.36, 0.38, 0]} rot={[Math.PI / 2, 0, 0]} color="#22222c" line={0.6} />
          </group>
        )}
      </Pair>
      <Joint name="eye1" at={[0, 0.85, 0.4]}><Ball r={0.24} s={[1, 1, 0.6]} p={[0, 0.85, 0.42]} color="#22222c" /><Ball r={0.16} s={[1, 1, 0.6]} p={[0, 0.85, 0.5]} color="#ff3a4a" glow line={0.5} /><Ball r={0.05} p={[-0.05, 0.91, 0.6]} color="#ffffff" glow line={false} /></Joint>
      <Shot at={[0, 0.85, 0.6]}><Capsule r={0.09} len={1.0} p={[0, 0, 0.5]} rot={[Math.PI / 2, 0, 0]} color="#ff3a4a" glow line={0.6} /><Capsule r={0.045} len={1.05} p={[0, 0.03, 0.54]} rot={[Math.PI / 2, 0, 0]} color="#ffd0d4" glow line={false} /></Shot>
    </Torso>
  );
}

/** Pixel Ghost, built from blocks. Each row can slide by itself. */
export function PixelGhost() {
  const lilac = "#b3a0f5";
  const rows: { y: number; w: number; name: string }[] = [
    { y: 1.62, w: 0.6, name: "row0" }, { y: 1.42, w: 0.95, name: "row1" }, { y: 1.22, w: 1.15, name: "row2" }, { y: 1.02, w: 1.15, name: "row3" }, { y: 0.82, w: 1.15, name: "row4" }, { y: 0.62, w: 1.15, name: "row5" },
  ];
  return (
    <Torso y={0.5}>
      {rows.map(({ y, w, name }, i) => (
        <Joint key={y} name={name} at={[0, y, 0]}>
          <Box size={[w, 0.21, 0.55]} p={[0, y, 0]} color={i % 2 ? lilac : "#c3b4fa"} round={0.02} line={0.8} />
          {i === 1 && <Pair>{(x) => <Box size={[0.24, 0.06, 0.05]} p={[x * 0.24, 1.47, 0.29]} rot={[0, 0, x * 0.35]} color={INK} line={false} round={0.01} />}</Pair>}
          {i === 2 && <Pair>{(x) => <group><Box size={[0.24, 0.26, 0.05]} p={[x * 0.24, 1.26, 0.29]} color="#22222c" line={false} round={0.01} /><Led p={[x * 0.24 - 0.05, 1.3, 0.33]} color="#4fe8ff" w={0.11} h={0.11} /></group>}</Pair>}
          {i === 4 && <group><Box size={[0.6, 0.11, 0.05]} p={[0, 0.86, 0.29]} color="#22222c" line={false} round={0.01} />{[-0.2, 0.2].map((x) => <Box key={x} size={[0.09, 0.08, 0.04]} p={[x, 0.89, 0.32]} color="#ffffff" line={false} round={0.01} />)}</group>}
        </Joint>
      ))}
      {[-0.46, 0, 0.46].map((x, i) => <Joint key={x} name={`wave${i}`} at={[x, 0.55, 0]}><Box size={[0.24, 0.22, 0.5]} p={[x, 0.44, 0]} color={lilac} round={0.02} line={0.8} /></Joint>)}
      <Shot at={[0, 0.95, 0.4]}>{([[-0.25, 0.1, 0], [0.2, 0.2, 0.2], [0, -0.1, 0.4], [0.28, -0.15, 0.1]] as V3[]).map((p, i) => <Box key={i} size={[0.17, 0.17, 0.17]} p={p} color={i % 2 ? "#4fe8ff" : "#ff3fc8"} glow round={0.01} />)}</Shot>
    </Torso>
  );
}

/** Vending Mimic. */
export function VendingMimic() {
  const red = "#d63a44";
  const cans = ["#ff5a6a", "#4fa8ff", "#6aff8a", "#ffd23f", "#ff3fc8", "#4fa8ff"];
  return (
    <group>
      <Pair>{(x) => <Joint name={sided("leg", x)} at={[x * 0.35, 0.12, 0]}><Box size={[0.24, 0.14, 0.4]} p={[x * 0.35, 0.07, 0]} color="#3a1a22" /></Joint>}</Pair>
      <Torso y={0.12}>
        <Box size={[1.15, 1.75, 0.7]} p={[0, 1.0, 0]} color={red} round={0.07} />
        <Box size={[0.95, 0.3, 0.06]} p={[0, 1.66, 0.35]} color="#241c4a" line={0.6} round={0.05} />
        <Eyes x={0.2} y={1.66} z={0.38} r={0.09} glow="#ffd23f" />
        <Box size={[0.66, 0.62, 0.05]} p={[-0.14, 1.12, 0.35]} color="#1b2344" line={0.6} round={0.03} />
        {cans.map((c, i) => <Cyl key={i} top={0.075} h={0.2} p={[-0.34 + (i % 3) * 0.2, 1.26 - Math.floor(i / 3) * 0.28, 0.4]} color={c} line={0.5} />)}
        {[1.3, 1.14, 0.98].map((y, i) => <Ball key={y} r={0.045} p={[0.38, y, 0.37]} color={["#ffd23f", "#6aff8a", "#ff5a6a"][i]} glow line={0.4} />)}
        <Box size={[0.9, 0.34, 0.08]} p={[0, 0.48, 0.34]} color="#22101a" line={0.6} round={0.04} />
        <Teeth p={[0, 0.6, 0.41]} w={0.74} n={7} h={0.16} r={0.05} bow={0} />
        <Joint name="jaw" at={[0, 0.34, 0.3]}><Box size={[0.94, 0.14, 0.2]} p={[0, 0.27, 0.4]} color="#b02a36" round={0.04} /><Teeth p={[0, 0.4, 0.44]} w={0.66} n={6} h={0.15} r={0.05} bow={0} up /></Joint>
        <Joint name="tongue" at={[0.2, 0.4, 0.4]}><Capsule r={0.07} len={0.2} p={[0.22, 0.4, 0.54]} rot={[1.2, 0, 0]} color="#ff7e9a" line={0.7} /></Joint>
      </Torso>
      <Shot at={[0, 0.5, 0.5]}><Cyl top={0.14} h={0.36} rot={[Math.PI / 2, 0, 0.3]} color="#4fa8ff" /><Cyl top={0.145} h={0.1} rot={[Math.PI / 2, 0, 0.3]} color="#ffffff" line={false} /></Shot>
      <Shot name="shotB" at={[0.05, 0.55, 0.5]}><Cyl top={0.14} h={0.36} rot={[0.9, 0, -0.4]} color="#6aff8a" /></Shot>
    </group>
  );
}

/** Hacker Rat, with a plug for a tail. */
export function HackerRat() {
  const hood = "#40327a";
  const fur = "#a3a0ad";
  return (
    <group>
      <Joint name="cable" at={[0.1, 0.4, -0.35]}>
        <Tube points={[[0.1, 0.4, -0.35], [0.3, 0.2, -0.75], [0.6, 0.5, -0.8], [0.65, 0.95, -0.7]]} r={0.06} color="#6a5fa0" />
        <Box size={[0.2, 0.2, 0.14]} p={[0.65, 1.05, -0.68]} color="#c3cad6" /><Pair>{(x) => <Cyl top={0.02} h={0.16} p={[0.65 + x * 0.05, 1.22, -0.68]} color="#e8edf2" line={0.4} />}</Pair>
      </Joint>
      <Legs x={0.17} y={0.24} r={0.1} color="#ff9ab0" foot="#ff9ab0" />
      <Torso y={0.3}>
        <Ball r={0.44} s={[1, 1.15, 0.92]} p={[0, 0.65, 0]} color={hood} />
        <Box size={[0.42, 0.2, 0.08]} p={[0, 0.5, 0.39]} color="#2f2460" round={0.04} line={0.6} /><Led p={[0, 0.5, 0.44]} color="#ff3fc8" w={0.24} h={0.035} />
        <Pair>{(x) => <Capsule r={0.018} len={0.16} p={[x * 0.09, 0.86, 0.4]} color="#ffffff" line={false} />}</Pair>
        <Pair>{(x) => <Arm side={x} at={[x * 0.36, 0.92, 0.08]} r={0.1} len={0.36} pose={[-1.0, 0, x * 0.4]} color={hood} hand="#ff9ab0" />}</Pair>
        <Head at={[0, 1.05, 0]}>
          <Ball r={0.43} p={[0, 1.38, -0.05]} color={hood} />
          <Ball r={0.34} s={[1, 0.95, 0.9]} p={[0, 1.34, 0.14]} color={fur} /><Cone r={0.2} h={0.42} p={[0, 1.27, 0.5]} rot={[Math.PI / 2, 0, 0]} color={fur} />
          <Ball r={0.07} p={[0, 1.29, 0.71]} color="#ff9ab0" line={0.6} />
          <Joint name="jaw" at={[0, 1.18, 0.35]}><Ball r={0.13} s={[0.9, 0.35, 1.2]} p={[0, 1.12, 0.44]} color="#8b8898" line={0.6} /></Joint><Teeth p={[0, 1.13, 0.6]} w={0.08} n={2} h={0.12} bow={0} />
          <Box size={[0.66, 0.17, 0.2]} p={[0, 1.45, 0.34]} color="#22222c" round={0.05} line={0.6} />
          <Pair>{(x) => <Box size={[0.2, 0.06, 0.03]} p={[x * 0.15, 1.45, 0.45]} rot={[0, 0, x * 0.2]} color="#4fe8ff" glow line={false} round={0.012} />}</Pair>
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.26, 1.68, -0.05]}><Ball r={0.18} s={[1, 1, 0.4]} p={[x * 0.3, 1.8, -0.05]} color={fur} /><Ball r={0.11} s={[1, 1, 0.4]} p={[x * 0.3, 1.8, 0]} color="#ff9ab0" line={false} /></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** The Mainframe. */
export function Mainframe() {
  const steel = "#474f74";
  const cables: { name: string; pts: V3[]; color: string }[] = [
    { name: "armL", color: "#ff3fc8", pts: [[0.6, 1.0, 0.1], [0.95, 1.1, 0.25], [1.05, 0.75, 0.5], [0.85, 0.55, 0.75]] },
    { name: "armR", color: "#4fe8ff", pts: [[-0.6, 1.0, 0.1], [-0.95, 1.1, 0.25], [-1.05, 0.75, 0.5], [-0.85, 0.55, 0.75]] },
    { name: "cableL", color: "#4fe8ff", pts: [[0.6, 0.5, 0.1], [0.85, 0.5, 0.3], [0.95, 0.25, 0.5], [0.8, 0.12, 0.7]] },
    { name: "cableR", color: "#ff3fc8", pts: [[-0.6, 0.5, 0.1], [-0.85, 0.5, 0.3], [-0.95, 0.25, 0.5], [-0.8, 0.12, 0.7]] },
  ];
  return (
    <group>
      <Box size={[1.4, 0.18, 0.95]} p={[0, 0.09, 0]} color="#2b3150" round={0.05} />
      {cables.map(({ name, pts, color }) => <Joint key={name} name={name} at={pts[0]}><Tube points={pts} r={0.055} color={color} glow line={0.8} /><Box size={[0.18, 0.18, 0.18]} p={pts[3]} color="#aab2d0" /></Joint>)}
      <Torso y={0.18}>
        <Box size={[1.2, 0.95, 0.78]} p={[0, 0.65, 0]} color={steel} round={0.06} />
        {[0.9, 0.65, 0.4].map((y, row) => (
          <G key={y} p={[0, y, 0.4]}>
            <Box size={[1.02, 0.19, 0.05]} p={[0, 0, 0]} color="#2b3150" line={0.5} round={0.03} />
            {[0, 1, 2, 3, 4].map((i) => <Led key={i} p={[-0.4 + i * 0.13, 0, 0.04]} color={["#6aff8a", "#ffd23f", "#ff3fc8", "#4fe8ff", "#ff5a6a"][(i + row * 2) % 5]} w={0.06} h={0.06} />)}
            <Box size={[0.24, 0.035, 0.03]} p={[0.32, 0, 0.03]} color="#7f88b0" line={false} round={0.01} />
          </G>
        ))}
        <Head at={[0, 1.15, 0]}>
          <Box size={[1.4, 0.88, 0.75]} p={[0, 1.6, 0]} color="#59628c" round={0.08} /><Box size={[1.16, 0.66, 0.06]} p={[0, 1.6, 0.37]} color="#1a1238" line={0.6} round={0.04} />
          <Joint name="eye" at={[0, 1.7, 0.41]}><Pair>{(x) => <group><Box size={[0.36, 0.17, 0.03]} p={[x * 0.28, 1.72, 0.41]} rot={[0, 0, x * 0.25]} color="#ff3fc8" glow line={false} round={0.012} /><Led p={[x * 0.24, 1.71, 0.435]} color="#ffffff" w={0.09} h={0.09} /></group>}</Pair></Joint>
          <Joint name="glitch" at={[0, 1.44, 0.41]}><Zigzag p={[0, 1.44, 0.42]} w={0.36} color="#ff3fc8" /></Joint>
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.45, 2.02, 0]}><Cyl top={0.025} h={0.24} p={[x * 0.47, 2.14, 0]} rot={[0, 0, x * -0.15]} color="#2b3150" /><Ball r={0.08} p={[x * 0.49, 2.29, 0]} color={x === 1 ? "#ff3fc8" : "#4fe8ff"} glow /></Joint>}</Pair>
        </Head>
      </Torso>
      <Shot at={[0, 1.6, 0.5]}><Box size={[0.8, 0.12, 0.7]} p={[0, 0, 0.35]} color="#ff3fc8" glow round={0.05} /><Box size={[0.6, 0.06, 0.75]} p={[0, 0.04, 0.4]} color="#ffd0f2" glow line={false} round={0.02} /></Shot>
    </group>
  );
}

export const NEON_MODELS = { glitchbot: GlitchBot, drone: Drone, pixelghost: PixelGhost, vendingmimic: VendingMimic, hackerrat: HackerRat, mainframe: Mainframe };
