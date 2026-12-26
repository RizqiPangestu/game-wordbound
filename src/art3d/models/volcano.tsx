import { Ball, Box, Capsule, Cone, Cyl, Eye, INK, Joint, Pair, Tube, sided } from "../kit";
import { Arm, Eyes, Flame, Head, Horns, Legs, Mouth, Paws, Shot, Teeth, Torso, Wings } from "./parts";

/** The volcano's enemies. */

const Crack = ({ points }: { points: [number, number, number][] }) => <Tube points={points} r={0.035} color="#ffa52e" glow line={false} />;

/** Magma Slug. */
export function MagmaSlug() {
  const rock = "#54382f";
  return (
    <group>
      <Joint name="tail" at={[0, 0.3, -0.4]}><Ball r={0.36} s={[1, 0.65, 1.9]} p={[0, 0.24, -0.65]} color={rock} /></Joint>
      <Ball r={0.62} s={[1.02, 0.14, 1.65]} p={[0, 0.07, -0.18]} color="#ff7a1a" glow />
      <Torso y={0.2} z={-0.2}>
        <Ball r={0.52} s={[1, 1.05, 1.15]} p={[0, 0.5, 0.1]} color={rock} />
        <Crack points={[[0.42, 0.85, 0.05], [0.5, 0.62, 0.2], [0.42, 0.5, 0.36], [0.5, 0.3, 0.3]]} />
        <Crack points={[[-0.42, 0.8, 0.0], [-0.5, 0.6, 0.15], [-0.42, 0.42, 0.35]]} />
        <Crack points={[[0.05, 1.03, -0.1], [-0.08, 0.98, 0.15], [0.05, 0.9, 0.4]]} />
        <Joint name="jaw" at={[0, 0.5, 0.5]}><Ball r={0.13} s={[1.4, 0.6, 0.5]} p={[0, 0.45, 0.64]} color="#ff9a2e" glow line={0.6} /></Joint>
        <Head at={[0, 0.9, 0.25]}>
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.17, 0.9, 0.28]}><Capsule r={0.065} len={0.42} p={[x * 0.21, 1.15, 0.32]} rot={[0.1, 0, x * -0.15]} color={rock} /><Eye p={[x * 0.25, 1.48, 0.38]} r={0.15} angry={x} /></Joint>}</Pair>
        </Head>
      </Torso>
      <Shot at={[0, 0.5, 0.7]}><Ball r={0.24} color="#ff7a1a" glow /><Ball r={0.13} p={[0.05, 0.1, -0.28]} color="#ffd23f" glow line={0.6} /></Shot>
    </group>
  );
}

/** Fire Imp and its pitchfork. */
export function FireImp() {
  const red = "#e0402e";
  return (
    <group>
      <Joint name="tail" at={[0, 0.6, -0.2]}><Tube points={[[0, 0.6, -0.2], [0.05, 0.45, -0.5], [0.2, 0.65, -0.7], [0.15, 0.85, -0.7]]} r={0.05} color={red} /><Cone r={0.1} h={0.2} p={[0.15, 0.95, -0.7]} color={red} /></Joint>
      <Legs x={0.14} y={0.4} r={0.07} color={red} foot="#8a1f1f" />
      <Torso y={0.42}>
        <Wings at={[0.2, 0.95, -0.18]} s={0.7} color="#8a1f2a" />
        <Ball r={0.3} s={[1, 1.1, 0.9]} p={[0, 0.7, 0]} color={red} /><Ball r={0.19} s={[1, 1.1, 0.5]} p={[0, 0.66, 0.2]} color="#ff9a6a" line={0.6} />
        <Arm side={-1} at={[-0.24, 0.88, 0.03]} r={0.06} len={0.34} color={red} />
        <Arm side={1} at={[0.24, 0.88, 0.05]} r={0.06} len={0.38} pose={[-1.1, 0, 0.5]} color={red}>
          <Cyl top={0.035} h={1.3} p={[0, 0.1, 0]} color="#5a2f22" />
          <Box size={[0.4, 0.06, 0.06]} p={[0, 0.76, 0]} color="#ffc93c" round={0.02} />
          {[-0.17, 0, 0.17].map((x) => <Cone key={x} r={0.05} h={0.34} p={[x, 0.94, 0]} color="#ffc93c" line={0.8} />)}
        </Arm>
        <Head at={[0, 0.98, 0]}>
          <Ball r={0.4} p={[0, 1.32, 0]} color={red} />
          <Horns p={[0.22, 1.58, 0]} len={0.34} r={0.08} out={0.08} color="#3a1a1a" />
          <Flame p={[0, 1.66, 0]} s={0.75} />
          <Eyes x={0.16} y={1.4} z={0.32} r={0.11} />
          <Joint name="jaw" at={[0, 1.22, 0.2]}><Mouth p={[0, 1.17, 0.38]} w={0.16} curve={-0.05} r={0.03} /></Joint>
          <Teeth p={[0, 1.14, 0.4]} w={0.14} n={2} h={0.1} />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.36, 1.32, 0]}><Cone r={0.09} h={0.3} p={[x * 0.5, 1.36, 0]} rot={[0, 0, x * -1.25]} color={red} /></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** Flame Salamander. */
