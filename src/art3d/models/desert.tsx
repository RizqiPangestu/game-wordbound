import { Ball, Box, Capsule, Cone, Cyl, Flat, G, INK, Joint, Pair, Ring, Tube, sided } from "../kit";
import { Arm, Band, Eyes, Head, Legs, Mouth, Shot, Teeth, Torso } from "./parts";
import { Pincer } from "./pirates";

/** The desert's enemies. */

/** Dune Scorpion: the tail arches right over its back. */
export function Scorpion() {
  const shell = "#e08a2e";
  return (
    <group>
      <Pair>{(x) => [0, 1, 2].map((i) => <Joint key={i} name={`${sided("leg", x)}${i}`} at={[x * 0.35, 0.35, 0.2 - i * 0.25]}><Tube points={[[x * 0.35, 0.35, 0.2 - i * 0.25], [x * 0.7, 0.4, 0.22 - i * 0.3], [x * 0.85, 0.02, 0.24 - i * 0.34]]} r={0.05} taper={0.4} color="#a85f16" /></Joint>)}</Pair>
      {[0.25, 0, -0.25, -0.48].map((z, i) => <Ball key={z} r={0.4 - i * 0.05} s={[1, 0.72, 0.6]} p={[0, 0.42, z]} color={shell} />)}
      <Joint name="tail" at={[0, 0.5, -0.6]}>
        <Tube points={[[0, 0.45, -0.6], [0, 0.85, -1.0], [0, 1.45, -0.95], [0, 1.8, -0.5]]} r={0.15} taper={0.25} color={shell} />
        <Joint name="sting" at={[0, 1.8, -0.5]}>
          <Ball r={0.17} p={[0, 1.82, -0.42]} color={shell} />
          <Cone r={0.09} h={0.34} p={[0, 1.68, -0.2]} rot={[2.2, 0, 0]} color="#7a2f12" />
        </Joint>
      </Joint>
      <Head at={[0, 0.42, 0.35]}>
        <Ball r={0.33} s={[1.1, 0.8, 0.9]} p={[0, 0.48, 0.5]} color={shell} />
        <Eyes x={0.15} y={0.66} z={0.68} r={0.1} />
        <Mouth p={[0, 0.42, 0.8]} w={0.09} />
      </Head>
      <Pair>
        {(x) => (
          <Joint name={sided("arm", x)} at={[x * 0.35, 0.42, 0.4]}>
            <Capsule r={0.08} len={0.34} p={[x * 0.5, 0.45, 0.62]} rot={[1.1, 0, x * -0.5]} color="#a85f16" />
            <G p={[x * 0.62, 0.52, 0.86]}><Pincer side={x} color={shell} s={0.95} /></G>
          </Joint>
        )}
      </Pair>
    </group>
  );
}

/** Prickles the cactus. */
export function Cactus() {
  const green = "#3f9a4a";
  const spikes = Array.from({ length: 14 }, (_, i) => ({ a: i * 2.4, y: 0.35 + (i % 7) * 0.2 }));
  return (
    <group>
      <Ball r={0.55} s={[1, 0.16, 1]} p={[0, 0.05, 0]} color="#e3bd72" />
      <Torso y={0.1}>
        <Capsule r={0.36} len={1.0} p={[0, 0.92, 0]} color={green} />
        {[-0.5, 0, 0.5].map((a) => <Capsule key={a} r={0.03} len={0.9} p={[Math.sin(a) * 0.36, 0.9, Math.cos(a) * 0.36]} color="#2f7a39" line={false} />)}
        <Joint name="spikes" at={[0, 0.9, 0]}>
          {spikes.map(({ a, y }, i) => <Cone key={i} r={0.03} h={0.16} p={[Math.sin(a) * 0.42, y, Math.cos(a) * 0.42]} rot={[Math.PI / 2, 0, -a]} color="#fff8dc" line={0.3} seg={6} />)}
        </Joint>
        <Pair>
          {(x) => (
            <Joint name={sided("arm", x)} at={[x * 0.32, 0.85, 0]}>
              <Tube points={[[x * 0.3, 0.85, 0], [x * 0.62, 0.85, 0.04], [x * 0.72, 1.05, 0.06], [x * 0.72, 1.35, 0.06]]} r={0.14} color={green} />
              <Ball r={0.14} p={[x * 0.72, 1.36, 0.06]} color={green} />
              <Cone r={0.03} h={0.15} p={[x * 0.9, 1.2, 0.06]} rot={[0, 0, x * -1.5]} color="#fff8dc" line={0.3} />
            </Joint>
          )}
        </Pair>
        <Eyes x={0.15} y={1.25} z={0.31} r={0.1} />
        <Tube points={[[-0.16, 0.98, 0.36], [-0.06, 1.05, 0.39], [0, 0.97, 0.4], [0.06, 1.05, 0.39], [0.16, 0.98, 0.36]]} r={0.022} color={INK} line={false} />
        <Joint name="head" at={[0, 1.75, 0]}>
          {[0, 1, 2, 3, 4].map((i) => <Ball key={i} r={0.12} s={[0.8, 1.2, 0.5]} p={[Math.cos(i * 1.257) * 0.13, 1.86, Math.sin(i * 1.257) * 0.13]} rot={[0, -i * 1.257, 0.6]} color="#ff7eb0" line={0.6} />)}
        </Joint>
      </Torso>
      <Shot at={[0, 0.95, 0.45]}>{[-0.25, 0, 0.25].map((x, i) => <Cone key={x} r={0.05} h={0.4} p={[x, (i % 2) * 0.22, 0]} rot={[Math.PI / 2, 0, 0]} color="#fff8dc" line={0.5} />)}</Shot>
    </group>
  );
}

