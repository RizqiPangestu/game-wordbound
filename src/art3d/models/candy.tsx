import { Ball, Box, Capsule, Cone, Cyl, G, INK, Joint, Pair, Tube, sided } from "../kit";
import { Arm, Crown, Eyes, Head, Legs, Mouth, Shot, Teeth, Torso } from "./parts";

/** Candy land's enemies. */

/** A round lollipop with a swirl, facing z. */
const Lolly = ({ p, r = 0.3, color, swirl = "#ffffff" }: { p: [number, number, number]; r?: number; color: string; swirl?: string }) => (
  <G p={p}>
    <Ball r={r} s={[1, 1, 0.6]} color={color} />
    <Tube points={Array.from({ length: 14 }, (_, i) => { const a = i * 0.85; const k = (i / 13) * r * 0.78; return [Math.cos(a) * k, Math.sin(a) * k, r * 0.6 * Math.sqrt(1 - (k / r) ** 2) + 0.01]; })} r={r * 0.07} color={swirl} line={false} />
  </G>
);

/** Red and white rings along a stick, up from y = 0. */
const Cane = ({ h, r = 0.06, p = [0, 0, 0] }: { h: number; r?: number; p?: [number, number, number] }) => (
  <G p={p}>
    <Cyl top={r} h={h} p={[0, h / 2, 0]} color="#fffaf5" />
    {Array.from({ length: Math.floor(h / 0.22) }, (_, i) => <Cyl key={i} top={r * 1.06} h={0.09} p={[0, 0.12 + i * 0.22, 0]} rot={[0, 0, 0.35]} color="#e23b45" line={false} />)}
  </G>
);

/** Gummy Bear. */
export function GummyBear() {
  const red = "#e5404a";
  return (
    <group>
      <Legs x={0.22} y={0.32} r={0.16} color={red} foot={red} />
      <Torso>
        <Ball r={0.5} s={[1, 1.08, 0.92]} p={[0, 0.72, 0]} color={red} />
        <Ball r={0.26} s={[1, 1, 0.5]} p={[0, 0.68, 0.38]} color="#ff8088" line={0.6} />
        <Ball r={0.07} s={[1, 2, 0.5]} p={[0.27, 0.98, 0.35]} color="#ffc2c6" line={false} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.42, 0.95, 0.08]} r={0.15} len={0.32} pose={[-0.5, 0, x * 0.5]} color={red} />}</Pair>
        <Head at={[0, 1.15, 0]}>
          <Ball r={0.42} p={[0, 1.46, 0]} color={red} />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.28, 1.75, 0]}><Ball r={0.16} p={[x * 0.31, 1.82, 0]} color={red} /></Joint>}</Pair>
          <Ball r={0.2} s={[1.1, 0.8, 0.9]} p={[0, 1.36, 0.36]} color="#ff8088" /><Ball r={0.07} p={[0, 1.42, 0.54]} color={INK} line={false} />
          <Eyes x={0.17} y={1.56} z={0.34} r={0.09} />
          <Joint name="jaw" at={[0, 1.28, 0.3]}><Mouth p={[0, 1.27, 0.52]} w={0.09} /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Lolly Knight and the cane lance. */
