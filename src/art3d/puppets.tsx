import { createRoot, extend, useThree } from "@react-three/fiber";
import { Component, useLayoutEffect, useSyncExternalStore, type ReactNode } from "react";
import * as THREE from "three";
import { InkWidth, Joint } from "./kit";
import { applyPose, clipFor, isLeftHanded, rigOf, type Clip, type Rig } from "./motion";
import { modelFor, type ArtModel } from "./registry";
import { CHARACTER_CAMERA, FitCharacter, Lights } from "./Stage";

/**
 * Live 3D characters for the fights. One hidden WebGL canvas draws them all, one after the other, and each picture
 * is copied to the character's own plain canvas in the page. So a fight costs a single small 3D context however many
 * characters are in it, and CSS can still move, tint and stack them like the pictures they replace.
 *
 * Loaded lazily (LiveActor.tsx), after the pictures are on screen. If the device can't keep up, everyone goes back to
 * the pictures.
 */

/** Room around the 512 × 512 picture's square, as a share of it, for swords and tongues that reach out. */
const MARGIN = 0.35;
const VIEW = 1 + MARGIN * 2;
/** Size of the drawing in pixels, margins included. */
const SIZE = 640;
/** Standing still needs few frames; a sword swing needs all of them. */
const IDLE_FRAME_MS = 1000 / 30;
const ACTIVE_FRAME_MS = 1000 / 60;
/** With frames this far apart (a running average) the device is too slow for this. */
const TOO_SLOW_MS = 70;
/** A character that leaves is kept this long: the hero of the next fight is usually the same one. */
const KEEP_MS = 4000;

export interface PuppetCallbacks {
  /** The first frame is on the canvas. */
  onLive: () => void;
  /** It won't be drawn any more; show the picture. */
  onFail: () => void;
}

interface Entry {
  id: number;
  model: ArtModel;
  target: CanvasRenderingContext2D | null;
  callbacks: PuppetCallbacks | null;
  live: boolean;
  group: THREE.Group | null;
  rig: Rig | null;
  /** Called once the model is scaled and placed. The same function every time, or the model would be fitted again. */
  fitted: () => void;
  walking: boolean;
  walk: number;
  still: boolean;
  time: number;
  action: { clip: Clip; start: number } | null;
  /** When to forget it, once it has left. */
  dropAt: number;
}

export interface Puppet {
  play: (anim: string) => void;
  setWalking: (walking: boolean) => void;
  /** Stops the idle movement (frozen solid). Reactions still play. */
  setStill: (still: boolean) => void;
  remove: () => void;
}

let entries: Entry[] = [];
const listeners = new Set<() => void>();
let nextId = 1;
let broken = false;
let three: { gl: THREE.WebGLRenderer; scene: THREE.Scene; camera: THREE.PerspectiveCamera } | null = null;
let starting = false;
let raf = 0;

function setEntries(next: Entry[]) {
  entries = next;
  listeners.forEach((l) => l());
}

function giveUp() {
  if (broken) return;
  broken = true;
  cancelAnimationFrame(raf);
  raf = 0;
  const all = entries;
  setEntries([]);
  all.forEach((e) => e.callbacks?.onFail());
}

/** A model that throws takes only itself out. */
class Guard extends Component<{ entry: Entry; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.entry.callbacks?.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Grab() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => {
    // The models are fitted with the picture's own camera; this copy sees the same picture with a margin around it.
    const wide = (camera as THREE.PerspectiveCamera).clone();
    three = { gl, scene, camera: wide };
    // Each character is updated just before it is drawn, instead of all of them every time.
    scene.updateMatrixWorld();
    scene.matrixWorldAutoUpdate = false;
    return () => {
      three = null;
    };
  }, [gl, scene, camera]);
  return null;
}

function Puppets() {
  const list = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => entries,
  );
  return (
    // The ink is 8 pixels wide on a 512-pixel picture.
    <InkWidth.Provider value={(8 / 512) * (SIZE / VIEW)}>
      <Grab />
      <Lights />
      {list.map((e) => (
        <group
          key={e.id}
          visible={false}
          ref={(g) => {
            e.group = g;
          }}
        >
          <Guard entry={e}>
            <FitCharacter
              facing={e.model.kind === "enemy" ? -1 : 1}
              floating={!!e.model.floating}
              onReady={e.fitted}
            >
              <Joint name="root">{e.model.model()}</Joint>
            </FitCharacter>
          </Guard>
        </group>
      ))}
    </InkWidth.Provider>
  );
}

async function start() {
  if (starting) return;
  starting = true;
  try {
    extend(THREE as unknown as Parameters<typeof extend>[0]);
    const canvas = document.createElement("canvas");
    canvas.addEventListener("webglcontextlost", giveUp);
    const root = createRoot(canvas);
    await root.configure({
      frameloop: "never",
      flat: true,
      dpr: 1,
      size: { width: SIZE, height: SIZE, top: 0, left: 0 },
      gl: { alpha: true, antialias: true, powerPreference: "low-power" },
      camera: { fov: 24 },
    });
    root.render(<Puppets />);
  } catch {
    giveUp();
  }
}