export function Salamander() {
  const skin = "#ee6a2e";
  return (
    <group>
      <Joint name="tail" at={[0, 0.4, -0.65]}>
        <Tube points={[[0, 0.4, -0.6], [0.05, 0.35, -1.0], [0.15, 0.6, -1.3], [0.1, 1.0, -1.3]]} r={0.2} taper={0.6} color={skin} />
        <Flame p={[0.1, 0.95, -1.3]} s={1.0} rot={[0, 0.8, 0]} />
      </Joint>
      <Paws x={0.38} y={0.25} front={0.4} back={-0.45} r={0.11} color="#d9531e" foot="#d9531e" />
      <Ball r={0.42} s={[0.95, 0.75, 1.85]} p={[0, 0.42, -0.1]} color={skin} />
      {[0.3, 0.02, -0.26, -0.54].map((z) => <Cone key={z} r={0.08} h={0.24} p={[0, 0.8 - Math.abs(z + 0.1) * 0.12, z]} color="#ffc93c" line={0.7} />)}
      <Pair>{(x) => [[0.36, 0.55, 0.2], [0.38, 0.48, -0.15], [0.36, 0.55, -0.45]].map(([a, y, z]) => <Ball key={z} r={0.07} s={[0.5, 1, 1]} p={[x * a, y, z]} color="#ffd23f" line={false} />)}</Pair>
      <Head at={[0, 0.5, 0.55]}>
        <Ball r={0.4} s={[1.05, 0.8, 1.15]} p={[0, 0.65, 0.85]} color={skin} />
        <Eyes x={0.24} y={0.92} z={0.98} r={0.13} />
        <Pair>{(x) => <Ball r={0.03} p={[x * 0.08, 0.72, 1.3]} color={INK} line={false} />}</Pair>
        <Joint name="jaw" at={[0, 0.5, 0.65]}><Ball r={0.35} s={[1.02, 0.4, 1.15]} p={[0, 0.45, 0.88]} color="#ffb080" /></Joint>
      </Head>
    </group>
  );
}

