import { Ball, Capsule, Cone, Cyl, Eye, Flat, G, Joint, Lathe, Pair, Ring, Tube, sided, type V3 } from "../kit";
import { Arm, Eyes, Head, Legs, Mouth, Shot, Teeth, Torso, Bolt } from "./parts";

/** The abyss's enemies. */

const TAIL_FIN: [number, number][] = [[0, 0], [0.4, 0.42], [0.32, 0], [0.4, -0.42]];

/** Anglerfish: follow the light. */
export function Angler() {
  const skin = "#46619f";
  return (
    <Torso y={0.5}>
      <Joint name="tail" at={[0, 0.75, -0.65]}><Flat outline={TAIL_FIN} depth={0.08} p={[0, 0.75, -0.62]} rot={[0, Math.PI / 2, 0]} color="#2f4577" /></Joint>
      <Ball r={0.62} s={[0.95, 0.92, 1.15]} p={[0, 0.75, -0.05]} color={skin} />
      <Pair>{(x) => <Joint name={sided("wing", x)} at={[x * 0.52, 0.6, 0]}><Cone r={0.18} h={0.4} s={[0.4, 1, 1]} p={[x * 0.62, 0.55, -0.12]} rot={[-1.2, 0, x * -0.4]} color="#2f4577" /></Joint>}</Pair>
      {[0.05, -0.2, -0.42].map((z) => <Cone key={z} r={0.1} h={0.28} p={[0, 1.34 - Math.abs(z) * 0.3, z]} rot={[-0.4, 0, 0]} color="#2f4577" />)}
      <Ball r={0.42} s={[1.05, 0.55, 0.7]} p={[0, 0.62, 0.42]} color="#141a30" line={0.7} />
      <Teeth p={[0, 0.84, 0.64]} w={0.66} n={6} h={0.22} r={0.06} bow={0.2} />
      <Joint name="jaw" at={[0, 0.5, 0.05]}>
        <Ball r={0.48} s={[1.05, 0.4, 1.05]} p={[0, 0.38, 0.32]} color="#3a5288" />
        <Teeth p={[0, 0.58, 0.72]} w={0.68} n={6} h={0.24} r={0.06} bow={0.2} up />
      </Joint>
      <Eyes x={0.27} y={1.1} z={0.42} r={0.14} />
      <Joint name="lure" at={[0, 1.3, 0.1]}><Tube points={[[0, 1.28, 0.1], [0, 1.75, 0.15], [0, 1.85, 0.55], [0, 1.6, 0.8]]} r={0.045} color="#6f86c0" /><Ball r={0.16} p={[0, 1.5, 0.85]} color="#d8ff5a" glow /></Joint>
    </Torso>
  );
}

/** Glow Jelly. */
export function Jellyfish() {
  return (
    <Torso y={1.0}>
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        const [x, z] = [Math.sin(a) * 0.38, Math.cos(a) * 0.38];
        return <Joint key={i} name={`wave${i % 6}`} at={[x, 1.0, z]}><Tube points={[[x, 1.0, z], [x * 1.2, 0.75, z * 1.1], [x * 0.95, 0.5, z * 0.95], [x * 1.25, 0.2, z * 1.15]]} r={0.06} taper={0.5} color="#a94fd6" /></Joint>;
      })}
      <Joint name="wave2" at={[0, 1, 0]}><Tube points={[[0, 1.0, 0], [0.06, 0.7, 0.05], [-0.05, 0.4, 0]]} r={0.13} taper={0.5} color="#f0b0ff" /></Joint>
      <Lathe outline={[[0, 0.98], [0.5, 0.95], [0.6, 1.02], [0.58, 1.3], [0.42, 1.58], [0.2, 1.72], [0, 1.75]]} smooth color="#cc70f0" />
      {([[0.3, 1.52, 0.34], [-0.3, 1.55, 0.32], [0.05, 1.7, 0.2]] as V3[]).map((p, i) => <Ball key={i} r={0.05} p={p} color="#ffe98a" glow line={0.4} />)}
      <Eyes x={0.2} y={1.3} z={0.52} r={0.12} />
      <Mouth p={[0, 1.12, 0.6]} w={0.12} />
      <Shot at={[0, 0.95, 0.5]}><Bolt p={[-0.2, 0, 0]} rot={[Math.PI / 2, 0, 0.2]} s={0.9} /><Bolt p={[0.2, 0.1, 0]} rot={[Math.PI / 2, 0, -0.2]} s={0.9} /></Shot>
    </Torso>
  );
}