let lastFrame = 0;
let lastTick = 0;
let gap = 16;

function draw(e: Entry, ms: number, now: number) {
  if (!three || !e.rig || !e.group || !e.target) return;
  if (!e.still) e.time += ms / 1000;
  e.walk = Math.min(1, Math.max(0, e.walk + (e.walking ? ms : -ms) / 180));
  const at = e.action ? now - e.action.start : 0;
  if (e.action && at >= e.action.clip.ms && !e.action.clip.hold) e.action = null;
  applyPose(e.rig, {
    time: e.time,
    walk: e.walk,
    facing: e.model.kind === "enemy" ? -1 : 1,
    floating: e.model.floating,
    seed: e.id,
    mirror: isLeftHanded(e.model.file),
    action: e.action && { clip: e.action.clip, ms: Math.max(0, at) },
  });
  const { gl, scene, camera } = three;
  e.group.visible = true;
  e.group.updateMatrixWorld();
  gl.render(scene, camera);
  e.group.visible = false;
  e.target.clearRect(0, 0, SIZE, SIZE);
  e.target.drawImage(gl.domElement, 0, 0);
  if (!e.live) {
    e.live = true;
    e.callbacks?.onLive();
  }
}

function frame(now: number) {
  raf = 0;
  const kept = entries.filter((e) => e.callbacks || now < e.dropAt);
  if (kept.length !== entries.length) setEntries(kept);
  if (!entries.length) {
    lastTick = 0;
    return;
  }
  // A long gap is a hidden tab or a screen being built, not a slow device.
  const since = now - lastTick;
  if (lastTick && since < 400 && three) gap += (since - gap) * 0.03;
  lastTick = now;
  if (gap > TOO_SLOW_MS) {
    giveUp();
    return;
  }
  raf = requestAnimationFrame(frame);
  if (!three) return;
  const active = entries.some((e) => e.action || e.walk > 0 || e.walking);
  const elapsed = now - lastFrame;
  if (elapsed < (active ? ACTIVE_FRAME_MS : IDLE_FRAME_MS) - 4) return;
  lastFrame = now;
  try {
    // Set here, not when the scene is made: fitting a model moves the shared camera into place first.
    const { camera } = three;
    if (!camera.view && entries.some((e) => e.rig)) aim(camera);
    for (const e of entries) draw(e, Math.min(elapsed, 100), now);
  } catch {
    giveUp();
  }
}

/** Points the camera like the pictures' camera, but with the margin around the view. */
function aim(camera: THREE.PerspectiveCamera) {
  camera.position.set(...CHARACTER_CAMERA.position);
  camera.lookAt(...CHARACTER_CAMERA.target);
  camera.fov = CHARACTER_CAMERA.fov;
  camera.aspect = 1;
  camera.setViewOffset(1, 1, -MARGIN, -MARGIN, VIEW, VIEW);
  camera.updateMatrixWorld();
}

/**
 * Starts drawing a character on `canvas`, which must be laid out `MARGIN` bigger than the picture on every side
 * (`wb-live-canvas` in wordbound.css). Returns null if it has no 3D model or 3D doesn't work here.
 */
export function addPuppet(file: string, canvas: HTMLCanvasElement, callbacks: PuppetCallbacks): Puppet | null {
  const model = modelFor(file);
  if (broken || !model || model.kind === "land") return null;
  canvas.width = SIZE;
  canvas.height = SIZE;
  const target = canvas.getContext("2d");
  if (!target) return null;
  let e: Entry | undefined = entries.find((x) => !x.callbacks && x.model === model);
  if (e) {
    Object.assign(e, { target, callbacks, live: false, action: null, walking: false, walk: 0, still: false });
  } else {
    const made: Entry = {
      id: nextId++, model, target, callbacks, live: false, group: null, rig: null, walking: false, walk: 0, still: false, time: 0, action: null, dropAt: 0,
      fitted: () => {
        if (!made.group) return;
        made.rig = rigOf(made.group);
        // Only joints move from now on; everything else keeps its place in its joint.
        made.group.updateMatrixWorld(true);
        made.group.traverse((o) => {
          o.matrixAutoUpdate = !!o.userData.joint;
        });
      },
    };
    e = made;
    setEntries([...entries, made]);
  }
  const entry = e;
  void start();
  if (!raf) raf = requestAnimationFrame(frame);
  return {
    play: (anim) => {
      const clip = clipFor(file, anim);
      if (clip) entry.action = { clip, start: performance.now() };
    },
    setWalking: (walking) => {
      entry.walking = walking;
    },
    setStill: (still) => {
      entry.still = still;
    },
    remove: () => {
      if (entry.callbacks !== callbacks) return;
      entry.callbacks = null;
      entry.target = null;
      entry.dropAt = performance.now() + KEEP_MS;
    },
  };
}
