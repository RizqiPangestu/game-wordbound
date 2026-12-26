import { Ball, Box, Capsule, Cone, Cyl, Eye, Flat, G, INK, Joint, Pair, Ring, Tube, sided } from "../kit";
import { Arm, Eyes, Head, Horns, Legs, Mouth, Shot, Teeth, Torso, Wings } from "./parts";

/** The Greek ruins' enemies. */

const NOTE: [number, number][] = [[0, 0], [0.05, 0], [0.05, 0.3], [0.2, 0.2], [0.2, 0.28], [0.05, 0.42], [0, 0.42]];

/** Satyr Piper. */
export function Satyr() {
  const skin = "#f0bd92";
  const fur = "#8a5a36";
  return (
    <group>
      <Legs color={fur} foot="#4a3022" />
      <Torso>
        <Ball r={0.4} s={[1, 0.7, 0.95]} p={[0, 0.5, 0]} color={fur} />
        <Ball r={0.34} s={[1, 1.05, 0.85]} p={[0, 0.82, 0]} color={skin} />
        <Arm side={-1} at={[-0.32, 1.0, 0.05]} len={0.38} r={0.08} pose={[-1.5, 0.6, 0]} color={skin} />
        <Arm side={1} at={[0.32, 1.0, 0.05]} len={0.4} r={0.08} pose={[-1.6, -0.3, 0]} color={skin}>
          {[-0.18, -0.09, 0, 0.09, 0.18].map((x, i) => <Cyl key={x} top={0.045} h={0.42 - i * 0.05} p={[x, 0.12 + i * 0.025, 0.06]} color="#e0b03a" line={0.6} />)}
        </Arm>
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.38} p={[0, 1.48, 0]} color={skin} />
          <Ball r={0.36} s={[1.08, 0.6, 1.02]} p={[0, 1.72, -0.06]} color="#5a3825" />
          <Horns p={[0.2, 1.78, 0]} len={0.32} out={0.26} />
          <Eyes y={1.54} z={0.31} r={0.09} angry={false} />
          <Joint name="jaw" at={[0, 1.35, 0.25]}><Ball r={0.07} p={[0, 1.33, 0.36]} color={INK} line={false} /></Joint>
          <Cone r={0.1} h={0.22} p={[0, 1.12, 0.24]} rot={[Math.PI - 0.2, 0, 0]} color="#5a3825" />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.34, 1.48, 0]}><Cone r={0.08} h={0.3} p={[x * 0.48, 1.5, 0]} rot={[0, 0, x * -1.4]} color={skin} /></Joint>}</Pair>
        </Head>
      </Torso>
      <Shot at={[0.1, 1.15, 0.7]}>
        {[[-0.25, 0, 0], [0.1, 0.25, 0.3], [0.05, -0.15, 0.55]].map(([x, y, z], i) => <G key={i} p={[x, y, z]}><Flat outline={NOTE} depth={0.05} color="#ffe14d" glow line={0.6} /><Ball r={0.08} p={[-0.03, 0, 0]} color="#ffe14d" glow line={0.6} /></G>)}
      </Shot>
    </group>
  );
}

/** Harpy. */
export function Harpy() {
  const plum = "#7d5aa8";
  return (
    <group>
      <Pair>
        {(x) => (
          <Joint name={sided("leg", x)} at={[x * 0.15, 0.45, 0]}>
            <Capsule r={0.05} len={0.24} p={[x * 0.15, 0.26, 0]} color="#ffb52e" />
            {[-0.35, 0, 0.35].map((a) => <Cone key={a} r={0.045} h={0.22} p={[x * 0.15 + a * 0.25, 0.08, 0.12]} rot={[Math.PI / 2 + 0.3, 0, -a]} color="#ffb52e" line={0.6} />)}
          </Joint>
        )}
      </Pair>
      <Torso y={0.45}>
        <Wings at={[0.3, 0.95, -0.08]} s={1.0} color="#5f3f88" feathers up={0.05} />
        <Ball r={0.38} s={[0.95, 1.1, 0.9]} p={[0, 0.78, 0]} color={plum} />
        {[0.62, 0.8].map((y) => <Tube key={y} points={[[-0.18, y + 0.05, 0.31], [-0.09, y - 0.04, 0.35], [0, y + 0.05, 0.37], [0.09, y - 0.04, 0.35], [0.18, y + 0.05, 0.31]]} r={0.02} color="#43205f" line={false} />)}
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.44} s={[1.05, 1, 0.95]} p={[0, 1.45, -0.08]} color="#3a2358" />
          <Ball r={0.33} p={[0, 1.42, 0.12]} color="#f0bd92" line={0.7} />
          <Eyes x={0.14} y={1.48} z={0.4} r={0.085} />
          <Cone r={0.07} h={0.2} p={[0, 1.36, 0.5]} rot={[Math.PI / 2 + 0.2, 0, 0]} color="#ffb52e" />
        </Head>
      </Torso>
    </group>
  );
}

