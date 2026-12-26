import { Ball, Box, Capsule, Cone, Cyl, Flat, G, INK, Joint, Pair, Tube, sided } from "../kit";
import { Arm, Band, Crown, Eyes, Head, Legs, Mouth, Paws, Shot, Teeth, Torso } from "./parts";

/** The frozen peaks' enemies. */

const Icicle = ({ p, rot, h = 0.4, r = 0.1 }: { p: [number, number, number]; rot?: [number, number, number]; h?: number; r?: number }) => <Cone r={r} h={h} p={p} rot={rot} seg={6} color="#a8e6ff" line={0.7} />;

/** Snow Hare: watch the back legs. */
export function SnowHare() {
  const fur = "#eef4fb";
  return (
    <group>
      <Paws x={0.2} y={0.25} front={0.4} back={0.35} r={0.09} color={fur} />
      <Pair>{(x) => <Joint name="kick" at={[x * 0.32, 0.4, -0.35]}><Ball r={0.27} s={[0.7, 1, 1.1]} p={[x * 0.34, 0.4, -0.35]} color={fur} /><Ball r={0.14} s={[0.9, 0.6, 2]} p={[x * 0.36, 0.1, -0.2]} color={fur} /></Joint>}</Pair>
      <Torso y={0.35} z={-0.3}>
        <Ball r={0.48} s={[0.95, 0.9, 1.3]} p={[0, 0.52, -0.1]} color={fur} />
        <Ball r={0.17} p={[0, 0.62, -0.75]} color="#ffffff" />
        <Icicle p={[0.1, 1.0, -0.2]} h={0.22} r={0.06} /><Icicle p={[-0.1, 1.0, -0.4]} h={0.2} r={0.06} />
        <Head at={[0, 0.75, 0.35]}>
          <Ball r={0.38} s={[1, 0.95, 1.05]} p={[0, 0.98, 0.5]} color={fur} />
          <Ball r={0.17} s={[1.3, 0.8, 0.9]} p={[0, 0.86, 0.83]} color="#ffffff" line={0.6} />
          <Ball r={0.06} p={[0, 0.94, 0.98]} color="#ff8fb0" line={0.5} />
          <Teeth p={[0, 0.74, 0.92]} w={0.1} n={2} h={0.17} r={0.045} bow={0} />
          <Eyes x={0.2} y={1.08} z={0.8} r={0.1} />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.14, 1.28, 0.42]}><G p={[x * 0.18, 1.62, 0.36]} rot={[-0.15, 0, x * -0.15]}><Capsule r={0.1} len={0.5} s={[1, 1, 0.7]} color={fur} /><Capsule r={0.05} len={0.4} p={[0, 0, 0.06]} color="#ffb5c8" line={false} /></G></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** Ice Wolf, icicles down its back. */
export function IceWolf() {
  const fur = "#7f96ba";
  return (
    <group>
      <Joint name="tail" at={[0, 0.8, -0.65]}><Tube points={[[0, 0.8, -0.62], [0, 0.95, -0.95], [0.08, 1.25, -1.05]]} r={0.16} taper={0.5} color={fur} /></Joint>
      <Paws x={0.25} y={0.5} front={0.42} back={-0.45} r={0.12} color="#6a80a4" foot="#5a6f92" />
      <Torso y={0.5} z={-0.4}>
        <Ball r={0.42} s={[0.95, 0.9, 1.7]} p={[0, 0.75, -0.05]} color={fur} />
        <Icicle p={[0, 1.22, 0.2]} rot={[-0.2, 0, 0]} /><Icicle p={[0, 1.2, -0.1]} rot={[-0.4, 0, 0]} h={0.46} /><Icicle p={[0, 1.12, -0.42]} rot={[-0.6, 0, 0]} h={0.36} />
        <Head at={[0, 0.95, 0.5]}>
          <Ball r={0.36} s={[1, 0.95, 1.05]} p={[0, 1.12, 0.68]} color={fur} />
          <Cone r={0.2} h={0.5} p={[0, 1.06, 1.08]} rot={[Math.PI / 2, 0, 0]} s={[1, 1, 0.8]} color={fur} />
          <Ball r={0.07} p={[0, 1.09, 1.32]} color={INK} line={false} />
          <Teeth p={[0, 0.94, 1.12]} w={0.18} n={2} h={0.13} bow={0} />
          <Joint name="jaw" at={[0, 0.98, 0.8]}><Ball r={0.17} s={[0.8, 0.35, 1.6]} p={[0, 0.9, 1.0]} color="#6a80a4" line={0.8} /></Joint>
          <Eyes x={0.17} y={1.24} z={0.94} r={0.08} glow="#6ae6ff" />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.2, 1.36, 0.6]}><Cone r={0.12} h={0.38} p={[x * 0.22, 1.52, 0.6]} rot={[-0.1, 0, x * -0.15]} color={fur} /></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** Penguin Brute, with boxing gloves. */
