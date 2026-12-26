import { Line } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { greatCircle, seededRandom, type GeoPoint, type Island, type WorldLayout } from "../../lib/worldmap";
import type { StageId } from "../../lib/types";
import { STAGE_ACCENT } from "../art/Backgrounds";
import { INK } from "../art/parts";
import { toonGradient } from "../../art3d/kit";
import type { LandState } from "../WorldMap";

/**
 * The world map as a real 3D planet: raised islands with beaches and trees, roads, clouds and a graticule.
 *
 * The camera matches `project()` in worldmap.ts exactly (orthographic, looking at `view`, the globe's radius is
 * GLOBE_SHARE of the canvas width), so the land markers, which are plain HTML buttons, sit on their islands.
 */

/** The globe's radius as a share of half the canvas width: R / C in WorldMap.tsx. */
export const GLOBE_SHARE = 88 / 100;

const rad = (d: number) => (d * Math.PI) / 180;

/** A place on the unit sphere. Longitude 0, latitude 0 faces the camera (+z); north is +y. */
function vec(p: GeoPoint, r = 1): THREE.Vector3 {
  const phi = rad(p.lat);
  const lambda = rad(p.lon);
  return new THREE.Vector3(Math.cos(phi) * Math.sin(lambda), Math.sin(phi), Math.cos(phi) * Math.cos(lambda)).multiplyScalar(r);
}

/** The point a share `t` of the way from a to b along the sphere; t > 1 goes past b. */
function along(a: THREE.Vector3, b: THREE.Vector3, t: number): THREE.Vector3 {
  return a.clone().lerp(b, t).normalize();
}

const ISLAND_TOP = 1.02;
const ISLAND_PEAK = 1.05;
const ISLAND_FOOT = 0.994;

/**
 * A raised island: a gentle hill (fan from the centre through a middle ring to the coast) and its cliff sides.
 * Blob outlines are star-shaped around their centre, so a fan always covers them.
 */
function islandGeometry(island: Island, scale = 1): { top: THREE.BufferGeometry; side: THREE.BufferGeometry; rim: THREE.Vector3[] } {
  const c = vec(island.center);
  const coast = island.outline.map((p) => along(c, vec(p), scale));
  const n = coast.length;
  const top: number[] = [];
  const side: number[] = [];
  const push = (arr: number[], ...vs: THREE.Vector3[]) => vs.forEach((v) => arr.push(v.x, v.y, v.z));
  const peak = c.clone().multiplyScalar(ISLAND_PEAK);
  const mid = coast.map((p) => along(c, p, 0.55).multiplyScalar((ISLAND_PEAK + ISLAND_TOP) / 2 + 0.003));
  const rim = coast.map((p) => p.clone().multiplyScalar(ISLAND_TOP));
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    push(top, peak, mid[i], mid[j]);
    push(top, mid[i], rim[i], rim[j], mid[i], rim[j], mid[j]);
    const footI = coast[i].clone().multiplyScalar(ISLAND_FOOT);
    const footJ = coast[j].clone().multiplyScalar(ISLAND_FOOT);
    push(side, rim[i], footI, footJ, rim[i], footJ, rim[j]);
  }
  const make = (arr: number[]) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
    g.computeVertexNormals();
    return g;
  };
  return { top: make(top), side: make(side), rim: [...rim, rim[0]] };
}

/** A flat patch on the sphere, for beaches and clouds. */
function patchGeometry(island: Island, r: number, scale: number): THREE.BufferGeometry {
  const c = vec(island.center);
  const ring = island.outline.map((p) => along(c, vec(p), scale).multiplyScalar(r));
  const center = c.clone().multiplyScalar(r);
  const out: number[] = [];
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length];
    out.push(center.x, center.y, center.z, p.x, p.y, p.z, q.x, q.y, q.z);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  g.computeVertexNormals();
  return g;
}

const GRATICULE: GeoPoint[][] = [
  ...[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150, 180].map((lon) => Array.from({ length: 33 }, (_, i) => ({ lat: -80 + i * 5, lon }))),
  ...[-60, -30, 0, 30, 60].map((lat) => Array.from({ length: 61 }, (_, i) => ({ lat, lon: -180 + i * 6 }))),
];

function graticuleGeometry(): THREE.BufferGeometry {
  const pts: number[] = [];
  for (const line of GRATICULE) {
    for (let i = 0; i + 1 < line.length; i++) {
      const a = vec(line[i], 1.0015);
      const b = vec(line[i + 1], 1.0015);
      pts.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  return g;
}

/** Fits the orthographic camera so the globe has the same size as the 2D map had. */
function FitCamera() {
  const camera = useThree((s) => s.camera);
  const width = useThree((s) => s.size.width);
  useLayoutEffect(() => {
    if (camera instanceof THREE.OrthographicCamera) {
      camera.zoom = (width / 2) * GLOBE_SHARE;
      camera.updateProjectionMatrix();
    }
  }, [camera, width]);
  return null;
}

const darker = (color: string, amount: number) => new THREE.Color(color).lerp(new THREE.Color(INK), amount);

function Tree({ at, color, size }: { at: THREE.Vector3; color: THREE.Color; size: number }) {
  const quaternion = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), at.clone().normalize()), [at]);
  const gradient = toonGradient();
  return (
    <group position={at} quaternion={quaternion} scale={size}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.12, 0.16, 1, 6]} />
        <meshToonMaterial color="#7a5233" gradientMap={gradient} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <coneGeometry args={[0.7, 1.8, 7]} />
        <meshToonMaterial color={color} gradientMap={gradient} />
      </mesh>
    </group>
  );
}

