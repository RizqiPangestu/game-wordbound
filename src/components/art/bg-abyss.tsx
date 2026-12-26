// ACCENT: { bg: "#0a1c33", accent: "#5ee6d8", text: "#e2f7ff", land: "#2a9d8f" }

const KELP: [number, number, number][] = [
  [22, 70, 0],
  [58, 104, 1],
  [300, 92, 1],
  [352, 60, 0],
  [384, 118, 1],
];

const PLANKTON = Array.from({ length: 26 }, (_, i) => [(i * 73 + 17) % 400, (i * 41 + 9) % 176, i % 3] as const);

const BUBBLES: [number, number, number][] = [
  [96, 150, 4],
  [102, 130, 3],
  [94, 112, 2],
  [270, 140, 3.5],
  [276, 118, 2.5],
  [268, 98, 2],
  [180, 60, 2.5],
];

export function AbyssBackground() {
  return (
    <>
      <rect width="400" height="240" fill="#0a2240" />
      <rect width="400" height="130" fill="#0e2d52" />
      <rect width="400" height="60" fill="#14406b" />
      {/* light rays from far above */}
      <path d="M90 0 L130 0 L210 190 L150 190 Z M220 0 L250 0 L300 190 L256 190 Z M310 0 L330 0 L360 160 L330 160 Z" fill="#8fd8ff" opacity={0.07} />
      {/* far rock ridges */}
      <path d="M0 150 L30 120 L60 140 L100 104 L140 136 L170 126 L210 150 L260 112 L300 134 L340 100 L380 130 L400 118 L400 200 L0 200 Z" fill="#0b2038" />
      <path d="M0 176 C40 160 80 172 120 164 C170 154 230 174 280 162 C330 152 370 168 400 160 L400 200 L0 200 Z" fill="#102a46" />
      {/* glowing plankton */}
      {PLANKTON.map(([x, y, k]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={k === 0 ? 1.8 : 1.2} fill={k === 2 ? "#e4ff6a" : "#7dfcff"} opacity={k === 0 ? 0.85 : 0.55} />
      ))}
      {/* kelp */}
      {KELP.map(([x, top, flip]) => {
        const s = flip ? -1 : 1;
        return (
          <g key={x}>
            <path d={`M${x} 200 C${x + 12 * s} 170 ${x - 12 * s} 140 ${x + 4 * s} ${top + 40} C${x + 12 * s} ${top + 20} ${x} ${top + 8} ${x + 6 * s} ${top}`} stroke="#1c5e48" strokeWidth={7} strokeLinecap="round" fill="none" />
            {[0, 1, 2, 3].map((j) => {
              const y = top + 20 + j * 30;
              const d = j % 2 ? -1 : 1;
              return <path key={j} d={`M${x} ${y} c${10 * d} -10 ${20 * d} -8 ${24 * d} -2 c${-8 * d} 4 ${-16 * d} 6 ${-24 * d} 2 z`} fill="#2b8a5e" />;
            })}
          </g>
        );
      })}
      {/* coral on the left */}
      <path d="M118 196 L118 166 M118 178 L104 160 M118 172 L130 150 M104 160 L100 146 M104 160 L112 148 M130 150 L126 138 M130 150 L140 142" stroke="#ff6f91" strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M70 196 C64 168 84 150 96 160 C104 168 94 186 70 196 Z" fill="#8a4fc4" />
      <path d="M74 192 L84 164 M76 186 L94 166 M78 180 L72 162" stroke="#b98ae8" strokeWidth={2} fill="none" />
      {/* coral on the right */}
      <path d="M326 196 L326 170 M326 182 L314 164 M326 176 L338 158 M314 164 L308 154 M338 158 L346 148 M338 158 L334 146" stroke="#ff9a5a" strokeWidth={6} strokeLinecap="round" fill="none" />
      <path d="M248 198 C248 182 280 182 280 198 Z" fill="#e0b04f" />
      <path d="M254 192 C258 186 262 194 266 188 C270 194 274 186 276 192" stroke="#b07f2a" strokeWidth={2} fill="none" />
      {/* bubbles */}
      {BUBBLES.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={r} fill="#bfe9ff" fillOpacity={0.12} stroke="#bfe9ff" strokeWidth={1.2} opacity={0.75} />
          <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill="#fff" opacity={0.8} />
        </g>
      ))}
      {/* sandy sea floor */}
      <rect y="192" width="400" height="48" fill="#8a7a5c" />
      <path d="M0 192 C50 186 90 196 140 190 C190 184 240 196 290 190 C340 184 370 194 400 190 L400 200 L0 200 Z" fill="#a8946a" />
      <path d="M30 216 c10 -4 20 -4 30 0 M150 226 c12 -4 24 -4 36 0 M270 214 c10 -4 20 -4 30 0 M350 230 c8 -3 16 -3 24 0" stroke="#6f6248" strokeWidth={2} strokeLinecap="round" fill="none" />
      {[[20, 228, 6], [196, 208, 4], [236, 232, 5], [372, 210, 4], [110, 234, 3]].map(([x, y, r]) => (
        <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#5f5440" />
      ))}
      <path d="M312 204 l4 -6 l4 6 l6 -1 l-4 5 l3 6 l-6 -2 l-4 5 l-1 -6 l-6 -2 z" fill="#ff8a5a" stroke="#b8502a" strokeWidth={1.5} strokeLinejoin="round" />
    </>
  );
}