export function PenguinBrute() {
  const coat = "#2b3148";
  return (
    <group>
      <Legs x={0.2} y={0.18} r={0.1} color="#ff9a2e" foot="#ff9a2e" />
      <Torso y={0.3}>
        <Ball r={0.56} s={[1.05, 1.2, 0.95]} p={[0, 0.78, 0]} color={coat} />
        <Ball r={0.42} s={[1, 1.2, 0.55]} p={[0, 0.66, 0.35]} color="#f7f4ec" line={0.6} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.5, 0.98, 0.05]} r={0.11} len={0.4} pose={[-0.9, 0, x * 0.5]} color={coat} hand="#e23b45" handR={0.23} />}</Pair>
        <Band y={1.16} r={0.44} tube={0.1} color="#3fa0dc" s={[1, 0.92, 1]} />
        <Joint name="tail" at={[0.25, 1.1, 0.35]}><Box size={[0.2, 0.45, 0.08]} p={[0.28, 0.92, 0.48]} rot={[-0.2, 0, 0.2]} color="#3fa0dc" /></Joint>
        <Head at={[0, 1.2, 0]}>
          <Ball r={0.42} s={[1.05, 0.95, 1]} p={[0, 1.48, 0.02]} color={coat} />
          <Eyes x={0.17} y={1.58} z={0.34} r={0.11} />
          <Cone r={0.13} h={0.42} p={[0, 1.44, 0.58]} rot={[Math.PI / 2, 0, 0]} color="#ff9a2e" />
          <Joint name="jaw" at={[0, 1.36, 0.35]}><Cone r={0.09} h={0.26} p={[0, 1.33, 0.5]} rot={[Math.PI / 2, 0, 0]} color="#e07c14" line={0.7} /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Grumpy Snowman, sword arm made of ice. */
export function Snowman() {
  const snow = "#f4f8fc";
  return (
    <group>
      <Ball r={0.5} p={[0, 0.46, 0]} color={snow} />
      <Torso y={0.8}>
        <Ball r={0.36} p={[0, 1.08, 0]} color={snow} />
        {[0.98, 1.16].map((y) => <Ball key={y} r={0.045} p={[0, y, 0.35]} color={INK} line={false} />)}
        <Joint name="armR" at={[-0.32, 1.15, 0]}>
          <Tube points={[[-0.3, 1.12, 0], [-0.55, 1.22, 0.05], [-0.82, 1.42, 0.08]]} r={0.045} color="#6e4426" />
          <Pair>{(x) => <Tube points={[[-0.76, 1.37, 0.07], [-0.86 + x * 0.06, 1.5, 0.08], [-0.88 + x * 0.12, 1.6, 0.1]]} r={0.03} color="#6e4426" line={0.6} />}</Pair>
        </Joint>
        <Arm side={1} at={[0.32, 1.15, 0.03]} r={0.045} len={0.44} pose={[-0.8, 0, 1.1]} color="#6e4426" handR={0.07}>
          <Flat outline={[[-0.07, 0], [0.07, 0], [0.1, 0.55], [0, 1.0], [-0.1, 0.55]]} depth={0.05} color="#a8e6ff" />
        </Arm>
        <Head at={[0, 1.36, 0]}>
          <Ball r={0.3} p={[0, 1.62, 0]} color={snow} />
          <Eyes x={0.12} y={1.68} z={0.24} r={0.075} />
          <Cone r={0.06} h={0.42} p={[0, 1.6, 0.46]} rot={[Math.PI / 2, 0, 0]} color="#ff9a2e" />
          <Joint name="jaw" at={[0, 1.5, 0.2]}><Mouth p={[0, 1.48, 0.28]} w={0.1} curve={0.04} r={0.025} /></Joint>
          <Cyl top={0.24} bottom={0.28} h={0.24} p={[0, 1.94, 0]} color="#5d7fb8" />
          <Cyl top={0.36} h={0.05} p={[0, 1.84, 0.05]} color="#4a6a9e" />
        </Head>
      </Torso>
      <Shot at={[-0.35, 1.25, 0.5]}><Ball r={0.24} color="#ffffff" /></Shot>
      <Shot name="shotB" at={[0.2, 1.35, 0.5]}><Ball r={0.2} color="#ffffff" /></Shot>
    </group>
  );
}

