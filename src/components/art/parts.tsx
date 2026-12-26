import type { ReactNode } from "react";

export const INK = "#2b1d14";

/** Shared outline style: thick dark strokes give every character the same cartoon look. */
export const ink = {
  stroke: INK,
  strokeWidth: 3,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

interface EyeProps {
  x: number;
  y: number;
  r?: number;
  /** -1 looks left, 1 looks right. */
  look?: number;
  angry?: boolean;
  /** Replaces the white sclera with a glowing iris. */
  glow?: string;
}

export function Eye({ x, y, r = 6, look = -1, angry = false, glow }: EyeProps) {
  if (glow) {
    return (
      <g>
        <circle cx={x} cy={y} r={r} fill={glow} stroke={INK} strokeWidth={2.5} />
        <circle cx={x + look * r * 0.25} cy={y} r={r * 0.35} fill="#fff" opacity={0.9} />
        {angry && <path d={`M${x - r * 1.2} ${y - r * 1.5} L${x + r * 1.2} ${y - r * (look < 0 ? 0.9 : 1.9)}`} {...ink} strokeWidth={3} />}
      </g>
    );
  }
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={2.5} />
      <circle cx={x + look * r * 0.3} cy={y + r * 0.1} r={r * 0.52} fill={INK} />
      <circle cx={x + look * r * 0.3 - r * 0.2} cy={y - r * 0.18} r={r * 0.17} fill="#fff" />
      {angry && (
        <path
          d={
            look < 0
              ? `M${x - r * 1.1} ${y - r * 1.7} L${x + r * 1.1} ${y - r * 1.1}`
              : `M${x - r * 1.1} ${y - r * 1.1} L${x + r * 1.1} ${y - r * 1.7}`
          }
          {...ink}
          strokeWidth={3}
        />
      )}
    </g>
  );
}

export function CharacterSvg({
  children,
  shadow = 34,
  floating = false,
  view = 120,
}: {
  children: ReactNode;
  shadow?: number;
  floating?: boolean;
  view?: number;
}) {
  const ground = view - 6;
  return (
    <svg viewBox={`0 0 ${view} ${view}`} className="h-full w-full overflow-visible" aria-hidden>
      <ellipse
        cx={view / 2}
        cy={ground}
        rx={shadow}
        ry={shadow * 0.17}
        fill="#000"
        opacity={floating ? 0.12 : 0.25}
        className={floating ? "wb-shadow-float" : undefined}
      />
      <g className="wb-body">{children}</g>
    </svg>
  );
}
