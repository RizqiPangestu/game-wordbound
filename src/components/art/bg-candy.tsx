// ACCENT: { bg: "#3d1630", accent: "#ff8fc8", text: "#ffeef7", land: "#f7a3c8" }

const SWIRL = "M0 0 a3.5 3.5 0 0 1 7 0 a7 7 0 0 1 -14 0 a10.5 10.5 0 0 1 21 0 a14 14 0 0 1 -28 0";

/** Lollipop trees: x, y of the candy, stick length, candy colour, swirl colour. */
const LOLLIES: [number, number, number, string, string][] = [
  [34, 112, 46, "#ff6fae", "#fff"],
  [118, 128, 36, "#9b5de5", "#e8d6ff"],
  [292, 118, 44, "#ffd84a", "#ff8fc0"],
  [372, 104, 54, "#5ec8f0", "#fff"],
];

const GUMDROPS: [number, number, string][] = [
  [72, 150, "#8ee08a"],
  [168, 144, "#ffd84a"],
  [214, 142, "#ff6fae"],
  [336, 146, "#9b5de5"],
];

const SPRINKLES: [number, number, number, string][] = [
  [20, 214, 30, "#7fd0ff"],
  [62, 226, -40, "#ffe14d"],
  [104, 212, 60, "#8ee08a"],
  [150, 230, -20, "#fff"],
  [196, 218, 40, "#ff6fae"],
  [240, 232, -60, "#7fd0ff"],
  [282, 214, 20, "#ffe14d"],
  [326, 228, -30, "#8ee08a"],
  [368, 216, 50, "#ff6fae"],
  [388, 234, -10, "#fff"],
];

export function CandyBackground() {
  return (
    <>
      <rect width="400" height="240" fill="#ffb3d4" />
      <rect width="400" height="100" fill="#ffd1e6" />
      <circle cx="318" cy="48" r="24" fill="#fff4c9" opacity={0.9} />
      {/* cotton-candy clouds */}
      {[[50, 44], [190, 28], [250, 70]].map(([x, y]) => (
        <path
          key={x}
          d={`M${x} ${y} c-12 0 -12 -14 0 -14 c2 -10 18 -12 22 -4 c6 -8 22 -6 22 4 c12 0 12 14 0 14 z`}
          fill="#fff0f7"
          opacity={0.9}
        />
      ))}
      {/* far strawberry hills and near vanilla-frosting hills */}
      <path d="M0 140 C50 100 110 120 160 108 C220 94 280 120 330 100 C360 90 385 100 400 96 L400 240 L0 240 Z" fill="#f78fbd" />
      <path d="M0 162 C70 136 130 152 200 140 C270 128 330 150 400 136 L400 240 L0 240 Z" fill="#fff1f6" />
      {/* gumdrops on the frosting */}
      {GUMDROPS.map(([x, y, c]) => (
        <g key={x}>
          <path d={`M${x - 9} ${y} C${x - 9} ${y - 14} ${x + 9} ${y - 14} ${x + 9} ${y} Z`} fill={c} stroke="#b04a7d" strokeWidth={2} />
          <circle cx={x - 3} cy={y - 7} r={1.6} fill="#fff" opacity={0.7} />
        </g>
      ))}
      {/* lollipop trees */}
      {LOLLIES.map(([x, y, h, c, s]) => (
        <g key={x}>
          <path d={`M${x} ${y} L${x} ${y + h}`} stroke="#fff6e8" strokeWidth={6} strokeLinecap="round" />
          <path d={`M${x} ${y} L${x} ${y + h}`} stroke="#c9b496" strokeWidth={1.5} />
          <circle cx={x} cy={y} r={18} fill={c} stroke="#b04a7d" strokeWidth={2.5} />
          <path d={SWIRL} transform={`translate(${x + 1} ${y - 1}) scale(1.05)`} fill="none" stroke={s} strokeWidth={2.6} />
        </g>
      ))}
      {/* chocolate river */}
      <path d="M0 170 C60 164 120 176 200 168 C270 162 330 174 400 166 L400 190 L0 190 Z" fill="#7a3f24" />
      {[[30, 176, 40], [130, 180, 50], [240, 174, 44], [330, 179, 46]].map(([x, y, w]) => (
        <path key={x} d={`M${x} ${y} q${w / 4} -3 ${w / 2} 0 t${w / 2} 0`} stroke="#a8643c" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      ))}
      {/* cookie ground with a pink frosting edge */}
      <rect y="190" width="400" height="50" fill="#e3a265" />
      <path
        d="M0 188 L400 188 L400 196 C394 196 394 204 388 204 C382 204 382 196 372 196 L330 196 C324 196 324 206 316 206 C308 206 308 196 300 196 L250 196 C244 196 244 202 238 202 C232 202 232 196 226 196 L170 196 C164 196 164 207 156 207 C148 207 148 196 140 196 L90 196 C84 196 84 203 78 203 C72 203 72 196 66 196 L30 196 C24 196 24 205 18 205 C12 205 12 196 6 196 L0 196 Z"
        fill="#ff8fc0"
      />
      {SPRINKLES.map(([x, y, a, c]) => (
        <rect key={x} x={x - 4} y={y - 1.5} width={8} height={3} rx={1.5} fill={c} transform={`rotate(${a} ${x} ${y})`} />
      ))}
    </>
  );
}
