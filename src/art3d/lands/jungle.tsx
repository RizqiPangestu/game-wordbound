import { Ball, Cone, Cyl, Flat, G, Tube, type V3 } from "../kit";
import { Ground, Sky } from "./parts";

/**
 * Whispering Jungle: soft green light, rolling hills, tall trees with round canopies and hanging vines, and a
 * dirt path. The middle is kept clear for the fight; the hero stands bottom left and the enemy bottom right.
 */

function Tree({ p, h = 3, crown = "#2f7d32", s = 1 }: { p: V3; h?: number; crown?: string; s?: number }) {
  return (
    <G p={p} s={s}>
      <Cyl top={0.16} bottom={0.24} h={h} p={[0, h / 2, 0]} color="#6b4a2a" />
      <Ball r={0.9} s={[1.2, 0.8, 1]} p={[0, h + 0.2, 0]} color={crown} />
      <Ball r={0.65} p={[-0.7, h - 0.1, 0.2]} color={crown} />
      <Ball r={0.7} p={[0.75, h, 0.1]} color={crown} />
      <Ball r={0.5} p={[0.1, h + 0.75, 0.2]} color="#3d9440" />
    </G>
  );
}

function Fern({ p, s = 1 }: { p: V3; s?: number }) {
  const leaf: [number, number][] = [[0, 0], [0.12, 0.25], [0.1, 0.6], [0, 0.85], [-0.1, 0.6], [-0.12, 0.25]];
  return (
    <G p={p} s={s}>
      {[-0.9, -0.45, 0, 0.45, 0.9].map((a, i) => <Flat key={i} outline={leaf} depth={0.04} rot={[0.15, 0, a]} color="#4f9e44" line={0.7} />)}
    </G>
  );
}

function Vine({ x, z, len }: { x: number; z: number; len: number }) {
  const pts: V3[] = Array.from({ length: 5 }, (_, i) => [x + Math.sin(i * 1.3) * 0.15, 5.4 - (i / 4) * len, z]);
  return (
    <>
      <Tube points={pts} r={0.045} color="#3d8a37" line={0.6} />
      {pts.slice(1).map((pt, i) => <Ball key={i} r={0.12} s={[1.4, 0.7, 0.5]} p={[pt[0] + 0.08, pt[1], pt[2] + 0.05]} color="#4f9e44" line={0.5} />)}
    </>
  );
}

export function JungleLand() {
  return (
    <group>
      <Sky top="#d9f5c4" bottom="#9fdc8f" />
      <Ball r={1} p={[5.5, 6.5, -14]} color="#fff6c2" glow line={false} />
      {/* far hills, layered */}
      <Ball r={7} s={[1.6, 0.45, 1]} p={[-6, -0.5, -16]} color="#8fd07c" line={0.6} />
      <Ball r={7} s={[1.7, 0.4, 1]} p={[8, -0.6, -15]} color="#7fc76c" line={0.6} />
      <Ball r={6} s={[1.8, 0.4, 1]} p={[0, -0.8, -11]} color="#6fbf5e" line={0.6} />
      {/* back trees */}
      <Tree p={[-6.5, 0, -7]} h={3.4} crown="#3d8a37" />
      <Tree p={[-2.5, 0, -8]} h={3.8} crown="#3d8a37" s={0.9} />
      <Tree p={[2.5, 0, -7.5]} h={3.2} crown="#3d8a37" />
      <Tree p={[6.8, 0, -6.5]} h={3.6} crown="#3d8a37" />
      {/* bushes along the back of the clearing */}
      {[-7, -4.2, -1, 1.8, 4.6, 7.4].map((x, i) => (
        <Ball key={i} r={0.9} s={[1.5, 0.75, 1]} p={[x, 0.3, -4.5 + (i % 2) * 0.4]} color={i % 2 ? "#4f9e44" : "#5aa84b"} />
      ))}
      {/* side trees framing the scene */}
      <Tree p={[-5.6, 0, -2]} h={4.2} />
      <Tree p={[5.8, 0, -2.4]} h={4.4} />
      {/* canopy across the top, so the vines hang from leaves */}
      {[-7.5, -5.4, -3.3, -1.2, 0.9, 3, 5.1, 7.2].map((x, i) => (
        <Ball key={i} r={1.1} s={[1.3, 0.8, 1]} p={[x, 5.85 + (i % 2) * 0.2, -3]} color={i % 2 ? "#2f7d32" : "#3d8a37"} />
      ))}
      {/* hanging vines from the canopy */}
      <Vine x={-3.3} z={-2.5} len={2.4} />
      <Vine x={-0.6} z={-3} len={1.6} />
      <Vine x={2.2} z={-2.8} len={2.1} />
      <Vine x={4.2} z={-2.2} len={1.4} />
      {/* ground, path and grass */}
      <Ground color="#4f9e44" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 1]}>
        <planeGeometry args={[40, 3.2]} />
        <meshToonMaterial color="#b8925f" />
      </mesh>
      {[-4.5, -2, 0.5, 3, 5.5].map((x, i) => <Ball key={i} r={0.18} s={[1.3, 0.5, 1]} p={[x, 0.05, 1.6 - (i % 2)]} color="#9c7a4c" line={0.5} />)}
      <Fern p={[-4.6, 0, -1.2]} s={1.1} />
      <Fern p={[4.4, 0, -1]} />
      <Fern p={[-1.5, 0, -2.6]} s={0.8} />
      {[-6, -3, 1, 3.6, 6.4].map((x, i) => <Cone key={i} r={0.12} h={0.4} p={[x, 0.15, 2.4 + (i % 2) * 0.3]} color="#3b7d34" line={0.5} />)}
    </group>
  );
}