export function LollyKnight() {
  return (
    <group>
      <Legs color="#b7bdc9" foot="#8f97a6" />
      <Torso>
        <Capsule r={0.35} len={0.28} p={[0, 0.76, 0]} color="#c3c9d4" />
        <Box size={[0.4, 0.62, 0.1]} p={[0, 0.72, 0.34]} color="#ff7eb6" />
        <Box size={[0.07, 0.36, 0.04]} p={[0, 0.74, 0.41]} color="#ffffff" line={false} /><Box size={[0.22, 0.07, 0.04]} p={[0, 0.82, 0.41]} color="#ffffff" line={false} />
        <Arm side={-1} at={[-0.36, 1.0, 0]} color="#c3c9d4" />
        <Arm side={1} at={[0.36, 1.0, 0.05]} pose={[-0.6, 0, 0.4]} color="#c3c9d4">
          <G rot={[1.35, 0, 0]} p={[0, -0.1, -0.5]}><Cane h={1.5} r={0.065} /><Cone r={0.09} h={0.26} p={[0, 1.6, 0]} color="#e23b45" /></G>
        </Arm>
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.45} s={[1, 1, 0.8]} p={[0, 1.52, 0]} color="#ff8fc4" />
          <Lolly p={[0, 1.6, 0.06]} r={0.42} color="#ff8fc4" />
          <Box size={[0.6, 0.22, 0.28]} p={[0, 1.38, 0.28]} color="#22222c" round={0.08} />
          <Eyes x={0.14} y={1.4} z={0.41} r={0.065} glow="#6ae6ff" />
          <Joint name="earR" at={[0.2, 1.85, -0.1]}><G p={[0.3, 1.8, -0.15]} rot={[0, 0, -0.5]}><Cyl top={0.035} h={0.5} p={[0, 0.2, 0]} color="#fffaf5" /></G></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Cupcake Mimic: the frosting is a lid. */
export function Cupcake() {
  const pink = "#ff9ccb";
  return (
    <group>
      <Cyl top={0.62} bottom={0.42} h={0.68} p={[0, 0.34, 0]} color="#5ab4e8" />
      {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2; return <Capsule key={i} r={0.03} len={0.5} p={[Math.sin(a) * 0.53, 0.34, Math.cos(a) * 0.53]} rot={[Math.cos(a) * 0.29, 0, -Math.sin(a) * 0.29]} color="#2f86bd" line={false} />; })}
      <Ball r={0.55} s={[1, 0.3, 1]} p={[0, 0.7, 0]} color="#5a1424" />
      <G p={[0, 0.74, 0]}>{[-0.8, -0.4, 0, 0.4, 0.8].map((a) => <Cone key={a} r={0.08} h={0.2} p={[Math.sin(a) * 0.54, 0.04, Math.cos(a) * 0.54]} color="#fffbe8" line={0.5} />)}</G>
      <Joint name="head" at={[0, 0.85, -0.5]}>
        <G p={[0, 0.9, 0]}>{[-0.6, -0.2, 0.2, 0.6].map((a) => <Cone key={a} r={0.08} h={0.2} p={[Math.sin(a) * 0.56, -0.02, Math.cos(a) * 0.56]} rot={[Math.PI, 0, 0]} color="#fffbe8" line={0.5} />)}</G>
        {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return <Ball key={i} r={0.27} s={[1, 0.8, 1]} p={[Math.sin(a) * 0.45, 1.04, Math.cos(a) * 0.45]} color={pink} />; })}
        <Ball r={0.52} s={[1, 0.8, 1]} p={[0, 1.22, 0]} color={pink} />
        <Ball r={0.34} s={[1, 0.8, 1]} p={[0, 1.52, 0]} color={pink} />
        {(["#ffe14d", "#6ae6ff", "#8fe05a", "#ffffff"] as const).map((c, i) => <Capsule key={c} r={0.025} len={0.08} p={[[-0.3, 0.33, 0.12, -0.1][i], [1.46, 1.44, 1.72, 1.58][i], [0.32, 0.3, 0.26, 0.32][i]]} rot={[0, 0, i]} color={c} line={0.3} />)}
        <Eyes x={0.18} y={1.22} z={0.52} r={0.12} />
        <Joint name="tail" at={[0, 1.75, 0]}><Ball r={0.13} p={[0, 1.88, 0]} color="#e23b45" /><Tube points={[[0, 1.98, 0], [0.05, 2.12, 0], [0.18, 2.2, 0]]} r={0.02} color="#4a3022" line={0.4} /></Joint>
      </Joint>
      <Shot at={[0, 0.95, 0.5]}>{(["#ffe14d", "#6ae6ff", "#8fe05a", "#ff5f86", "#ffffff"] as const).map((c, i) => <Capsule key={c} r={0.05} len={0.16} p={[(i - 2) * 0.14, (i % 2) * 0.2, (i % 3) * 0.2]} rot={[1.2, 0, i]} color={c} line={0.6} />)}</Shot>
    </group>
  );
}