/** Cyclops, with a boulder of a club. */
export function Cyclops() {
  const skin = "#7fa8cc";
  return (
    <group>
      <Legs x={0.22} r={0.14} color={skin} foot={skin} />
      <Torso>
        <Ball r={0.56} s={[1.05, 1, 0.92]} p={[0, 0.8, 0]} color={skin} />
        <Tube points={[[-0.45, 1.12, 0.22], [0, 0.85, 0.52], [0.42, 0.5, 0.36]]} r={0.09} color="#fff4e0" />
        <Arm side={-1} at={[-0.52, 1.05, 0]} r={0.15} len={0.48} color={skin} />
        <Arm side={1} at={[0.52, 1.05, 0.05]} r={0.15} len={0.44} pose={[-0.9, 0, 0.5]} color={skin}>
          <Cyl top={0.12} bottom={0.05} h={0.9} p={[0, 0.35, 0]} color="#8a5a33" />
          <Ball r={0.25} s={[1, 1.15, 1]} p={[0, 0.85, 0]} color="#7a4a28" />
          {[0, 1, 2, 3].map((i) => <Cone key={i} r={0.06} h={0.16} p={[Math.cos(i * 1.57) * 0.25, 0.88, Math.sin(i * 1.57) * 0.25]} rot={[Math.sin(i * 1.57) * 1.57, 0, -Math.cos(i * 1.57) * 1.57]} color="#efe3c4" line={0.5} />)}
        </Arm>
        <Head at={[0, 1.2, 0]}>
          <Ball r={0.46} s={[1, 0.98, 0.95]} p={[0, 1.55, 0]} color={skin} />
          <Eye p={[0, 1.62, 0.36]} r={0.2} />
          <Box size={[0.5, 0.09, 0.14]} p={[0, 1.88, 0.36]} rot={[0.3, 0, 0.1]} color="#3d2a1c" line={false} />
          <Joint name="jaw" at={[0, 1.36, 0.1]}><Ball r={0.3} s={[1.05, 0.4, 0.95]} p={[0, 1.27, 0.2]} color="#7098bc" line={0.8} /><Teeth p={[0, 1.38, 0.42]} w={0.28} n={2} h={0.14} up /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Minotaur. */
export function Minotaur() {
  const hide = "#7a4527";
  return (
    <group>
      <Legs x={0.22} r={0.14} color="#5f331c" foot="#2b1d14" />
      <Torso>
        <Ball r={0.54} s={[1.1, 1, 0.9]} p={[0, 0.82, 0]} color={hide} />
        <Cyl top={0.46} bottom={0.5} h={0.2} p={[0, 0.45, 0]} color="#c43340" />
        <Arm side={-1} at={[-0.52, 1.08, 0]} r={0.15} len={0.46} color={hide} />
        <Arm side={1} at={[0.52, 1.08, 0.05]} r={0.15} len={0.44} pose={[-0.9, 0, 0.5]} color={hide}>
          <Cyl top={0.05} h={1.5} p={[0, 0.2, 0]} color="#a0693a" />
          <Pair>{(x) => <Flat outline={[[0, -0.1], [0.28, -0.24], [0.34, 0], [0.28, 0.24], [0, 0.1]]} s={[x, 1, 1]} depth={0.06} p={[0, 0.82, 0]} color="#cfd6e0" />}</Pair>
        </Arm>
        <Head at={[0, 1.2, 0.1]}>
          <Ball r={0.42} s={[1.05, 0.95, 0.95]} p={[0, 1.5, 0.12]} color={hide} />
          <Ball r={0.27} s={[1.15, 0.8, 0.9]} p={[0, 1.36, 0.45]} color="#d9a27a" />
          <Pair>{(x) => <Ball r={0.045} p={[x * 0.1, 1.42, 0.68]} color={INK} line={false} />}</Pair>
          <Ring r={0.08} tube={0.02} p={[0, 1.28, 0.7]} color="#ffc93c" line={0.5} />
          <Horns p={[0.34, 1.68, 0.08]} len={0.32} r={0.11} out={0.36} fwd={0.15} />
          <Eyes x={0.17} y={1.62} z={0.44} r={0.085} glow="#ff5a5a" />
        </Head>
      </Torso>
    </group>
  );
}

/** Medusa: every hair is a snake. */
export function Medusa() {
  const skin = "#9ccf8a";
  const snake = "#4fae4a";
  return (
    <group>
      <Joint name="tail" at={[0, 0.3, 0]}>
        <Tube points={[[0, 0.55, 0], [0.05, 0.3, 0.05], [0.35, 0.18, -0.1], [0.3, 0.16, -0.55], [-0.2, 0.14, -0.6], [-0.4, 0.1, -0.3]]} r={0.22} taper={0.7} color="#5d9a4a" />
      </Joint>
      <Torso y={0.4}>
        <Capsule r={0.27} len={0.3} p={[0, 0.72, 0]} color="#5d9a4a" />
        <Ball r={0.3} s={[1, 0.75, 0.85]} p={[0, 0.95, 0.02]} color="#d9a441" />
        <Pair>{(x) => <Arm side={x} at={[x * 0.28, 1.05, 0.02]} r={0.07} len={0.42} pose={[-0.7, 0, x * 0.6]} color={skin} />}</Pair>
        <Head at={[0, 1.12, 0]}>
          <Ball r={0.36} p={[0, 1.42, 0]} color={skin} />
          {[-1.25, -0.75, -0.25, 0.25, 0.75, 1.25].map((a, i) => {
            const [x, y] = [Math.sin(a), Math.cos(a)];
            return (
              <Joint key={a} name={`wave${i}`} at={[x * 0.3, 1.42 + y * 0.3, -0.05]}>
                <Tube points={[[x * 0.28, 1.42 + y * 0.28, -0.05], [x * 0.5, 1.5 + y * 0.45, -0.1], [x * 0.62, 1.55 + y * 0.58, 0.08], [x * 0.72, 1.5 + y * 0.62, 0.3]]} r={0.07} color={snake} />
                <Ball r={0.1} s={[1, 0.8, 1.3]} p={[x * 0.72, 1.5 + y * 0.62, 0.36]} color={snake} />
                <Ball r={0.025} p={[x * 0.72 + 0.05, 1.55 + y * 0.62, 0.44]} color="#ffe14d" line={0.3} />
              </Joint>
            );
          })}
          <Eyes x={0.14} y={1.47} z={0.29} r={0.1} glow="#ffe14d" />
          <Mouth p={[0, 1.27, 0.33]} w={0.1} />
        </Head>
      </Torso>
      <Shot at={[0, 1.45, 0.5]}><Ring r={0.22} tube={0.05} color="#ffe14d" glow line={0.5} /><Ring r={0.34} tube={0.05} p={[0, 0, 0.35]} color="#fff3a8" glow line={0.5} /></Shot>
    </group>
  );
}

/** The Hydra: three heads, no agreement. */
export function Hydra() {
  const hide = "#3f9a7a";
  const necks: { name: string; x: number; top: [number, number, number] }[] = [
    { name: "neckL", x: 0.28, top: [0.62, 1.5, 0.45] },
    { name: "neckM", x: 0, top: [0, 1.95, 0.3] },
    { name: "neckR", x: -0.28, top: [-0.62, 1.6, 0.4] },
  ];
  return (
    <group>
      <Joint name="tail" at={[0, 0.4, -0.6]}><Tube points={[[0, 0.4, -0.55], [0.1, 0.3, -1.0], [0.3, 0.6, -1.2], [0.25, 0.85, -1.15]]} r={0.16} taper={0.7} color={hide} /></Joint>
      <Paws4 color={hide} />
      <Ball r={0.62} s={[1.05, 0.8, 1.15]} p={[0, 0.6, -0.1]} color={hide} />
      <Ball r={0.4} s={[1.1, 0.8, 0.5]} p={[0, 0.5, 0.45]} color="#cfe8a0" line={0.6} />
      {necks.map(({ name, x, top }, i) => (
        <Joint key={name} name={name} at={[x, 0.85, 0.1]}>
          <Tube points={[[x, 0.8, 0.05], [x * 1.6, 1.15, 0.0], [top[0], top[1] - 0.25, 0.08], [top[0], top[1], top[2] - 0.15]]} r={0.14} color={hide} />
          <Ball r={0.23} s={[1, 0.75, 1.3]} p={top} color="#4fb08e" />
          <Joint name={`jaw${i}`} at={[top[0], top[1] - 0.06, top[2] - 0.12]}><Ball r={0.18} s={[1, 0.4, 1.4]} p={[top[0], top[1] - 0.14, top[2] + 0.06]} color="#a5dcae" /></Joint>
          <Pair>{(s) => <Cone r={0.03} h={0.13} p={[top[0] + s * 0.09, top[1] - 0.13, top[2] + 0.24]} rot={[Math.PI, 0, 0]} color="#fffbe8" line={0.35} />}</Pair>
          <Cone r={0.06} h={0.24} p={[top[0], top[1] + 0.25, top[2] - 0.05]} rot={[-0.3, 0, 0]} color="#ffb52e" />
          <Pair>{(s) => <Eye p={[top[0] + s * 0.12, top[1] + 0.1, top[2] + 0.15]} r={0.065} angry={s} glow="#ffc93c" />}</Pair>
        </Joint>
      ))}
    </group>
  );
}

const Paws4 = ({ color }: { color: string }) => (
  <Pair>{(x) => [0.4, -0.45].map((z) => <Ball key={z} r={0.2} s={[1, 0.8, 1.3]} p={[x * 0.5, 0.14, z]} color={color} />)}</Pair>
);

export const GREEK_MODELS = { satyr: Satyr, harpy: Harpy, cyclops: Cyclops, minotaur: Minotaur, medusa: Medusa, hydra: Hydra };
