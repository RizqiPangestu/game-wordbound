// ACCENT: { bg: "#1e2440", accent: "#ffe14d", text: "#eef2ff", land: "#b9c3e6" }

const ISLANDS = [
  [52, 122, 34, 40],
  [168, 92, 22, 28],
  [300, 132, 62, 52],
  [372, 84, 20, 26],
];

const ROCKS = [
  [118, 60, 6],
  [228, 46, 5],
  [240, 150, 7],
  [16, 70, 4],
  [350, 40, 4],
];

const CLOUDS = [
  [-10, 36, 1.3],
  [130, 20, 1],
  [250, 14, 1.4],
  [330, 52, 0.9],
];

function island(x: number, y: number, w: number, h: number) {
  return `M${x - w} ${y} L${x + w} ${y} L${x + w * 0.6} ${y + h * 0.45} L${x + w * 0.2} ${y + h * 0.7} L${x} ${y + h} L${x - w * 0.3} ${y + h * 0.6} L${x - w * 0.7} ${y + h * 0.4} Z`;
}

/** Stormspire Skies: a marble sky-temple on floating islands under a thundering sky. */
export function SkyBackground() {
  return (
    <>
      <rect width="400" height="240" fill="#3b4566" />
      <rect y="60" width="400" height="80" fill="#4b5781" />
      <rect y="120" width="400" height="80" fill="#6a77a3" />
      {/* storm clouds */}
      {CLOUDS.map(([x, y, s]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M0 20 c4 -14 22 -18 32 -8 c8 -14 32 -14 40 0 c12 -6 28 2 26 14 c8 2 8 12 -2 12 l-92 0 c-10 0 -12 -14 -4 -18 z"
          fill="#2c3452"
          opacity={0.85}
        />
      ))}
      {/* distant lightning */}
      <path d="M112 0 L100 34 L110 34 L94 74" fill="none" stroke="#fff6a0" strokeWidth={8} strokeLinejoin="round" opacity={0.2} />
      <path d="M112 0 L100 34 L110 34 L94 74" fill="none" stroke="#fff6a0" strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M286 6 L278 28 L286 28 L276 50" fill="none" stroke="#fff6a0" strokeWidth={2} strokeLinejoin="round" opacity={0.7} />
      {/* low cloud sea */}
      <path d="M0 160 c20 -16 44 -16 60 -4 c16 -16 46 -16 60 0 c16 -14 44 -14 58 2 c18 -14 46 -12 58 4 c18 -12 44 -10 56 4 c16 -12 40 -10 52 2 c20 -10 40 -6 56 4 L400 240 L0 240 Z" fill="#8f9bc4" />
      {/* floating islands */}
      {ISLANDS.map(([x, y, w, h]) => (
        <g key={x}>
          <path d={island(x, y, w, h)} fill="#565073" />
          <path d={`M${x - w * 0.2} ${y} L${x + w * 0.6} ${y + h * 0.45} L${x + w * 0.2} ${y + h * 0.7} L${x} ${y + h} Z`} fill="#463f60" />
          <rect x={x - w} y={y - 4} width={w * 2} height={6} rx={2} fill="#e9e6f0" />
        </g>
      ))}
      {ROCKS.map(([x, y, r]) => (
        <path key={x} d={`M${x - r} ${y} L${x + r} ${y} L${x + r * 0.3} ${y + r * 1.4} Z`} fill="#565073" />
      ))}
      {/* sky temple */}
      <g transform="translate(300 128)" stroke="#8a86a0" strokeWidth={2}>
        <path d="M-40 -46 L0 -66 L40 -46 Z" fill="#f3f1f8" />
        <rect x="-38" y="-46" width="76" height="6" fill="#dcd8e8" />
        {[-32, -16, 0, 16].map((x) => (
          <rect key={x} x={x + 3} y={-40} width={8} height={36} fill="#f3f1f8" />
        ))}
        <rect x="-42" y="-6" width="84" height="6" fill="#dcd8e8" />
        <circle cx="0" cy="-54" r="4" fill="#ffe14d" stroke="none" />
      </g>
      {/* broken pillar on the left isle */}
      <g stroke="#8a86a0" strokeWidth={2}>
        <rect x="44" y="98" width="12" height="22" fill="#f3f1f8" />
        <path d="M44 98 L48 92 L52 96 L56 90 L56 98 Z" fill="#f3f1f8" />
      </g>
      {/* wind streaks */}
      {[[20, 104, 60], [150, 128, 70], [230, 70, 50], [330, 172, 56], [60, 172, 44]].map(([x, y, w]) => (
        <path key={x} d={`M${x} ${y} c${w * 0.4} -6 ${w * 0.7} 4 ${w} -2 c6 -2 6 -10 0 -10`} fill="none" stroke="#e8eeff" strokeWidth={2.5} strokeLinecap="round" opacity={0.55} />
      ))}
      {/* marble platform */}
      <rect y="192" width="400" height="48" fill="#e9e6f0" />
      {[0, 64, 128, 192, 256, 320, 384].map((x) => (
        <path key={x} d={`M${x} 196 L${x - 10} 240`} stroke="#cfcadf" strokeWidth={2} />
      ))}
      <path d="M30 214 c16 4 22 -4 38 2 M210 224 c14 -6 26 2 40 -4 M330 208 c10 4 18 0 26 4" fill="none" stroke="#c4bfd6" strokeWidth={1.5} />
      <rect y="188" width="400" height="8" fill="#f6f4fa" />
      <path d="M0 196 L400 196" stroke="#a8a2bf" strokeWidth={3} />
    </>
  );
}