/** Sand Wyrm: all neck and teeth. */
export function Wyrm() {
  const hide = "#c98f4e";
  return (
    <group>
      <Ball r={0.85} s={[1.1, 0.22, 0.9]} p={[0, 0.08, 0]} color="#e3bd72" />
      <Joint name="torso" at={[0, 0.2, -0.05]}>
        <Tube points={[[0, 0.1, -0.05], [0, 0.6, -0.15], [0, 1.1, -0.12], [0, 1.45, 0.1]]} r={0.3} color={hide} />
        {[0.4, 0.65, 0.9].map((y) => <Ring key={y} r={0.3} tube={0.035} p={[0, y, -0.13]} rot={[Math.PI / 2, 0, 0]} color="#a56f33" line={false} />)}
        <Head at={[0, 1.4, 0.05]}>
          <Ball r={0.45} s={[1.02, 0.92, 1.05]} p={[0, 1.6, 0.2]} color="#dca45e" />
          <Eyes x={0.24} y={1.92} z={0.36} r={0.1} glow="#ffd23f" />
          <Ball r={0.33} s={[1, 0.95, 0.4]} p={[0, 1.55, 0.58]} color="#5a1420" />
          <Teeth p={[0, 1.76, 0.7]} w={0.42} n={4} h={0.18} r={0.06} />
          <Joint name="jaw" at={[0, 1.42, 0.35]}>
            <Ball r={0.32} s={[1.05, 0.4, 0.8]} p={[0, 1.27, 0.52]} color="#dca45e" />
            <Teeth p={[0, 1.4, 0.7]} w={0.4} n={4} h={0.17} r={0.06} up />
          </Joint>
        </Head>
      </Joint>
    </group>
  );
}

/** Old Wraps the mummy. */
export function Mummy() {
  const wrap = "#efe6cf";
  return (
    <group>
      <Legs color={wrap} />
      <Torso>
        <Capsule r={0.36} len={0.3} p={[0, 0.74, 0]} color={wrap} />
        {[0.55, 0.72, 0.9].map((y, i) => <Ring key={y} r={0.36} tube={0.028} p={[0, y, 0]} rot={[Math.PI / 2, (i - 1) * 0.2, 0]} color="#c9b98e" line={false} />)}
        <Arm side={-1} at={[-0.36, 0.98, 0.05]} len={0.48} pose={[-1.2, 0.3, 0]} color={wrap} />
        <Arm side={1} at={[0.36, 0.98, 0.05]} len={0.5} pose={[-1.45, 0, 0.1]} color={wrap}><Joint name="tail"><Box size={[0.1, 0.4, 0.03]} p={[0, -0.25, 0.03]} color="#d8cba6" round={0.012} /></Joint></Arm>
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.42} s={[0.95, 1.05, 0.95]} p={[0, 1.5, 0]} color={wrap} />
          {[1.32, 1.74].map((y, i) => <Ring key={y} r={0.36} tube={0.028} p={[0, y, 0]} rot={[Math.PI / 2, i ? 0.25 : -0.2, 0]} color="#c9b98e" line={false} />)}
          <Box size={[0.62, 0.2, 0.2]} p={[0, 1.55, 0.3]} color="#3d3226" round={0.08} line={0.6} />
          <Eyes x={0.14} y={1.55} z={0.38} r={0.08} glow="#ffd23f" angry={false} />
        </Head>
      </Torso>
      <Shot at={[0.36, 0.98, 0.55]}><Tube points={[[0, 0, 0], [0.08, 0.1, 0.35], [-0.08, -0.06, 0.7], [0, 0.04, 1.05]]} r={0.08} color="#d8cba6" /></Shot>
    </group>
  );
}

