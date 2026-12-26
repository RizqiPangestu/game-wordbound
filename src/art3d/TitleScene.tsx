import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { HEROES } from "../lib/heroes";
import type { HeroId } from "../lib/types";
import { InkWidth, Joint } from "./kit";
import { JungleLand } from "./lands/jungle";
import { HERO_MODELS } from "./models/heroes";
import { PET_MODELS } from "./models/pets";
import { applyPose, rigOf, type Rig } from "./motion";
import { Lights } from "./Stage";

/**
 * The title screen's picture, live: the hero and the three pets on the jungle road. They breathe and bob, and
 * the camera drifts a little after the pointer, so the scene shows its depth. Loaded lazily; the title shows
 * the pre-rendered pictures until it is ready (or if WebGL is missing).
 */

const reducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The land pictures are drawn with 8 px ink lines at 1200 px wide; live canvases keep the same proportion. */
function Ink({ children }: { children: ReactNode }) {
  const width = useThree((s) => s.size.width * s.viewport.dpr);
  return <InkWidth.Provider value={Math.max(2, (8 * width) / 1200)}>{children}</InkWidth.Provider>;
}

/** The road camera of the land pictures, nudged by the pointer and a slow sway. */
function Camera({ still }: { still: boolean }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const look = useMemo(() => new THREE.Vector3(0, 1.9, 0), []);
  useLayoutEffect(() => {
    camera.fov = 34;
    camera.position.set(0, 1.5, 9);
    camera.lookAt(look);
    camera.updateProjectionMatrix();
  }, [camera, look]);
  useFrame(({ pointer, clock }, dt) => {
    if (still) return;
    const t = clock.elapsedTime;
    const x = pointer.x * 0.6 + Math.sin(t * 0.2) * 0.25;
    const y = 1.5 + pointer.y * 0.25;
    const k = 1 - Math.exp(-dt * 3);
    camera.position.x += (x - camera.position.x) * k;
    camera.position.y += (y - camera.position.y) * k;
    camera.lookAt(look);
  });
  return null;
}

/**
 * Scales a model to `height` world units, stands it on the ground at `p` and turns it towards the right, like
 * the pictures. It breathes, blinks and looks around (the idle loop in motion.ts) unless `still`.
 */
function Actor({ p, height, children, still, seed, floating }: { p: [number, number, number]; height: number; children: ReactNode; still: boolean; seed: number; floating?: boolean }) {
  const place = useRef<THREE.Group>(null);
  const rig = useRef<Rig | null>(null);
  const invalidate = useThree((s) => s.invalidate);
  useLayoutEffect(() => {
    const g = place.current;
    if (!g) return;
    g.scale.setScalar(1);
    g.position.set(0, 0, 0);
    g.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(g);
    const s = height / Math.max(box.max.y - box.min.y, 1e-3);
    g.scale.setScalar(s);
    g.position.set(p[0], p[1] - box.min.y * s, p[2]);
    invalidate();
  }, [height, p, invalidate]);
  useFrame(({ clock }) => {
    if (still || !place.current) return;
    rig.current ??= rigOf(place.current);
    applyPose(rig.current, { time: clock.elapsedTime, walk: 0, facing: 1, floating, seed });
  });
  return (
    <>
      {/* a soft shadow on the road, like the one the game draws under the pictures */}
      <mesh position={[p[0], 0.02, p[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[height * 0.42, height * 0.2, 1]}>
        <circleGeometry args={[1, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.18} depthWrite={false} />
      </mesh>
      <group ref={place}>
        <group rotation={[0, 0.55, 0]}>
          <Joint name="root">{children}</Joint>
        </group>
      </group>
    </>
  );
}

// Fixed spots on the road; arrays are module-level so Actor's layout effect does not rerun every render.
const SPOTS = {
  hero: [-2.25, 0, 1.4] as [number, number, number],
  sparky: [-0.35, 0, 1.2] as [number, number, number],
  pocket: [1.1, 0, 1.5] as [number, number, number],
  bloom: [2.5, 0, 1.3] as [number, number, number],
};

export default function TitleScene({ hero, onReady }: { hero: HeroId; onReady?: () => void }) {
  const still = reducedMotion();
  const Hero = HERO_MODELS[hero];
  // Making a character takes a moment on a slow phone, so they come in one by one, behind the still picture.
  const [here, setHere] = useState(1);
  useEffect(() => {
    if (here < 4) {
      const next = setTimeout(() => setHere(here + 1), 30);
      return () => clearTimeout(next);
    }
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
    return () => cancelAnimationFrame(frame);
  }, [here, onReady]);
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      frameloop={still ? "demand" : "always"}
      gl={{ antialias: true, powerPreference: "low-power" }}
    >
      <Ink>
        <Camera still={still} />
        <Lights />
        <JungleLand />
        <Actor p={SPOTS.hero} height={2.25} still={still} seed={0}>
          <Hero accent={HEROES[hero].color} />
        </Actor>
        {here > 1 && (
          <Actor p={SPOTS.sparky} height={0.95} still={still} seed={1} floating>
            <PET_MODELS.sparky />
          </Actor>
        )}
        {here > 2 && (
          <Actor p={SPOTS.pocket} height={1.0} still={still} seed={2}>
            <PET_MODELS.pocket />
          </Actor>
        )}
        {here > 3 && (
          <Actor p={SPOTS.bloom} height={0.8} still={still} seed={3}>
            <PET_MODELS.bloom />
          </Actor>
        )}
      </Ink>
    </Canvas>
  );
}
