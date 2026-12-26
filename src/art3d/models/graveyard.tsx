import { Ball, Box, Capsule, Cone, Cyl, INK, Joint, Lathe, Pair, Ring, Tube, sided } from "../kit";
import { Arm, Cape, Eyes, Head, Legs, Mouth, Paws, Shot, Teeth, Torso, Wings } from "./parts";

/** The graveyard's enemies. */

/** Will-o'-Wisp: a cold blue flame with a face. */
export function Wisp() {
  return (
    <Torso y={0.5}>
      <Lathe outline={[[0, 0], [0.36, 0.08], [0.56, 0.42], [0.5, 0.78], [0.3, 1.12], [0.12, 1.45], [0, 1.7]]} smooth color="#6fc8ff" />
      <Joint name="tail" at={[0, 1.2, 0]}>
        <Cone r={0.14} h={0.55} p={[-0.2, 1.25, 0]} rot={[0, 0, 0.35]} color="#6fc8ff" />
      </Joint>
      <Ball r={0.38} s={[0.95, 1.15, 0.6]} p={[0, 0.52, 0.32]} color="#dff4ff" glow line={false} />
      <Eyes x={0.16} y={0.66} z={0.5} r={0.11} angry={false} />
      <Joint name="jaw" at={[0, 0.42, 0.5]}><Ball r={0.09} s={[0.9, 1.2, 0.5]} p={[0, 0.4, 0.54]} color={INK} line={false} /></Joint>
      <Pair>{(x) => <Joint name={sided("arm", x)} at={[x * 0.5, 0.55, 0.1]}><Tube points={[[x * 0.48, 0.55, 0.1], [x * 0.68, 0.52, 0.18], [x * 0.74, 0.72, 0.22]]} r={0.07} taper={0.4} color="#6fc8ff" /></Joint>}</Pair>
      <Shot at={[0, 0.55, 0.6]}><Ball r={0.3} color="#bfe9ff" glow /><Ball r={0.18} p={[0, 0, 0.18]} color="#ffffff" glow line={false} /></Shot>
    </Torso>
  );
}

/** Bone Rat: mostly ribs. */
export function BoneRat() {
  const fur = "#a9a3b5";
  return (
    <group>
      <Joint name="tail" at={[0, 0.5, -0.7]}><Tube points={[[0, 0.5, -0.7], [0.1, 0.45, -1.05], [0.25, 0.8, -1.2], [0.15, 1.05, -1.25]]} r={0.06} taper={0.5} color="#f29bb0" /></Joint>
      <Paws x={0.25} y={0.25} front={0.35} back={-0.4} r={0.09} color="#8b8598" />
      <Torso y={0.35} z={-0.3}>
        <Ball r={0.5} s={[0.88, 0.8, 1.45]} p={[0, 0.5, -0.05]} color={fur} />
        {[0.2, -0.05, -0.3].map((z) => <Ring key={z} r={0.42 - Math.abs(z + 0.05) * 0.12} tube={0.035} p={[0, 0.5, z]} s={[0.98, 0.92, 1]} color="#fbf7ea" line={0.45} />)}
        <Head at={[0, 0.55, 0.45]}>
          <Ball r={0.36} s={[1, 0.95, 1.1]} p={[0, 0.62, 0.62]} color={fur} />
          <Cone r={0.22} h={0.45} p={[0, 0.55, 0.98]} rot={[Math.PI / 2, 0, 0]} color={fur} />
          <Ball r={0.07} p={[0, 0.57, 1.2]} color="#f29bb0" line={0.6} />
          <Joint name="jaw" at={[0, 0.46, 0.75]}><Ball r={0.16} s={[0.8, 0.4, 1.2]} p={[0, 0.42, 0.92]} color="#8b8598" line={0.7} /></Joint>
          <Teeth p={[0, 0.42, 1.1]} w={0.1} n={2} h={0.16} r={0.04} bow={0} />
          <Eyes x={0.19} y={0.72} z={0.85} r={0.09} glow="#ff5a5a" />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.24, 0.88, 0.5]}><Ball r={0.17} s={[1, 1, 0.4]} p={[x * 0.27, 1.0, 0.5]} color={fur} /><Ball r={0.1} s={[1, 1, 0.4]} p={[x * 0.27, 1.0, 0.55]} color="#f29bb0" line={false} /></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** Rattlebones: a skeleton with a bone club. */