function Land({ island, id, state, seed }: { island: Island; id: StageId; state: LandState | "decor"; seed: number }) {
  const geo = useMemo(() => islandGeometry(island), [island]);
  const beach = useMemo(() => patchGeometry(island, 1.003, 1.16), [island]);
  const base = state === "decor" ? "#7fb069" : STAGE_ACCENT[id].land;
  const color = state === "locked" ? darker(base, 0.42) : new THREE.Color(base);
  const gradient = toonGradient();
  const trees = useMemo(() => {
    if (state === "decor") return [];
    const rand = seededRandom(seed);
    const c = vec(island.center);
    return Array.from({ length: 3 }, (_, k) => {
      const p = vec(island.outline[Math.floor(rand() * island.outline.length)]);
      // Between the centre and the coast, away from the middle where the marker sits.
      return { at: along(c, p, 0.4 + rand() * 0.3).multiplyScalar(ISLAND_TOP + 0.012), size: 0.026 + rand() * 0.012, key: k };
    });
  }, [island, seed, state]);
  return (
    <group>
      <mesh geometry={beach}>
        <meshToonMaterial color="#f6e7b0" gradientMap={gradient} />
      </mesh>
      <mesh geometry={geo.side}>
        <meshToonMaterial color={darker(base, state === "locked" ? 0.6 : 0.3)} gradientMap={gradient} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={geo.top}>
        <meshToonMaterial color={color} gradientMap={gradient} />
      </mesh>
      <Line points={geo.rim} color={INK} lineWidth={state === "decor" ? 0.8 : 1.4} />
      {trees.map((t) => <Tree key={t.key} at={t.at} color={darker(base, state === "locked" ? 0.6 : 0.35)} size={t.size} />)}
    </group>
  );
}

export interface GlobeSceneProps {
  world: WorldLayout;
  lands: { id: StageId; state: LandState; started: boolean }[];
  roads: (readonly [number, number])[];
  view: GeoPoint;
}

function Planet({ world, lands, roads, view }: GlobeSceneProps) {
  const graticule = useMemo(graticuleGeometry, []);
  const clouds = useMemo(() => world.clouds.map((c) => patchGeometry(c, 1.07, 1)), [world]);
  const gradient = toonGradient();
  const roadLines = useMemo(
    () => roads.map(([from, to]) => ({ from, to, points: greatCircle(world.lands[from].center, world.lands[to].center, 28).map((p) => vec(p, 1.012)) })),
    [roads, world],
  );
  return (
    <group rotation={new THREE.Euler(rad(view.lat), -rad(view.lon), 0, "XYZ")}>
      <mesh>
        <sphereGeometry args={[1, 64, 48]} />
        <meshToonMaterial color="#3a8fd0" gradientMap={gradient} />
      </mesh>
      <lineSegments geometry={graticule}>
        <lineBasicMaterial color="#ffffff" transparent opacity={0.16} />
      </lineSegments>
      {world.decor.map((island, i) => <Land key={`d${i}`} island={island} id="jungle" state="decor" seed={i} />)}
      {roadLines.map(({ from, to, points }) => {
        const open = lands[from].state === "cleared";
        const walked = open && (lands[to].state === "cleared" || lands[to].started);
        return (
          <Line
            key={`${from}-${to}`}
            points={points}
            color={walked ? "#fde047" : "#ffffff"}
            transparent
            opacity={walked ? 0.95 : open ? 0.85 : 0.35}
            lineWidth={walked ? 2.4 : 1.6}
            dashed={!walked}
            dashSize={0.025}
            gapSize={0.02}
          />
        );
      })}
      {world.lands.map((island, i) => <Land key={`l${i}`} island={island} id={lands[i].id} state={lands[i].state} seed={i * 7 + 3} />)}
      {clouds.map((g, i) => (
        <mesh key={`c${i}`} geometry={g}>
          <meshBasicMaterial color="#ffffff" transparent opacity={0.55} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

export default function GlobeScene(props: GlobeSceneProps) {
  return (
    <Canvas
      orthographic
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      camera={{ position: [0, 0, 5], near: 0.1, far: 20 }}
      className="!absolute inset-0"
      aria-hidden
    >
      <FitCamera />
      <ambientLight intensity={0.9} />
      <directionalLight position={[-2.5, 3, 3]} intensity={2.6} />
      {/* ink outline around the planet */}
      <mesh scale={1.022}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshBasicMaterial color={INK} side={THREE.BackSide} />
      </mesh>
      <Planet {...props} />
    </Canvas>
  );
}
