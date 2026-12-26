import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";
import type { ArtKind } from "./registry";

/**
 * How every model is photographed: a soft three-quarter view from a little above, with toon light from the
 * top left. Characters are fitted into a square picture with their feet on the ground line, which is where the
 * game draws their shadow (y = 114 of 120, see `Sprite`).
 */

/** Picture sizes in pixels. Lands match the 400 × 240 scene box. */
export const PICTURE: Record<ArtKind, [number, number]> = {
  hero: [512, 512],
  pet: [512, 512],
  enemy: [512, 512],
  portrait: [512, 512],
  land: [1200, 720],
};

/** Characters turn this far (radians) towards the other side of the battle. */
const TURN = 0.62;
/** The picture's ground line, as a share of its height from the top (114 / 120). */
const GROUND = 114 / 120;
/** Most of the picture a character may fill. */
const FILL = { height: 0.86, width: 0.94 };
/** Floating characters hover this share of the picture above the ground line. */
const HOVER = 0.1;
/** Our own hovering pet keeps its horns in the picture. */
const HOVER_FILL = 0.8;
/** Less in portraits, which nothing bobs up and down, so the whole character stays in the picture. */
const PORTRAIT_HOVER = 0.03;


/** Camera for characters: a little above, looking slightly down. */
export const CHARACTER_CAMERA = { fov: 24, position: [0, 2.2, 10] as [number, number, number], target: [0, 0.95, 0] as [number, number, number] };

export function Lights() {
  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[-3, 5, 6]} intensity={1.5} />
      <directionalLight position={[4, 2, -3]} intensity={0.35} />
    </>
  );
}

/**
 * Turns (`facing`: 1 right, -1 left, 0 straight at the player, or in between), scales and places a character so it fills the picture and stands on the ground line. Works in screen
 * space: it measures the model where the camera sees it, so tall, wide and deep models all fit the same way.
 */
export function FitCharacter({ children, facing, floating, hover = HOVER, onReady }: { children: ReactNode; facing: number; hover?: number; floating: boolean; onReady?: () => void }) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);

  useLayoutEffect(() => {
    const g = outer.current;
    const m = inner.current;
    if (!g || !m) return;
    camera.position.set(...CHARACTER_CAMERA.position);
    camera.lookAt(...CHARACTER_CAMERA.target);
    camera.updateMatrixWorld();
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = CHARACTER_CAMERA.fov;
      camera.updateProjectionMatrix();
    }

    // Projects every point of the model to the picture and measures what the camera really sees
    // (as shares of the picture, from the top left).
    const measure = () => {
      g.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(m);
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      const v = new THREE.Vector3();
      m.traverse((o) => {
        if (!(o instanceof THREE.Mesh) || !(o.material instanceof THREE.MeshToonMaterial || o.material instanceof THREE.MeshBasicMaterial)) return;
        const pos = o.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld).project(camera);
          minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x);
          minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
        }
      });
      return { width: (maxX - minX) / 2, height: (maxY - minY) / 2, centerX: (minX + maxX) / 2, bottom: (1 - minY) / 2, box };
    };

    g.rotation.set(0, facing * TURN, 0);
    g.scale.setScalar(1);
    g.position.set(0, 0, 0);
    const first = measure();
    const scale = Math.min((floating && facing > 0 ? HOVER_FILL : FILL.height) / first.height, FILL.width / first.width);
    g.scale.setScalar(scale);
    // Stand on the floor at the origin, then move so the feet meet the ground line in the picture.
    const placed = measure();
    g.position.y -= placed.box.min.y;
    const want = GROUND - (floating ? hover : 0);
    // Moving the model moves its picture almost linearly: measure how much, then move it into place. Twice,
    // for the small error the perspective leaves.
    for (let i = 0; i < 2; i++) {
      const y0 = measure().bottom;
      g.position.y += 0.1;
      const y1 = measure().bottom;
      g.position.y += (want - y1) / ((y1 - y0) / 0.1);
      const x0 = measure().centerX;
      g.position.x += 0.1;
      const x1 = measure().centerX;
      g.position.x -= x1 / ((x1 - x0) / 0.1);
    }
    invalidate();
    // Two frames, so the picture on the canvas is the fitted one.
    requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
  }, [camera, facing, floating, hover, invalidate, onReady]);

  return (
    <group ref={outer}>
      <group ref={inner}>
        {children}
      </group>
    </group>
  );
}

/** Lands are scenes with their own layout: the camera looks along the road at eye height. */
function LandCamera() {
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => {
    camera.position.set(0, 1.5, 9);
    camera.lookAt(0, 1.9, 0);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = 34;
      camera.updateProjectionMatrix();
    }
  }, [camera]);
  return null;
}

export function ArtStage({ kind, floating = false, turn = 0, children, onReady }: { kind: ArtKind; floating?: boolean; turn?: number; children: ReactNode; onReady?: () => void }) {
  if (kind === "land") {
    return (
      <>
        <LandCamera />
        <Lights />
        <ReadyAfterFrames onReady={onReady} />
        {children}
      </>
    );
  }
  return (
    <>
      <Lights />
      <FitCharacter facing={kind === "portrait" ? turn : kind === "enemy" ? -1 : 1} floating={floating} hover={kind === "portrait" ? PORTRAIT_HOVER : HOVER} onReady={onReady}>
        {children}
      </FitCharacter>
    </>
  );
}

function ReadyAfterFrames({ onReady }: { onReady?: () => void }) {
  useLayoutEffect(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
  }, [onReady]);
  return null;
}