/** Gingerbread Brawler. */
export function Gingerbread() {
  const dough = "#b8743a";
  const Icing = ({ p, w = 0.09 }: { p: [number, number, number]; w?: number }) => <Tube points={[[p[0] - w, p[1], p[2]], [p[0] - w / 3, p[1] + 0.05, p[2] + 0.02], [p[0] + w / 3, p[1] - 0.03, p[2] + 0.02], [p[0] + w, p[1] + 0.02, p[2]]]} r={0.025} color="#ffffff" line={false} />;
  return (
    <group>
      <Pair>{(x) => <Joint name={sided("leg", x)} at={[x * 0.17, 0.5, 0]}><Capsule r={0.18} len={0.24} p={[x * 0.24, 0.3, 0]} rot={[0, 0, x * 0.25]} s={[1, 1, 0.75]} color={dough} /><Icing p={[x * 0.29, 0.2, 0.13]} /></Joint>}</Pair>
      <Torso y={0.5}>
        <Ball r={0.4} s={[0.95, 1.05, 0.65]} p={[0, 0.78, 0]} color={dough} />
        {(["#e23b45", "#4fae4a", "#ffc93c"] as const).map((c, i) => <Ball key={c} r={0.06} p={[0, 0.98 - i * 0.18, 0.27]} color={c} line={0.5} />)}
        <Pair>
          {(x) => <Joint name={sided("arm", x)} at={[x * 0.3, 0.98, 0]}><Capsule r={0.15} len={0.32} p={[x * 0.5, 1.02, 0.12]} rot={[0.6, 0, x * -1.2]} color={dough} /><Ball r={0.2} s={[1, 1, 0.8]} p={[x * 0.7, 1.1, 0.24]} color="#c98548" /><Icing p={[x * 0.55, 1.04, 0.3]} w={0.07} /></Joint>}
        </Pair>
        <Head at={[0, 1.15, 0]}>
          <Ball r={0.44} s={[1, 1, 0.72]} p={[0, 1.52, 0]} color={dough} />
          <Eyes x={0.16} y={1.6} z={0.28} r={0.09} />
          <Joint name="jaw" at={[0, 1.4, 0.2]}><Mouth p={[0, 1.37, 0.33]} w={0.17} curve={-0.05} r={0.03} color="#ffffff" /></Joint>
          <Ball r={0.06} s={[1.2, 0.8, 0.4]} p={[0.29, 1.46, 0.27]} color="#ff9ccb" line={false} />
          <Icing p={[0, 1.86, 0.16]} w={0.14} />
        </Head>
      </Torso>
    </group>
  );
}