/** Lantern Eel, coiled and charged. */
export function LanternEel() {
  const skin = "#2f8a86";
  const Light = ({ p }: { p: V3 }) => <Ball r={0.06} p={p} color="#f0ff6a" glow line={0.5} />;
  return (
    <group>
      <Ring r={0.55} tube={0.17} p={[0, 0.17, -0.1]} rot={[Math.PI / 2, 0, 0]} color="#27736f" />
      <Ring r={0.38} tube={0.16} p={[0.02, 0.44, -0.12]} rot={[Math.PI / 2, 0, 0.3]} color={skin} />
      {[0, 0.7, -0.7, 1.4, -1.4].map((a) => <Light key={a} p={[Math.sin(a) * 0.7, 0.2, -0.1 + Math.cos(a) * 0.7]} />)}
      <Joint name="torso" at={[0.2, 0.55, -0.25]}>
        <Tube points={[[0.25, 0.5, -0.1], [0.2, 0.85, -0.4], [0.05, 1.25, -0.35], [0, 1.45, 0.05]]} r={0.17} color={skin} />
        <Light p={[0.32, 0.88, -0.3]} /><Light p={[0.2, 1.18, -0.25]} />
        {[[0.85, -0.6], [1.15, -0.58], [1.42, -0.35]].map(([y, z]) => <Cone key={y} r={0.08} h={0.26} p={[0.1, y, z]} rot={[-1.0, 0, 0]} color="#1d5a57" line={0.7} />)}
        <Head at={[0, 1.42, 0]}>
          <Ball r={0.28} s={[1, 0.8, 1.25]} p={[0, 1.52, 0.2]} color={skin} />
          <Cone r={0.2} h={0.5} p={[0, 1.5, 0.62]} rot={[Math.PI / 2, 0, 0]} s={[1, 1, 0.65]} color={skin} />
          <Teeth p={[0, 1.38, 0.62]} w={0.16} n={2} h={0.13} />
          <Joint name="jaw" at={[0, 1.42, 0.2]}><Cone r={0.17} h={0.5} p={[0, 1.34, 0.5]} rot={[Math.PI / 2, 0, 0]} s={[1, 1, 0.5]} color="#8fd4c4" /></Joint>
          <Eyes x={0.16} y={1.62} z={0.38} r={0.085} glow="#f0ff6a" />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.18, 1.68, 0]}><Cone r={0.09} h={0.32} p={[x * 0.2, 1.8, -0.05]} rot={[-0.5, 0, x * -0.3]} color="#1d5a57" /></Joint>}</Pair>
        </Head>
      </Joint>
      <Shot at={[0, 1.2, 0.6]}><Bolt p={[-0.12, 0, 0]} rot={[Math.PI / 2, 0, 0.1]} s={1.1} color="#f0ff6a" /><Bolt p={[0.14, 0.12, 0]} rot={[Math.PI / 2, 0, -0.15]} s={0.9} color="#f0ff6a" /></Shot>
    </group>
  );
}

const AROUND: V3[] = Array.from({ length: 24 }, (_, i) => {
  const y = 1 - ((i + 0.5) / 24) * 2;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r];
});

