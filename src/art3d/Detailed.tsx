import { useThree } from "@react-three/fiber";
import { useContext, useLayoutEffect, useRef, type ReactNode } from "react";
import type * as THREE from "three";
import { InkWidth, Joining } from "./kit";
import { mergeShapes, type Merged } from "./merge";

/** Around a hero or pet: finer ink, as they have more small parts than the enemies, and few draws (merge.ts). */
export function Detailed({ children }: { children: ReactNode }) {
  const ink = useContext(InkWidth) * 0.8;
  const size = useThree((s) => s.size);
  const dpr = useThree((s) => s.viewport.dpr);
  const group = useRef<THREE.Group>(null);
  const merged = useRef<Merged | null>(null);
  useLayoutEffect(() => {
    if (!group.current) return;
    const m = mergeShapes(group.current);
    merged.current = m;
    return () => {
      merged.current = null;
      m.undo();
    };
  }, []);
  useLayoutEffect(() => merged.current?.setInk(ink, size.width * dpr, size.height * dpr), [ink, size, dpr]);
  return (
    <Joining.Provider value={true}>
      <group ref={group}>{children}</group>
    </Joining.Provider>
  );
}
