import { publicAsset } from "../../lib/config";
import rendered from "./rendered.json";

/**
 * Pictures rendered from the 3D models (src/art3d, `npm run art`). rendered.json lists the ones that exist, so a
 * character without a picture yet keeps its 2D drawing.
 */

interface RenderedArt {
  shadow: number;
  floating: boolean;
}

const RENDERED = rendered as Record<string, RenderedArt>;

/** The picture for a model file such as "hero/pip", or null if it hasn't been rendered. */
export function renderedArt(file: string): (RenderedArt & { src: string }) | null {
  const art = RENDERED[file];
  return art ? { ...art, src: publicAsset(`art/${file}.webp`) } : null;
}

/**
 * A character picture in the same 120 × 120 box as the 2D drawings: shadow on the ground line (y = 114), and the
 * body in `wb-body`, so the idle bob, hover and battle animations work as before.
 */
export function Sprite({ src, shadow, floating }: { src: string; shadow: number; floating: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible" aria-hidden>
      <ellipse cx={60} cy={114} rx={shadow} ry={shadow * 0.17} fill="#000" opacity={floating ? 0.12 : 0.25} className={floating ? "wb-shadow-float" : undefined} />
      <g className="wb-body">
        <image href={src} x={0} y={0} width={120} height={120} />
      </g>
    </svg>
  );
}