/** Cotton Cloud. */
export function CottonCloud() {
  const pink = "#ffa3d0";
  return (
    <Torso y={0.5}>
      <Cone r={0.2} h={0.6} p={[0, 0.42, 0]} rot={[Math.PI, 0, 0]} color="#d9a05a" />
      {([[-0.5, 0.85, 0, 0.32], [0.5, 0.85, 0, 0.34], [-0.25, 1.15, -0.05, 0.36], [0.28, 1.2, -0.05, 0.34], [0, 0.82, -0.2, 0.36]] as const).map(([x, y, z, r], i) => <Joint key={i} name={`wave${i}`} at={[x * 0.6, y, z]}><Ball r={r} p={[x, y, z]} color={pink} /></Joint>)}
      <Ball r={0.5} s={[1.1, 0.8, 0.9]} p={[0, 0.95, 0.12]} color={pink} />
      <Eyes x={0.19} y={1.06} z={0.51} r={0.13} />
      <Joint name="jaw" at={[0, 0.88, 0.5]}><Mouth p={[0, 0.84, 0.57]} w={0.13} curve={0.04} /></Joint>
      <Teeth p={[0, 0.84, 0.58]} w={0.12} n={2} h={0.09} />
      <Pair>{(x) => <Ball r={0.08} s={[1.2, 0.8, 0.4]} p={[x * 0.36, 0.9, 0.48]} color="#ff6fb0" line={false} />}</Pair>
      <Shot at={[0, 1.0, 0.6]}>{(["#ffe14d", "#6ae6ff", "#8fe05a", "#ff5f86", "#c08be6"] as const).map((c, i) => <Ball key={c} r={0.1} p={[(i - 2) * 0.17, (i % 2) * 0.24 - 0.1, (i % 3) * 0.18]} color={c} />)}</Shot>
    </Torso>
  );
}

/** The Sugar Queen, who wears a cake. */
export function SugarQueen() {
  const skin = "#ffe0cc";
  const Frill = ({ y, r, color, n = 14 }: { y: number; r: number; color: string; n?: number }) => <>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return <Ball key={i} r={r * 0.19} s={[1, 0.9, 0.7]} p={[Math.sin(a) * r, y, Math.cos(a) * r]} rot={[0, a, 0]} color={color} line={0.5} />; })}</>;
  return (
    <group>
      <Cyl top={0.78} bottom={0.82} h={0.42} p={[0, 0.21, 0]} color="#7a4527" />
      <Frill y={0.42} r={0.76} color="#ffffff" />
      {[-0.9, -0.45, 0, 0.45, 0.9].map((a, i) => <Ball key={a} r={0.06} p={[Math.sin(a) * 0.8, 0.2, Math.cos(a) * 0.8]} color={i % 2 ? "#e23b45" : "#ffc93c"} line={0.5} />)}
      <Torso y={0.45}>
        <Cyl top={0.55} bottom={0.6} h={0.36} p={[0, 0.62, 0]} color="#ff7eb6" />
        <Frill y={0.8} r={0.53} color="#ffffff" n={12} />
        <Cyl top={0.26} bottom={0.4} h={0.42} p={[0, 0.98, 0]} color="#ffb5d8" />
        <Arm side={-1} at={[-0.26, 1.15, 0.03]} r={0.075} len={0.44} color={skin} />
        <Arm side={1} at={[0.26, 1.15, 0.05]} r={0.075} len={0.44} pose={[-1.0, 0, 0.7]} color={skin}><Cane h={1.0} r={0.05} p={[0, -0.4, 0]} /><Lolly p={[0, 0.82, 0]} r={0.28} color="#9a5fe0" /></Arm>
        <Head at={[0, 1.22, 0]}>
          <Ball r={0.4} s={[1.1, 1, 0.9]} p={[0, 1.58, -0.12]} color="#ffffff" />
          <Pair>{(x) => <Ball r={0.18} p={[x * 0.4, 1.5, -0.05]} color="#ffffff" />}</Pair>
          <Ball r={0.33} p={[0, 1.52, 0.06]} color={skin} />
          <Eyes x={0.13} y={1.56} z={0.32} r={0.08} glow="#ff3f8f" />
          <Joint name="jaw" at={[0, 1.42, 0.2]}><Mouth p={[0, 1.37, 0.36]} w={0.08} color="#c2185b" r={0.025} /></Joint>
          <Crown p={[0, 1.96, -0.02]} r={0.27} h={0.28} />
        </Head>
      </Torso>
    </group>
  );
}

export const CANDY_MODELS = { gummybear: GummyBear, lollyknight: LollyKnight, cupcake: Cupcake, gingerbread: Gingerbread, cottoncloud: CottonCloud, sugarqueen: SugarQueen };