export function Skeleton() {
  const bone = "#f6f1e0";
  return (
    <group>
      <Legs x={0.17} y={0.42} r={0.075} color={bone} foot={bone} />
      <Torso y={0.45}>
        <Ball r={0.2} s={[1.3, 0.6, 0.9]} p={[0, 0.48, 0]} color={bone} />
        <Capsule r={0.06} len={0.4} p={[0, 0.72, -0.05]} color={bone} />
        {[0.7, 0.83, 0.96].map((y, i) => <Ring key={y} r={0.22 + i * 0.03} tube={0.045} p={[0, y, 0]} rot={[Math.PI / 2, 0, 0]} s={[1.1, 0.8, 1]} color={bone} line={0.7} />)}
        <Arm side={-1} at={[-0.32, 1.02, 0]} r={0.065} len={0.42} pose={[0, 0, -0.5]} color={bone} />
        <Arm side={1} at={[0.32, 1.02, 0]} r={0.065} len={0.4} pose={[-0.7, 0, 1.05]} color={bone}>
          <Capsule r={0.075} len={0.6} p={[0, 0.35, 0]} color="#e8dfc4" />
          <Pair>{(x) => <Ball r={0.12} p={[x * 0.1, 0.72, 0]} color="#e8dfc4" />}</Pair>
        </Arm>
        <Head at={[0, 1.1, 0]}>
          <Ball r={0.44} s={[1, 0.95, 0.95]} p={[0, 1.55, 0]} color={bone} />
          <Joint name="jaw" at={[0, 1.28, 0]}><Box size={[0.42, 0.18, 0.34]} p={[0, 1.18, 0.16]} color={bone} /></Joint>
          <Teeth p={[0, 1.27, 0.36]} w={0.26} n={4} h={0.08} r={0.035} bow={0.03} />
          <Pair>{(x) => <Ball r={0.13} s={[1, 1.1, 0.5]} p={[x * 0.17, 1.55, 0.37]} color={INK} line={false} />}</Pair>
          <Eyes x={0.17} y={1.55} z={0.4} r={0.055} glow="#4fd8f0" angry={false} />
          <Cone r={0.05} h={0.1} p={[0, 1.42, 0.42]} color={INK} line={false} />
        </Head>
      </Torso>
    </group>
  );
}

/** Night Bat. */
export function Bat() {
  const fur = "#5b2f86";
  return (
    <Torso y={0.6}>
      <Wings at={[0.28, 0.75, -0.05]} s={1.05} color="#43205f" />
      <Ball r={0.42} s={[1, 1.1, 0.95]} p={[0, 0.75, 0]} color={fur} />
      <Ball r={0.26} s={[1.1, 0.95, 0.5]} p={[0, 0.58, 0.3]} color="#8a5bb5" line={0.6} />
      <Legs x={0.12} y={0.36} r={0.045} color="#2f1545" />
      <Eyes x={0.17} y={0.9} z={0.33} r={0.11} glow="#ff5a5a" />
      <Joint name="jaw" at={[0, 0.66, 0.3]}><Ball r={0.13} s={[1.1, 0.5, 0.6]} p={[0, 0.62, 0.42]} color="#7a1f2e" line={0.6} /></Joint>
      <Joint name="fangs" at={[0, 0.68, 0.44]}><Teeth p={[0, 0.62, 0.47]} w={0.16} n={2} h={0.17} bow={0} /></Joint>
      <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.2, 1.1, 0]}><Cone r={0.13} h={0.45} p={[x * 0.24, 1.28, 0]} rot={[0, 0, x * -0.25]} color={fur} /></Joint>}</Pair>
    </Torso>
  );
}