/** Points a cone (which points up) away from the middle of a ball. */
const outward = ([x, y, z]: V3): V3 => {
  // Rotation about x then z, in three.js' XYZ order, that takes +y to (x, y, z).
  const rz = -Math.asin(Math.max(-1, Math.min(1, x)));
  return [Math.atan2(z, y), 0, rz];
};

/** Spiky Puffer. */
export function Puffer() {
  const skin = "#f2c43f";
  return (
    <Torso y={0.15}>
      <Joint name="tail" at={[0, 0.72, -0.55]}><Flat outline={TAIL_FIN} depth={0.08} p={[0, 0.72, -0.52]} rot={[0, Math.PI / 2, 0]} color="#e08f2e" /></Joint>
      <Joint name="spikes" at={[0, 0.72, 0]}>{AROUND.filter(([, , z]) => z < 0.75).map((d, i) => <Cone key={i} r={0.06} h={0.26} p={[d[0] * 0.62, 0.72 + d[1] * 0.6, d[2] * 0.6]} rot={outward(d)} color="#fff0b8" line={0.6} seg={8} />)}</Joint>
      <Ball r={0.58} s={[1, 0.97, 1]} p={[0, 0.72, 0]} color={skin} />
      <Ball r={0.5} s={[0.95, 0.6, 0.95]} p={[0, 0.45, 0.08]} color="#fff4d0" line={false} />
      <Pair>{(x) => <Joint name={sided("wing", x)} at={[x * 0.55, 0.7, 0.05]}><Cone r={0.17} h={0.36} s={[0.35, 1, 1]} p={[x * 0.68, 0.68, -0.05]} rot={[-1.2, 0, x * -0.4]} color="#e08f2e" /></Joint>}</Pair>
      <Eyes x={0.24} y={0.92} z={0.45} r={0.15} />
      <Joint name="jaw" at={[0, 0.65, 0.5]}><Ring r={0.09} tube={0.05} p={[0, 0.65, 0.6]} color="#f0677f" /></Joint>
      <Shot at={[0, 0.7, 0.5]}>{[-0.3, -0.1, 0.1, 0.3].map((x, i) => <Cone key={x} r={0.07} h={0.36} p={[x, (i % 2) * 0.24 - 0.1, (i % 2) * 0.15]} rot={[Math.PI / 2, 0, 0]} color="#fff0b8" line={0.7} />)}</Shot>
    </Torso>
  );
}

/** Urchin Knight, with a coral spear. */
export function Urchin() {
  const skin = "#6a3aa8";
  return (
    <group>
      <Legs x={0.16} y={0.36} r={0.1} color="#43235f" foot="#2f1845" />
      <Torso>
        <Joint name="spikes" at={[0, 0.98, 0]}>{AROUND.filter(([, y, z]) => z < 0.55 && y > -0.8).map((d, i) => <Cone key={i} r={0.055} h={0.44} p={[d[0] * 0.62, 0.98 + d[1] * 0.62, d[2] * 0.6]} rot={outward(d)} color="#43235f" line={0.6} seg={8} />)}</Joint>
        <Ball r={0.48} p={[0, 0.98, 0]} color={skin} />
        <Ball r={0.5} s={[1, 0.45, 1]} p={[0, 1.24, 0.02]} color="#c3c9d4" />
        <Eyes x={0.17} y={1.05} z={0.42} r={0.11} />
        <Mouth p={[0, 0.8, 0.46]} w={0.12} />
        <Joint name="shield" at={[-0.55, 0.8, 0.25]}><G p={[-0.6, 0.78, 0.35]} rot={[0, -0.3, 0]}><Ball r={0.3} s={[1, 1.1, 0.35]} color="#ff9ab0" />{[-0.12, 0, 0.12].map((x) => <Capsule key={x} r={0.02} len={0.34} p={[x, 0, 0.11]} rot={[0, 0, -x]} color="#d9607f" line={false} />)}</G></Joint>
        <Arm side={1} at={[0.42, 1.0, 0.1]} r={0.07} len={0.36} pose={[-1.0, 0, 0.7]} color={skin}>
          <Cyl top={0.045} h={1.45} p={[0, 0.15, 0]} color="#e8d8b8" />
          <Cone r={0.1} h={0.42} p={[0, 1.05, 0]} color="#ff6f5a" /><Pair>{(x) => <Cone r={0.06} h={0.3} p={[x * 0.12, 0.95, 0]} rot={[0, 0, x * -0.45]} color="#ff6f5a" line={0.8} />}</Pair>
        </Arm>
      </Torso>
    </group>
  );
}

