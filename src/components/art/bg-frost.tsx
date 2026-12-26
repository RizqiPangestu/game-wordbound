// ACCENT: { bg: "#142a4a", accent: "#7fd3ff", text: "#e8f6ff", land: "#cfe6f7" }

/** Pine: [x, base y, height]. */
const PINES = [[22, 196, 58], [56, 198, 40], [128, 194, 46], [196, 198, 38], [376, 196, 52]];

/** Frostbite Peaks: aurora night sky, snowy mountains, an ice cave and snowy pines. */
export function FrostBackground() {
  return (
    <>
      <rect width="400" height="240" fill="#1d3766" />
      <rect y="70" width="400" height="80" fill="#2a4a80" />
      <rect y="120" width="400" height="80" fill="#3b5f96" />
      {[[30, 24], [96, 14], [168, 36], [236, 12], [312, 30], [376, 18], [140, 60], [356, 70]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={1.5} fill="#fff" opacity={0.8} />
      ))}
      {/* aurora */}
      <path d="M0 60 C60 30 110 70 170 44 C230 18 280 56 340 32 C370 22 390 30 400 26 L400 46 C380 50 360 44 340 54 C280 78 230 40 170 66 C110 92 60 52 0 82 Z" fill="#5ff2b4" opacity={0.3} />
      <path d="M0 40 C70 20 120 48 190 30 C250 14 300 40 400 16 L400 28 C300 54 250 30 190 46 C120 64 70 36 0 54 Z" fill="#8f7dff" opacity={0.25} />
      <circle cx="74" cy="44" r="16" fill="#f2f8ff" opacity={0.9} />
      <circle cx="68" cy="40" r="3.5" fill="#d6e4f2" />
      {/* far mountains */}
      <path d="M0 150 L60 80 L110 130 L170 62 L240 140 L300 76 L360 124 L400 96 L400 200 L0 200 Z" fill="#6f8fbf" />
      <path d="M60 80 L76 99 L68 96 L60 104 L52 96 L45 98 Z M170 62 L190 85 L180 82 L170 92 L160 82 L150 85 Z M300 76 L318 96 L308 93 L300 102 L292 93 L283 96 Z" fill="#eef4fa" />
      {/* near hills */}
      <path d="M0 176 C60 146 120 166 190 150 C250 138 310 160 400 144 L400 240 L0 240 Z" fill="#a9c4e2" />
      {/* ice cliff with cave */}
      <path d="M232 196 L240 132 L262 112 L300 106 L330 122 L344 150 L350 196 Z" fill="#8fb3d9" stroke="#5f84b0" strokeWidth={3} strokeLinejoin="round" />
      <path d="M262 112 L280 140 L300 106 Z M330 122 L320 150 L344 150 Z" fill="#b8d6f0" />
      <path d="M262 196 L262 168 C262 148 314 148 314 168 L314 196 Z" fill="#1b2f50" stroke="#5f84b0" strokeWidth={3} />
      <path d="M266 158 L270 170 L274 156 L279 168 L284 152 L289 166 L294 152 L299 168 L304 156 L308 170 L311 160" fill="#dff6ff" stroke="#5f84b0" strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx="288" cy="184" r="10" fill="#7fd3ff" opacity={0.25} />
      {/* snowy pines */}
      {PINES.map(([x, y, h]) => (
        <g key={x}>
          <rect x={x - 3} y={y - 10} width={6} height={10} fill="#5a3d28" />
          {[0, 1, 2].map((t) => {
            const w = h * (0.42 - t * 0.1);
            const top = y - 8 - h * (0.42 + t * 0.29);
            const bot = y - 8 - h * t * 0.29;
            return (
              <g key={t}>
                <path d={`M${x} ${top} L${x + w} ${bot} L${x - w} ${bot} Z`} fill={t === 1 ? "#2a5a5c" : "#2f6466"} />
                <path d={`M${x} ${top} L${x + w * 0.4} ${top + (bot - top) * 0.4} L${x} ${top + (bot - top) * 0.3} L${x - w * 0.4} ${top + (bot - top) * 0.4} Z`} fill="#eef4fa" />
              </g>
            );
          })}
        </g>
      ))}
      {/* snow ground */}
      <rect y="192" width="400" height="48" fill="#dfeaf6" />
      <path d="M0 192 C40 186 80 196 130 190 C180 184 220 196 270 190 C320 184 360 194 400 188 L400 200 L0 200 Z" fill="#f4f8fc" />
      {[[30, 218, 50], [150, 226, 70], [270, 214, 46], [350, 230, 40]].map(([x, y, w]) => (
        <path key={x} d={`M${x} ${y} q${w / 2} -6 ${w} 0`} stroke="#b9cde4" strokeWidth={3} strokeLinecap="round" fill="none" />
      ))}
      {/* falling snow */}
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={(i * 67) % 400} cy={(i * 43) % 186} r={i % 3 === 0 ? 2 : 1.3} fill="#fff" opacity={0.7} />
      ))}
    </>
  );
}
