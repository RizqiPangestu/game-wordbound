// ACCENT: { bg: "#3a1410", accent: "#ff7a2e", text: "#fff0e4", land: "#c2452a" }

/** Ash clouds: [x, y, scale]. */
const ASH_CLOUDS = [[150, 34, 1.2], [250, 22, 1], [40, 56, 0.8], [330, 60, 0.9]];
/** Basalt rocks on the field: [x, y, size]. */
const ROCKS = [[28, 192, 16], [118, 184, 10], [300, 186, 12], [372, 194, 18]];

/** Cinder Caldera: red-orange sky, smoking volcano with lava flows, a lava river and black basalt ground. */
export function VolcanoBackground() {
  return (
    <>
      <rect width="400" height="240" fill="#5a1f1a" />
      <rect y="50" width="400" height="80" fill="#8a2e1e" />
      <rect y="100" width="400" height="80" fill="#c24a24" />
      <rect y="140" width="400" height="40" fill="#e0682c" />
      {/* ash plume and clouds */}
      <path d="M232 74 C218 60 224 44 238 42 C236 28 256 22 264 34 C272 22 292 28 288 42 C302 44 304 62 290 70 Z" fill="#4a3a3a" opacity={0.85} />
      {ASH_CLOUDS.map(([x, y, s]) => (
        <path
          key={x}
          transform={`translate(${x} ${y}) scale(${s})`}
          d="M0 0 c6 -12 24 -14 32 -4 c10 -12 32 -10 38 4 c12 -2 20 6 16 12 l-90 0 c-8 -2 -6 -12 4 -12 z"
          fill="#6b4a44"
          opacity={0.7}
        />
      ))}
      {/* far ridge */}
      <path d="M0 150 L40 128 L80 140 L130 118 L170 136 L200 130 L400 140 L400 200 L0 200 Z" fill="#6a2a22" />
      {/* volcano */}
      <path d="M150 176 L232 84 L292 84 L380 176 Z" fill="#3a2228" />
      <path d="M262 84 L292 84 L380 176 L320 176 Z" fill="#2c1a20" />
      <path d="M232 84 C244 90 280 90 292 84 C282 78 242 78 232 84 Z" fill="#ffb02e" />
      <ellipse cx="262" cy="80" rx="30" ry="10" fill="#ffd23a" opacity={0.25} />
      <path d="M248 86 C246 104 236 112 238 128 C240 142 226 152 222 176 L234 176 C238 156 250 146 248 128 C246 112 256 104 254 86 Z" fill="#ff6a1a" />
      <path d="M272 86 C276 102 286 110 284 124 C282 136 292 146 296 162 L304 162 C300 144 292 134 294 122 C296 108 284 100 280 86 Z" fill="#ff6a1a" />
      <path d="M250 90 C248 104 242 112 243 126" stroke="#ffd23a" strokeWidth={2} fill="none" strokeLinecap="round" />
      {/* lava fountains */}
      {[[244, 70, 4], [262, 60, 5], [282, 68, 3.5], [254, 52, 2.5], [274, 48, 3]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={r > 3.5 ? "#ff6a1a" : "#ffd23a"} />
      ))}
      {/* near hill and lava river */}
      <path d="M0 168 C60 150 120 164 180 156 C240 150 300 166 400 158 L400 240 L0 240 Z" fill="#4a2a2c" />
      <path d="M0 178 C70 170 120 184 200 176 C270 170 330 182 400 174 L400 186 C330 194 270 182 200 188 C120 196 70 182 0 190 Z" fill="#ff6a1a" />
      <path d="M20 182 C60 178 90 186 130 184 M220 180 C260 176 300 184 340 180" stroke="#ffd23a" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      {/* basalt ground */}
      <rect y="194" width="400" height="46" fill="#2b2226" />
      <path d="M0 194 C50 190 100 198 160 194 C220 190 280 198 340 193 C370 191 390 194 400 193 L400 202 L0 202 Z" fill="#3a2e33" />
      {[0, 64, 132, 206, 268, 338].map((x, i) => (
        <path key={x} d={`M${x + 10} ${206 + (i % 2) * 8} l14 6 l-4 10 l16 4`} stroke="#ff6a1a" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
      ))}
      {ROCKS.map(([x, y, s]) => (
        <path
          key={x}
          d={`M${x - s} ${y + s * 0.5} L${x - s * 0.7} ${y - s * 0.4} L${x} ${y - s * 0.8} L${x + s * 0.8} ${y - s * 0.3} L${x + s} ${y + s * 0.5} Z`}
          fill="#1d1619"
          stroke="#120c0e"
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
      ))}
      {/* embers */}
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={(i * 67 + 13) % 400} cy={(i * 41 + 20) % 170} r={1 + (i % 3) * 0.5} fill="#ffb02e" opacity={0.7} />
      ))}
    </>
  );
}