/** The Leviathan, rising out of the sea bed. */
export function Leviathan() {
  const skin = "#1f7a80";
  return (
    <group>
      <Ball r={0.95} s={[1.1, 0.16, 0.9]} p={[0, 0.06, -0.1]} color="#8a7a5e" />
      <Joint name="tail" at={[0.75, 0.1, -0.45]}><Ball r={0.32} s={[1, 1, 0.8]} p={[0.8, 0.18, -0.45]} color={skin} /><Cone r={0.12} h={0.34} p={[0.8, 0.56, -0.45]} color="#14545a" /></Joint>
      <Joint name="torso" at={[0, 0.2, -0.2]}>
        <Tube points={[[0, 0.05, -0.2], [0, 0.55, -0.35], [0, 1.1, -0.3], [0, 1.55, 0.05]]} r={0.36} color={skin} />
        <Tube points={[[0, 0.1, 0.02], [0, 0.55, -0.12], [0, 1.05, -0.08], [0, 1.4, 0.18]]} r={0.24} color="#8fd4b8" line={0.5} />
        {[[0.5, -0.72], [0.9, -0.72], [1.3, -0.55], [1.7, -0.2]].map(([y, z]) => <Cone key={y} r={0.14} h={0.42} p={[0, y + 0.05, z]} rot={[-1.0, 0, 0]} color="#14545a" />)}
        <Pair>{(x) => [[0.5, -0.3], [0.95, -0.35]].map(([y, z]) => <Ball key={y} r={0.07} s={[0.5, 1, 1]} p={[x * 0.36, y, z]} color="#f0e6c0" line={0.6} />)}</Pair>
        <Head at={[0, 1.5, 0]}>
          <Ball r={0.44} s={[1.05, 0.78, 1.3]} p={[0, 1.75, 0.35]} color={skin} />
          <Ball r={0.36} s={[1.02, 0.4, 1.2]} p={[0, 1.52, 0.48]} color="#4a1024" line={0.6} />
          <Teeth p={[0, 1.53, 0.86]} w={0.56} n={6} h={0.2} r={0.055} bow={0.2} />
          <Joint name="jaw" at={[0, 1.45, 0.1]}><Ball r={0.4} s={[1.02, 0.36, 1.25]} p={[0, 1.32, 0.42]} color="#8fd4b8" /><Teeth p={[0, 1.45, 0.82]} w={0.52} n={5} h={0.18} r={0.05} bow={0.2} up /></Joint>
          <Pair>{(x) => <Eye p={[x * 0.25, 2.0, 0.55]} r={0.12} angry={x} glow="#8bf5ff" />}</Pair>
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.35, 1.8, 0]}><Flat outline={[[0, 0.2], [0.42, 0.45], [0.3, 0.12], [0.45, -0.05], [0.25, -0.12], [0, -0.2]]} s={[x, 1, 1]} depth={0.05} p={[x * 0.38, 1.8, 0.02]} rot={[0, x * 0.6, 0]} color="#14545a" /></Joint>}</Pair>
        </Head>
      </Joint>
    </group>
  );
}

export const ABYSS_MODELS = { angler: Angler, jellyfish: Jellyfish, lanterneel: LanternEel, puffer: Puffer, urchin: Urchin, leviathan: Leviathan };