/** Frost Sprite. */
export function FrostSprite() {
  const ice = "#9fdcff";
  const WING: [number, number][] = [[0, 0], [0.2, 0.2], [0.55, 0.3], [0.8, 0.18], [0.7, 0.0], [0.4, -0.08]];
  return (
    <group>
      <Torso y={0.8}>
        <Pair>
          {(x) => (
            <Joint name={sided("wing", x)} at={[x * 0.15, 0.95, -0.12]}>
              <Flat outline={WING} depth={0.03} s={[x, 1, 1]} p={[x * 0.15, 1.0, -0.12]} rot={[0, x * 0.3, x * 0.25]} color="#dcf4ff" line={0.7} />
              <Flat outline={WING} depth={0.03} s={[x * 0.7, 0.7, 0.7]} p={[x * 0.15, 0.85, -0.12]} rot={[0, x * 0.3, x * -0.4]} color="#dcf4ff" line={0.7} />
            </Joint>
          )}
        </Pair>
        <Joint name="tail" at={[0, 0.7, 0]}><Tube points={[[0, 0.95, 0], [0, 0.7, 0.02], [0.06, 0.45, -0.05], [0.18, 0.3, -0.15]]} r={0.18} taper={0.85} color="#5fb4e6" /></Joint>
        <Pair>{(x) => <Arm side={x} at={[x * 0.16, 0.98, 0.05]} r={0.05} len={0.32} pose={[-0.8, 0, x * 0.6]} color={ice} />}</Pair>
        <Head at={[0, 1.05, 0]}>
          <Ball r={0.36} p={[0, 1.35, 0]} color={ice} />
          {[-0.7, -0.35, 0, 0.35, 0.7].map((a) => <Icicle key={a} p={[Math.sin(a) * 0.36, 1.38 + Math.cos(a) * 0.4, 0]} rot={[0, 0, -a]} h={0.34} />)}
          <Eyes x={0.15} y={1.38} z={0.28} r={0.11} glow="#2f8fd6" />
          <Joint name="jaw" at={[0, 1.22, 0.25]}><Mouth p={[0, 1.18, 0.33]} w={0.09} curve={0.03} /></Joint>
        </Head>
      </Torso>
      <Shot at={[0, 1.05, 0.5]}>{[0, 1, 2, 3, 4].map((i) => <G key={i} rot={[0, 0, i * 1.257]}><Icicle p={[0, 0.24, i % 2 ? 0.25 : 0]} rot={[1.2, 0, 0]} h={0.42} /></G>)}</Shot>
    </group>
  );
}

/** The Yeti King. */
export function YetiKing() {
  const fur = "#eef3fa";
  const skin = "#6f86b0";
  return (
    <group>
      <Legs x={0.34} y={0.36} r={0.2} color={fur} foot={skin} />
      <Torso y={0.45}>
        <Ball r={0.76} s={[1.1, 0.98, 0.88]} p={[0, 0.95, 0]} color={fur} />
        <Ball r={0.48} s={[1.05, 1, 0.5]} p={[0, 0.82, 0.46]} color="#b9c6da" line={0.6} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.72, 1.3, 0.05]} r={0.24} len={0.78} pose={[-0.25, 0, x * 0.3]} color={fur} hand={skin} handR={0.28} />}</Pair>
        <Head at={[0, 1.55, 0.1]}>
          <Ball r={0.5} s={[1.08, 0.98, 0.95]} p={[0, 1.85, 0.12]} color={fur} />
          <Ball r={0.37} s={[1.1, 0.95, 0.6]} p={[0, 1.78, 0.4]} color={skin} line={0.8} />
          <Eyes x={0.16} y={1.9} z={0.59} r={0.09} glow="#6ae6ff" />
          <Ball r={0.18} s={[1.4, 0.6, 0.5]} p={[0, 1.62, 0.58]} color="#3a1424" line={0.6} />
          <Teeth p={[0, 1.7, 0.67]} w={0.32} n={2} h={0.16} r={0.05} />
          <Joint name="jaw" at={[0, 1.62, 0.35]}><Ball r={0.24} s={[1.2, 0.4, 0.8]} p={[0, 1.5, 0.52]} color={skin} line={0.8} /><Teeth p={[0, 1.58, 0.68]} w={0.36} n={2} h={0.18} r={0.05} up /></Joint>
          <Crown p={[0, 2.32, 0.08]} r={0.36} h={0.34} color="#b5ecff" gem="#2f7fd6" />
        </Head>
      </Torso>
    </group>
  );
}

export const FROST_MODELS = { snowhare: SnowHare, icewolf: IceWolf, penguin: PenguinBrute, snowman: Snowman, frostsprite: FrostSprite, yetiking: YetiKing };