/** Shambler: arms out, one eye bigger than the other. */
export function Zombie() {
  const skin = "#8fbf7a";
  return (
    <group>
      <Legs color="#35507a" foot="#2b2b33" />
      <Torso>
        <Box size={[0.72, 0.7, 0.48]} p={[0, 0.75, 0]} round={0.14} color="#5e8396" />
        <Teeth p={[0, 0.4, 0.2]} w={0.6} n={5} h={0.16} r={0.08} color="#5e8396" />
        <Pair>{(x) => <Arm side={x} at={[x * 0.36, 0.98, 0.1]} len={0.55} pose={[x === 1 ? -1.5 : -1.25, 0, x * 0.1]} color="#4f7284" hand={skin} />}</Pair>
        <Head at={[0, 1.1, 0]}>
          <Ball r={0.42} s={[0.95, 1.05, 0.95]} p={[0, 1.5, 0]} color={skin} />
          <Eyes x={0.17} y={1.58} z={0.34} r={0.1} angry={false} />
          <Ball r={0.15} p={[0.17, 1.58, 0.33]} color="#ffffff" line={0.7} /><Ball r={0.06} p={[0.18, 1.58, 0.47]} color={INK} line={false} />
          <Joint name="jaw" at={[0, 1.34, 0.1]}><Ball r={0.26} s={[1, 0.45, 1]} p={[0, 1.27, 0.2]} color="#7aa866" line={0.7} /></Joint>
          <Teeth p={[0.02, 1.33, 0.42]} w={0.2} n={2} h={0.1} bow={0.02} />
          {[-0.12, 0, 0.12].map((x) => <Cone key={x} r={0.08} h={0.22} p={[x, 1.96, 0]} rot={[0, 0, -x * 2]} color="#4a3626" line={0.7} />)}
          <Mouth p={[-0.3, 1.42, 0.3]} w={0.08} curve={0} />
        </Head>
      </Torso>
    </group>
  );
}

/** The Gravekeeper: a hooded lich with a skull staff. */
export function Lich() {
  const robe = "#3a2360";
  return (
    <group>
      <Cape y={1.2} w={1.0} h={1.1} color="#24143f" />
      <Torso y={0.3}>
        <Lathe outline={[[0, 0], [0.62, 0], [0.52, 0.35], [0.36, 0.95], [0.26, 1.2], [0, 1.25]]} color={robe} />
        <Box size={[0.26, 0.95, 0.1]} p={[0, 0.5, 0.45]} rot={[-0.2, 0, 0]} color="#6a45a0" line={0.6} />
        <Ring r={0.42} tube={0.04} p={[0, 0.72, 0]} rot={[Math.PI / 2, 0, 0]} color="#d9a83a" line={0.5} />
        <Arm side={-1} at={[-0.34, 1.08, 0.05]} len={0.42} pose={[-0.9, 0, -0.5]} color={robe} hand="#e8f5e0">
          <Joint name="orb"><Ball r={0.17} p={[0, 0.12, 0.12]} color="#8dffb8" glow /></Joint>
        </Arm>
        <Arm side={1} at={[0.34, 1.08, 0.05]} len={0.42} pose={[-0.8, 0, 0.6]} color={robe} hand="#e8f5e0">
          <Cyl top={0.045} h={1.7} p={[0, 0.15, 0]} color="#7a5233" />
          <Ball r={0.2} s={[1, 1.05, 1]} p={[0, 1.15, 0]} color="#f2efdf" />
          <Pair>{(x) => <Ball r={0.05} p={[x * 0.075, 1.16, 0.17]} color={INK} line={false} />}</Pair>
        </Arm>
        <Head at={[0, 1.2, 0]}>
          <Ball r={0.45} s={[1, 1.1, 1]} p={[0, 1.55, -0.03]} color={robe} />
          <Cone r={0.26} h={0.45} p={[0, 2.02, -0.12]} rot={[-0.4, 0, 0]} color={robe} />
          <Ball r={0.36} s={[0.95, 1.1, 0.6]} p={[0, 1.5, 0.27]} color="#140b22" line={0.7} />
          <Eyes x={0.13} y={1.58} z={0.45} r={0.07} glow="#7dffb0" />
          <Joint name="jaw" at={[0, 1.38, 0.3]}><Teeth p={[0, 1.32, 0.48]} w={0.24} n={4} h={0.1} up color="#c8ffdc" /></Joint>
        </Head>
      </Torso>
      <Shot at={[-0.2, 1.05, 0.7]}><Ball r={0.24} color="#8dffb8" glow /><Ball r={0.14} p={[0, 0, -0.32]} color="#c8ffdc" glow /></Shot>
    </group>
  );
}

export const GRAVEYARD_MODELS = { wisp: Wisp, bonerat: BoneRat, skeleton: Skeleton, bat: Bat, zombie: Zombie, lich: Lich };
