import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { Puppet } from "../../art3d/puppets";
import type { ActorAnim } from "../../lib/combat";
import { renderedArt } from "../art/Sprite";

/** The one-shot animation an actor plays; a new `id` plays it (again). */
export interface ActorMotionState {
  name: ActorAnim | "die" | "enter" | null;
  id: number;
}

/**
 * Plays the `wb-anim-…` class for each new animation. It restarts the class instead of remounting its children, so a
 * live 3D character inside carries on.
 */
export function ActorMotion({ anim, children }: { anim: ActorMotionState; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { name, id } = anim;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.className = "";
    if (!name) return;
    // Reading the layout makes the browser see the class go, so the animation starts from the beginning.
    void el.offsetWidth;
    el.className = `wb-anim-${name}`;
  }, [name, id]);
  return <div ref={ref}>{children}</div>;
}

let webgl: boolean | null = null;
function canDraw3d(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  webgl ??= typeof WebGL2RenderingContext !== "undefined";
  return webgl;
}

/**
 * A character in a fight, moving in live 3D: `file` is its model ("hero/pip", see art3d/registry.tsx). `children` is
 * its picture, which shows until the 3D is ready, and stays if the character has no 3D model, the device can't draw
 * it or the player asked for less motion.
 */
export function LiveActor({ file, anim, walking = false, still = false, children }: { file: string; anim: ActorMotionState; walking?: boolean; still?: boolean; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [puppet, setPuppet] = useState<Puppet | null>(null);
  const [live, setLive] = useState(false);
  const has3d = !!renderedArt(file);

  useEffect(() => {
    if (!has3d || !canDraw3d()) return;
    let gone = false;
    let mine: Puppet | null = null;
    import("../../art3d/puppets").then(
      ({ addPuppet }) => {
        if (gone || !canvas.current) return;
        mine = addPuppet(file, canvas.current, { onLive: () => setLive(true), onFail: () => setLive(false) });
        setPuppet(mine);
      },
      () => {},
    );
    return () => {
      gone = true;
      mine?.remove();
      setPuppet(null);
      setLive(false);
    };
  }, [file, has3d]);

  useEffect(() => puppet?.setWalking(walking), [puppet, walking]);
  useEffect(() => puppet?.setStill(still), [puppet, still]);
  const { name, id } = anim;
  useEffect(() => {
    if (name) puppet?.play(name);
  }, [puppet, name, id]);

  return (
    <div className={live ? "wb-live relative" : "relative"}>
      {children}
      {has3d && <canvas ref={canvas} className="wb-live-canvas" aria-hidden />}
    </div>
  );
}