/** Jackal Sentinel, with a golden spear. */
export function Jackal() {
  const fur = "#3a3550";
  return (
    <group>
      <Legs color={fur} foot={fur} />
      <Torso>
        <Capsule r={0.34} len={0.3} p={[0, 0.8, 0]} color={fur} />
        <Cyl top={0.36} bottom={0.48} h={0.3} p={[0, 0.5, 0]} color="#fff4dc" />
        <Band y={0.64} r={0.36} color="#ffc93c" />
        <Band y={1.08} r={0.27} tube={0.08} color="#ffc93c" />
        <Arm side={-1} at={[-0.36, 1.0, 0]} color={fur} />
        <Arm side={1} at={[0.36, 1.0, 0.05]} pose={[-1.0, 0, 0.4]} color={fur}>
          <Cyl top={0.04} h={1.7} p={[0, 0.2, 0]} color="#a0693a" />
          <Cone r={0.11} h={0.36} p={[0, 1.2, 0]} seg={6} color="#ffc93c" />
        </Arm>
        <Head at={[0, 1.15, 0]}>
          <Ball r={0.34} p={[0, 1.45, 0]} color={fur} />
          <Cone r={0.2} h={0.62} p={[0, 1.38, 0.5]} rot={[Math.PI / 2, 0, 0]} color={fur} />
          <Ball r={0.07} p={[0, 1.4, 0.8]} color={INK} line={false} />
          <Joint name="jaw" at={[0, 1.3, 0.2]}><Cone r={0.12} h={0.46} p={[0, 1.25, 0.42]} rot={[Math.PI / 2, 0, 0]} s={[1, 1, 0.6]} color="#2a2640" /></Joint>
          <Eyes x={0.16} y={1.54} z={0.28} r={0.08} glow="#ffd23f" />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.18, 1.7, -0.05]}><Cone r={0.12} h={0.55} p={[x * 0.2, 1.95, -0.05]} rot={[0, 0, x * -0.15]} color={fur} /></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** The Sphinx: a stone lion with a pharaoh's head. */
export function Sphinx() {
  const stone = "#dfae5f";
  return (
    <group>
      <Joint name="tail" at={[0, 0.55, -1.05]}><Tube points={[[0, 0.55, -1.0], [0.15, 0.6, -1.35], [0.25, 0.95, -1.4], [0.1, 1.1, -1.25]]} r={0.07} color={stone} /></Joint>
      <Ball r={0.55} s={[1.05, 0.95, 1.7]} p={[0, 0.5, -0.35]} color={stone} />
      <Pair>{(x) => <Ball r={0.36} s={[0.7, 0.9, 1.1]} p={[x * 0.48, 0.36, -0.85]} color={stone} />}</Pair>
      <Pair>{(x) => <Joint name={sided("arm", x)} at={[x * 0.36, 0.45, 0.2]}><Capsule r={0.18} len={0.75} p={[x * 0.38, 0.19, 0.62]} rot={[Math.PI / 2, 0, 0]} color={stone} /><Ball r={0.2} s={[1.1, 0.9, 1]} p={[x * 0.38, 0.19, 1.05]} color="#eec07a" /></Joint>}</Pair>
      <Torso y={0.6}>
        <Ball r={0.42} s={[1, 1.2, 0.9]} p={[0, 0.85, 0.15]} color={stone} />
        <Head at={[0, 1.2, 0.15]}>
          <Ball r={0.52} s={[1.05, 1.0, 0.8]} p={[0, 1.65, 0.06]} color="#2f5fb8" />
          <Pair>{(x) => <Flat outline={[[0, 0], [0.24, 0.05], [0.34, -0.75], [0.02, -0.8]]} depth={0.16} s={[x, 1, 1]} p={[x * 0.28, 1.6, 0.18]} color="#2f5fb8" />}</Pair>
          <Pair>{(x) => [1.35, 1.12, 0.94].map((y) => <Box key={y} size={[0.3, 0.06, 0.2]} p={[x * 0.45, y, 0.2]} rot={[0, 0, x * -0.05]} color="#ffc93c" line={false} round={0.02} />)}</Pair>
          <Ball r={0.4} s={[0.95, 1.08, 0.8]} p={[0, 1.55, 0.25]} color="#eebb78" />
          <Ring r={0.42} tube={0.05} p={[0, 1.82, 0.14]} rot={[Math.PI / 2 - 0.15, 0, 0]} s={[1.05, 0.95, 1]} color="#ffc93c" line={0.5} />
          <Cone r={0.08} h={0.3} p={[0, 2.02, 0.5]} color="#ffc93c" line={0.6} />
          <Eyes x={0.16} y={1.62} z={0.52} r={0.09} glow="#5ad7ff" />
          <Joint name="jaw" at={[0, 1.4, 0.3]}><Mouth p={[0, 1.36, 0.58]} w={0.12} curve={-0.03} /><Box size={[0.12, 0.34, 0.12]} p={[0, 1.06, 0.5]} color="#2f5fb8" round={0.03} /></Joint>
        </Head>
      </Torso>
      <Shot at={[0, 1.62, 0.7]}><Pair>{(x) => <Capsule r={0.06} len={0.9} p={[x * 0.16, -0.2, 0.5]} rot={[Math.PI / 2 + 0.3, 0, 0]} color="#8be8ff" glow line={0.5} />}</Pair></Shot>
    </group>
  );
}

export const DESERT_MODELS = { scorpion: Scorpion, cactus: Cactus, wyrm: Wyrm, mummy: Mummy, jackal: Jackal, sphinx: Sphinx };
