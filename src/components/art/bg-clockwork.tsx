// ACCENT: { bg: "#2e1c10", accent: "#f0b443", text: "#fff2dc", land: "#c98a3e" }

/** Cog outline with flat-topped teeth. Deterministic, so server and client markup match. */
function gear(cx: number, cy: number, r: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  const inner = r * 0.8;
  const pt = (rad: number, a: number) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    pts.push(pt(inner, a - step * 0.3), pt(r, a - step * 0.17), pt(r, a + step * 0.17), pt(inner, a + step * 0.3));
  }
  return `M${pts.join(" L")} Z`;
}

/** [cx, cy, r, teeth, fill] — wall cogs, back to front. */
const GEARS: [number, number, number, number, string][] = [
  [48, 56, 46, 14, "#8a5a2b"],
  [112, 118, 28, 10, "#a8742e"],
  [342, 46, 40, 12, "#8a5a2b"],
  [370, 130, 30, 10, "#a8742e"],
  [292, 128, 20, 8, "#c48a34"],
  [16, 150, 22, 8, "#c48a34"],
];

export function ClockworkBackground() {
  return (
    <>
      <rect width="400" height="240" fill="#5e3a20" />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect key={i} x={i * 40} y="0" width="38" height="190" fill={i % 2 ? "#6a4224" : "#643e22"} />
      ))}
      {/* warm light from the high windows */}
      <path d="M70 0 L130 0 L230 190 L150 190 Z M270 0 L310 0 L360 190 L300 190 Z" fill="#ffcf6a" opacity={0.1} />
      {GEARS.map(([cx, cy, r, teeth, fill]) => (
        <g key={`${cx}-${cy}`}>
          <path d={gear(cx, cy, r, teeth)} fill={fill} stroke="#3e2512" strokeWidth={2.5} strokeLinejoin="round" />
          <circle cx={cx} cy={cy} r={r * 0.55} fill="none" stroke="#3e2512" strokeWidth={2} opacity={0.5} />
          <circle cx={cx} cy={cy} r={r * 0.18} fill="#3e2512" />
        </g>
      ))}
      {/* copper pipes */}
      <path d="M0 168 L250 168 C262 168 268 160 268 150 L268 96 C268 88 274 82 282 82 L400 82" stroke="#3e2512" strokeWidth={12} fill="none" />
      <path d="M0 168 L250 168 C262 168 268 160 268 150 L268 96 C268 88 274 82 282 82 L400 82" stroke="#d07a3a" strokeWidth={7} fill="none" />
      {[60, 170, 268, 330].map((x, i) => (
        <rect key={x} x={i === 2 ? 261 : x - 4} y={i === 2 ? 118 : i === 3 ? 75 : 161} width={i === 2 ? 14 : 8} height={i === 2 ? 8 : 14} fill="#e0a83a" stroke="#3e2512" strokeWidth={2} />
      ))}
      {/* the great clock */}
      <circle cx="200" cy="80" r="70" fill="#ffcf6a" opacity={0.16} />
      <path d="M200 140 L200 176" stroke="#3e2512" strokeWidth={6} strokeLinecap="round" />
      <path d="M200 140 L200 176" stroke="#c48a34" strokeWidth={3} strokeLinecap="round" />
      <circle cx="200" cy="178" r="10" fill="#e0a83a" stroke="#3e2512" strokeWidth={3} />
      <circle cx="200" cy="80" r="58" fill="#c48a34" stroke="#3e2512" strokeWidth={4} />
      <circle cx="200" cy="80" r="50" fill="#f6e6bd" stroke="#3e2512" strokeWidth={3} />
      <circle cx="200" cy="80" r="40" fill="none" stroke="#e0c890" strokeWidth={2} />
      {Array.from({ length: 12 }).map((_, i) => (
        <path
          key={i}
          d={i % 3 === 0 ? "M200 34 L200 44" : "M200 34 L200 40"}
          transform={`rotate(${i * 30} 200 80)`}
          stroke="#3e2512"
          strokeWidth={i % 3 === 0 ? 4 : 2.5}
          strokeLinecap="round"
        />
      ))}
      <path d="M200 80 L200 48 M200 80 L222 92" stroke="#3e2512" strokeWidth={5} strokeLinecap="round" />
      <circle cx="200" cy="80" r="5" fill="#b3283b" stroke="#3e2512" strokeWidth={2} />
      {/* ceiling beam */}
      <rect width="400" height="14" fill="#4a2c16" />
      <rect y="14" width="400" height="4" fill="#3e2512" />
      {[20, 120, 280, 380].map((x) => (
        <circle key={x} cx={x} cy={7} r={2.5} fill="#e0a83a" />
      ))}
      {/* wooden floor */}
      <rect y="188" width="400" height="52" fill="#9a6232" />
      <rect y="188" width="400" height="7" fill="#c48a34" />
      <path d="M0 188 L400 188" stroke="#3e2512" strokeWidth={4} />
      <path d="M0 214 L400 214" stroke="#7a4a24" strokeWidth={2} />
      {[40, 110, 175, 250, 320, 385].map((x, i) => (
        <path key={x} d={`M${x} 195 L${x} 214 M${x + (i % 2 ? 30 : -24)} 214 L${x + (i % 2 ? 30 : -24)} 240`} stroke="#7a4a24" strokeWidth={2} />
      ))}
      {[70, 210, 350].map((x) => (
        <circle key={x} cx={x} cy={191.5} r={1.8} fill="#5e3a20" />
      ))}
    </>
  );
}
