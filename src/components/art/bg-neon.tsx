// ACCENT: { bg: "#1a0b33", accent: "#3df5ff", text: "#f0e6ff", land: "#7a5cff" }

const FAR_BLOCKS = [[0, 30, 118], [26, 22, 96], [46, 30, 128], [74, 20, 104], [96, 28, 116], [272, 26, 110], [296, 22, 92], [316, 30, 120], [344, 24, 100], [366, 34, 114]];
const NEAR_BLOCKS = [[-4, 44, 132], [44, 34, 150], [82, 40, 124], [270, 42, 140], [316, 36, 118], [356, 48, 146]];
const STARS = [[18, 20], [62, 44], [104, 14], [150, 34], [176, 12], [232, 22], [268, 46], [306, 16], [352, 36], [386, 18], [128, 62], [330, 66]];

export function NeonBackground() {
  return (
    <>
      <rect width="400" height="240" fill="#1a0b33" />
      <rect y="64" width="400" height="70" fill="#22103f" />
      <rect y="118" width="400" height="80" fill="#2e1352" />
      {STARS.map(([x, y], i) => (
        <rect key={x} x={x} y={y} width={i % 3 === 0 ? 3 : 2} height={i % 3 === 0 ? 3 : 2} fill={i % 2 ? "#3df5ff" : "#ff8af5"} opacity={0.7} />
      ))}
      {/* striped retro sun */}
      <circle cx="200" cy="128" r="58" fill="#ff3df0" opacity={0.18} />
      <circle cx="200" cy="128" r="48" fill="#ff5ad8" />
      <path d="M160 102 A48 48 0 0 1 240 102 Z" fill="#ffb03d" opacity={0.85} />
      {[118, 132, 146, 160, 172].map((y, i) => {
        const h = 3 + i * 1.5;
        const half = Math.sqrt(48 * 48 - (y - 128) ** 2) + 1;
        return <rect key={y} x={200 - half} y={y} width={half * 2} height={h} fill="#2e1352" />;
      })}
      {/* far pixel skyline */}
      {FAR_BLOCKS.map(([x, w, y], i) => (
        <g key={x} fill="#341a66">
          <rect x={x} y={y} width={w} height={200 - y} />
          <rect x={x + 4} y={y - 8} width={w - 8} height={8} />
          {i % 2 === 0 && <rect x={x + w / 2 - 2} y={y - 18} width={4} height={10} />}
        </g>
      ))}
      {FAR_BLOCKS.map(([x, w, y]) =>
        [0, 1, 2, 3].map((row) => (
          <rect key={`${x}-${row}`} x={x + 5 + ((row * 7) % (w - 12))} y={y + 8 + row * 16} width={4} height={4} fill="#7a5cff" opacity={0.6} />
        )),
      )}
      {/* near towers with neon trim and windows */}
      {NEAR_BLOCKS.map(([x, w, y], i) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={204 - y} fill="#150829" />
          <rect x={x + 6} y={y - 10} width={w - 12} height={10} fill="#150829" />
          <path d={`M${x} ${y} L${x + 6} ${y} L${x + 6} ${y - 10} L${x + w - 6} ${y - 10} L${x + w - 6} ${y} L${x + w} ${y}`} fill="none" stroke={i % 2 ? "#ff3df0" : "#3df5ff"} strokeWidth={2} />
          {[0, 1, 2, 3].flatMap((row) =>
            [0, 1, 2].map((col) => {
              const lit = (i * 5 + row * 3 + col * 7) % 4;
              const wy = y + 10 + row * 13;
              return lit < 3 && wy < 186 ? (
                <rect key={`${row}${col}`} x={x + 6 + col * ((w - 16) / 2.4)} y={wy} width={6} height={6} fill={lit === 0 ? "#ff8af5" : lit === 1 ? "#3df5ff" : "#4b2d8a"} opacity={lit === 2 ? 1 : 0.85} />
              ) : null;
            }),
          )}
        </g>
      ))}
      {/* circuit traces climbing the sky between towers */}
      <g fill="none" stroke="#3df5ff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" opacity={0.55}>
        <path d="M128 186 L128 160 L142 146 L142 96" />
        <path d="M262 186 L262 150 L250 138 L250 104" />
        <path d="M150 186 L150 172 L160 162" />
        <path d="M240 186 L240 170 L228 158" />
      </g>
      {[[142, 96], [250, 104], [160, 162], [228, 158]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={3.5} fill="#1a0b33" stroke="#3df5ff" strokeWidth={2} opacity={0.8} />
      ))}
      {/* neon grid floor */}
      <rect y="188" width="400" height="52" fill="#12062a" />
      <g stroke="#ff3df0" strokeWidth={1.5} opacity={0.6}>
        {[194, 202, 213, 228].map((y) => (
          <path key={y} d={`M0 ${y} L400 ${y}`} />
        ))}
        {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((k) => (
          <path key={k} d={`M${200 + k * 34} 188 L${200 + k * 90} 240`} />
        ))}
      </g>
      <rect y="186" width="400" height="4" fill="#ff3df0" />
      <rect y="186" width="400" height="1.5" fill="#ffd6fb" />
      {[[60, 220], [330, 206], [180, 232]].map(([x, y]) => (
        <rect key={x} x={x} y={y} width={5} height={3} fill="#3df5ff" opacity={0.8} />
      ))}
    </>
  );
}