/** Ash Golem. */
export function AshGolem() {
  const ash = "#8a817b";
  return (
    <group>
      <Legs x={0.28} y={0.36} r={0.17} color="#635c58" foot="#635c58" />
      <Torso>
        <Ball r={0.66} seg={10} s={[1.1, 0.98, 0.85]} p={[0, 0.88, 0]} color={ash} />
        <Crack points={[[0.02, 1.25, 0.44], [-0.1, 1.05, 0.54], [0.06, 0.85, 0.57], [-0.04, 0.6, 0.52]]} />
        <Crack points={[[0.38, 0.98, 0.4], [0.28, 0.78, 0.48]]} /><Crack points={[[-0.42, 1.08, 0.36], [-0.3, 0.98, 0.46]]} />
        <Pair>{(x) => <Arm side={x} at={[x * 0.65, 1.2, 0.02]} r={0.19} len={0.66} pose={[-0.25, 0, x * 0.35]} color="#746c67" hand="#635c58" handR={0.27} />}</Pair>
        <Head at={[0, 1.42, 0.05]}>
          <Ball r={0.36} seg={12} s={[1, 1, 0.95]} p={[0, 1.65, 0.05]} color="#9a918b" />
          <Eyes x={0.14} y={1.7} z={0.35} r={0.08} glow="#ffa52e" />
          <Joint name="jaw" at={[0, 1.55, 0.15]}><Box size={[0.32, 0.08, 0.1]} p={[0, 1.5, 0.36]} color="#ff7a1a" glow line={0.5} round={0.03} /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

/** Lava Hound. */
export function LavaHound() {
  const coal = "#3a3340";
  return (
    <group>
      <Joint name="tail" at={[0, 0.8, -0.65]}><Tube points={[[0, 0.8, -0.6], [0, 0.85, -0.95], [0.05, 1.15, -1.1]]} r={0.08} color={coal} /><Flame p={[0.05, 1.1, -1.1]} s={0.75} rot={[0, 0.8, 0]} /></Joint>
      <Paws x={0.26} y={0.5} front={0.4} back={-0.45} r={0.13} color={coal} foot="#ff7a1a" />
      <Torso y={0.5} z={-0.4}>
        <Ball r={0.42} s={[1, 0.92, 1.6]} p={[0, 0.75, -0.05]} color={coal} />
        <Crack points={[[0.4, 0.85, 0.1], [0.42, 0.72, -0.1], [0.38, 0.82, -0.3]]} /><Crack points={[[-0.4, 0.85, 0.1], [-0.42, 0.72, -0.1], [-0.38, 0.82, -0.3]]} />
        <Head at={[0, 0.95, 0.4]}>
          {[-1.1, -0.55, 0, 0.55, 1.1].map((a) => <Flame key={a} p={[Math.sin(a) * 0.32, 1.15 + Math.cos(a) * 0.28, 0.38]} rot={[-0.35, 0, -a]} s={0.95} color="#ff7a1a" />)}
          <Ball r={0.37} s={[1, 0.95, 1]} p={[0, 1.1, 0.62]} color={coal} />
          <Box size={[0.36, 0.26, 0.5]} p={[0, 1.02, 1.0]} round={0.11} color={coal} />
          <Ball r={0.07} p={[0, 1.12, 1.25]} color={INK} line={false} />
          <Teeth p={[0, 0.86, 1.18]} w={0.24} n={3} h={0.13} />
          <Joint name="jaw" at={[0, 0.92, 0.75]}><Box size={[0.32, 0.12, 0.46]} p={[0, 0.82, 0.98]} round={0.05} color="#4a4152" /><Teeth p={[0, 0.92, 1.14]} w={0.18} n={2} h={0.11} up /></Joint>
          <Eyes x={0.18} y={1.24} z={0.88} r={0.08} glow="#ffc93c" />
          <Pair>{(x) => <Joint name={sided("ear", x)} at={[x * 0.24, 1.35, 0.55]}><Cone r={0.11} h={0.32} p={[x * 0.27, 1.5, 0.55]} rot={[0, 0, x * -0.25]} color={coal} /></Joint>}</Pair>
        </Head>
      </Torso>
    </group>
  );
}

/** The Cinder Drake. */
export function CinderDrake() {
  const hide = "#3f3448";
  return (
    <group>
      <Joint name="tail" at={[0, 0.4, -0.7]}><Tube points={[[0, 0.4, -0.65], [0.1, 0.25, -1.1], [0.4, 0.4, -1.3], [0.5, 0.75, -1.2]]} r={0.2} taper={0.7} color={hide} /><Cone r={0.13} h={0.28} p={[0.52, 0.9, -1.18]} color="#ff7a1a" /></Joint>
      <Paws x={0.42} y={0.35} front={0.42} back={-0.45} r={0.17} color={hide} foot="#2b2333" />
      <Torso y={0.45} z={-0.3}>
        <Wings at={[0.3, 1.15, -0.3]} s={1.25} color="#8a2f38" up={0.35} back={0.5} />
        <Ball r={0.62} s={[1, 0.95, 1.15]} p={[0, 0.72, -0.1]} color={hide} />
        <Ball r={0.42} s={[0.9, 1.15, 0.6]} p={[0, 0.75, 0.42]} color="#ff9a3c" line={0.7} />
        {[0.55, 0.75, 0.95].map((y) => <Capsule key={y} r={0.025} len={0.44} p={[0, y, 0.67 - Math.abs(y - 0.75) * 0.2]} rot={[0, 0, Math.PI / 2]} color="#c9561e" line={false} />)}
        <Tube points={[[0, 1.0, 0.15], [0, 1.35, 0.2], [0, 1.6, 0.3]]} r={0.24} color={hide} />
        {[[1.28, -0.12], [1.05, -0.35], [1.5, 0.08]].map(([y, z]) => <Cone key={y} r={0.09} h={0.3} p={[0, y + 0.06, z]} rot={[-0.7, 0, 0]} color="#ff7a1a" line={0.8} />)}
        <Head at={[0, 1.6, 0.25]}>
          <Ball r={0.36} s={[1.02, 0.9, 1.1]} p={[0, 1.78, 0.4]} color={hide} />
          <Box size={[0.42, 0.24, 0.5]} p={[0, 1.72, 0.8]} round={0.1} color={hide} />
          <Pair>{(x) => <Ball r={0.035} p={[x * 0.1, 1.82, 1.05]} color="#ff9a3c" glow line={false} />}</Pair>
          <Teeth p={[0, 1.57, 0.98]} w={0.3} n={4} h={0.14} />
          <Joint name="jaw" at={[0, 1.62, 0.5]}><Box size={[0.38, 0.12, 0.5]} p={[0, 1.52, 0.77]} round={0.05} color="#55465f" /><Box size={[0.3, 0.05, 0.42]} p={[0, 1.59, 0.78]} color="#ff7a1a" glow line={false} round={0.02} /></Joint>
          <Horns p={[0.18, 2.0, 0.25]} len={0.4} r={0.08} out={0.12} fwd={-0.35} />
          <Eyes x={0.2} y={1.9} z={0.65} r={0.09} glow="#ffd23f" />
          <Joint name="flame" at={[0, 1.6, 1.05]} hidden><Ball r={0.16} p={[0, 1.6, 1.2]} color="#ffe98a" glow line={0.6} /><Ball r={0.26} p={[0, 1.58, 1.38]} color="#ffc43a" glow line={0.6} /><Ball r={0.32} p={[0, 1.55, 1.66]} color="#ff8a24" glow line={0.6} /><Ball r={0.2} p={[0.08, 1.62, 1.86]} color="#ffd84a" glow line={false} /></Joint>
        </Head>
      </Torso>
    </group>
  );
}

export const VOLCANO_MODELS = { magmaslug: MagmaSlug, fireimp: FireImp, salamander: Salamander, ashgolem: AshGolem, lavahound: LavaHound, cinderdrake: CinderDrake };
