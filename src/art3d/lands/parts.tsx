import { useMemo } from "react";
import * as THREE from "three";

/** Pieces every land scene uses: a sky backdrop and the ground. */

/** A sky: a big backdrop far behind, fading from `top` to `bottom`. */
export function Sky({ top, bottom }: { top: string; bottom: string }) {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(60, 26, 1, 8);
    const pos = g.attributes.position;
    const colors: number[] = [];
    const a = new THREE.Color(top);
    const b = new THREE.Color(bottom);
    for (let i = 0; i < pos.count; i++) {
      const t = (pos.getY(i) + 13) / 26;
      const c = b.clone().lerp(a, t);
      colors.push(c.r, c.g, c.b);
    }
    g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return g;
  }, [top, bottom]);
  return (
    <mesh geometry={geometry} position={[0, 8, -20]}>
      <meshBasicMaterial vertexColors toneMapped={false} />
    </mesh>
  );
}

/** The ground: a wide flat floor the characters stand on (y = 0). */
export function Ground({ color }: { color: string }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -6]}>
      <planeGeometry args={[80, 40]} />
      <meshToonMaterial color={color} />
    </mesh>
  );
}
