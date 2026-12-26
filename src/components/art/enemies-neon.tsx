import { CharacterSvg, Eye, INK, ink } from "./parts";

const NEON_PINK = "#ff3df0";
const NEON_CYAN = "#3df5ff";

export function GlitchBot() {
  return (
    <CharacterSvg shadow={28}>
      <path d="M42 84 L30 92 L24 84" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M42 84 L30 92 L24 84" fill="none" stroke="#8a8fb0" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <g {...ink}>
        <path d="M52 100 L50 108 M70 100 L72 108" fill="none" strokeWidth={5} />
        <rect x="42" y="106" width="14" height="6" rx="2" fill="#5b5f7a" />
        <rect x="66" y="106" width="14" height="6" rx="2" fill="#5b5f7a" />
        <rect x="40" y="70" width="42" height="32" rx="5" fill="#8a8fb0" />
        <rect x="47" y="78" width="20" height="14" rx="2" fill="#5b5f7a" strokeWidth={2} />
        <path d="M62 32 L64 20" fill="none" />
        <circle cx="64" cy="18" r="4" fill={NEON_PINK} strokeWidth={2.5} />
        <rect x="30" y="32" width="58" height="40" rx="7" fill="#a6abc9" />
        <rect x="80" y="44" width="5" height="16" rx="2" fill="#6e7396" strokeWidth={2} />
        <rect x="35" y="37" width="42" height="30" rx="4" fill="#1a1236" />
      </g>
      <path d="M80 36 L86 36 L86 68" fill="none" stroke="#c9cde6" strokeWidth={2} strokeLinecap="round" />
      <path d="M68 37 L61 48 L69 54 L62 67 M61 48 L54 46" fill="none" stroke="#dfe6ff" strokeWidth={1.6} strokeLinejoin="round" />
      <rect x="38" y="43" width="18" height="3" fill={NEON_PINK} opacity={0.75} />
      <rect x="58" y="59" width="16" height="3" fill={NEON_CYAN} opacity={0.6} />
      <rect x="41" y="47" width="7" height="7" fill={NEON_CYAN} />
      <rect x="53" y="45" width="6" height="10" fill={NEON_CYAN} />
      <rect x="51" y="49" width="4" height="4" fill={NEON_CYAN} />
      <path d="M41 62 L45 59 L49 62 L53 59 L57 62" fill="none" stroke={NEON_CYAN} strokeWidth={2} strokeLinejoin="round" />
      <circle cx="52" cy="85" r="2.5" fill="#7dff8a" />
      <circle cx="61" cy="85" r="2.5" fill="#ff5468" />
      <circle cx="76" cy="78" r="2" fill="#5b5f7a" />
      <circle cx="76" cy="94" r="2" fill="#5b5f7a" />
    </CharacterSvg>
  );
}

export function Drone() {
  return (
    <CharacterSvg shadow={30} floating>
      <circle cx="40" cy="58" r="18" fill="#ff3348" opacity={0.18} />
      <path d="M46 52 L26 38 M74 50 L94 36" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M46 52 L26 38 M74 50 L94 36" fill="none" stroke="#5b5f7a" strokeWidth={3.5} strokeLinecap="round" />
      <g {...ink}>
        <path d="M48 74 L42 88 M74 74 L80 88" fill="none" strokeWidth={3.5} />
        <path d="M34 88 L52 88 M70 88 L88 88" fill="none" strokeWidth={4.5} />
        <ellipse cx="26" cy="32" rx="20" ry="5" fill="#c6f6ff" />
        <ellipse cx="94" cy="30" rx="20" ry="5" fill="#c6f6ff" />
        <rect x="23" y="32" width="6" height="8" rx="2" fill="#3a3f5c" strokeWidth={2} />
        <rect x="91" y="30" width="6" height="8" rx="2" fill="#3a3f5c" strokeWidth={2} />
        <path d="M84 44 L92 22" fill="none" strokeWidth={2.5} />
        <path d="M34 58 C34 46 46 42 60 42 C76 42 88 48 88 58 C88 70 76 76 60 76 C46 76 34 70 34 58 Z" fill="#3a3f5c" />
        <path d="M50 46 C58 44 72 45 80 50" fill="none" stroke={NEON_PINK} strokeWidth={3} />
        <circle cx="42" cy="59" r="12" fill="#23263a" />
      </g>
      <circle cx="92" cy="21" r="3" fill={NEON_PINK} stroke={INK} strokeWidth={2} />
      <path d="M8 32 L44 32 M76 30 L112 30" stroke="#fff" strokeWidth={1.5} strokeLinecap="round" opacity={0.7} />
      <path d="M70 62 L80 62 M70 67 L78 67" stroke="#6e7396" strokeWidth={2} strokeLinecap="round" />
      <circle cx="42" cy="59" r="7.5" fill="#ff3348" stroke={INK} strokeWidth={2} />
      <circle cx="41" cy="59" r="3.5" fill="#8a0f1e" />
      <circle cx="38.5" cy="56.5" r="2" fill="#fff" opacity={0.9} />
      <path d="M30 46 L54 52" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
    </CharacterSvg>
  );
}

const GHOST = [
  "...####...",
  ".########.",
  "##########",
  "##########",
  "##########",
  "##########",
  "##########",
  "##########",
  "##########",
  "##.###.###",
  "#...#...#.",
];

export function PixelGhost() {
  const s = 8;
  const ox = 20;
  const oy = 14;
  const cells = GHOST.flatMap((row, r) => [...row].map((c, col) => (c === "#" ? [col, r] : null)).filter((v): v is number[] => v !== null));
  return (
    <CharacterSvg shadow={26} floating>
      {cells.map(([c, r]) => (
        <rect key={`o${c}-${r}`} x={ox + c * s - 3} y={oy + r * s - 3} width={s + 6} height={s + 6} fill={INK} />
      ))}
      {cells.map(([c, r]) => (
        <rect
          key={`f${c}-${r}`}
          x={ox + c * s}
          y={oy + r * s}
          width={s}
          height={s}
          fill={c >= 8 || r >= 9 ? "#9d86e8" : (c + r) % 5 === 0 ? "#bba8f7" : "#c9b8ff"}
        />
      ))}
      <rect x={ox + 2 * s} y={oy + s} width={s * 2} height={s} fill="#f0eaff" />
      <rect x={ox + s} y={oy + 2 * s} width={s} height={s} fill="#f0eaff" />
      <rect x={ox + s} y={oy + 3 * s} width={s * 2} height={s * 2} fill={INK} />
      <rect x={ox + 4 * s} y={oy + 3 * s} width={s * 2} height={s * 2} fill={INK} />
      <rect x={ox + s} y={oy + 3 * s} width={s - 2} height={s - 2} fill={NEON_CYAN} />
      <rect x={ox + 4 * s} y={oy + 3 * s} width={s - 2} height={s - 2} fill={NEON_CYAN} />
      <rect x={ox + s} y={oy + 2 * s + 2} width={s} height={4} fill={INK} />
      <rect x={ox + 2 * s} y={oy + 2 * s + 4} width={s} height={4} fill={INK} />
      <rect x={ox + 5 * s} y={oy + 2 * s + 2} width={s} height={4} fill={INK} />
      <rect x={ox + 4 * s} y={oy + 2 * s + 4} width={s} height={4} fill={INK} />
      <rect x={ox + s} y={oy + 6 * s} width={s * 5} height={s} fill={INK} />
      <rect x={ox + s + 3} y={oy + 6 * s} width={5} height={4} fill="#fff" />
      <rect x={ox + 3 * s + 1} y={oy + 6 * s} width={5} height={4} fill="#fff" />
      <rect x={ox + 5 * s - 2} y={oy + 6 * s + 4} width={5} height={4} fill="#fff" />
      <rect x="4" y="44" width="6" height="6" fill="#c9b8ff" opacity={0.7} />
      <rect x="8" y="64" width="5" height="5" fill="#c9b8ff" opacity={0.5} />
      <rect x="2" y="80" width="4" height="4" fill="#c9b8ff" opacity={0.4} />
    </CharacterSvg>
  );
}

export function VendingMimic() {
  const cans = ["#e5484d", "#3d8bff", "#7dff8a", "#ffd84a", "#ff3df0", "#3d8bff", "#ff8a3d", "#e5484d", "#3df5ff"];
  return (
    <CharacterSvg shadow={38}>
      <g {...ink}>
        <rect x="34" y="104" width="14" height="8" rx="2" fill="#3d3a5c" />
        <rect x="74" y="104" width="14" height="8" rx="2" fill="#3d3a5c" />
        <rect x="26" y="10" width="70" height="98" rx="8" fill="#e5484d" />
      </g>
      <rect x="86" y="13" width="7" height="92" rx="3" fill="#b8323a" />
      <g {...ink}>
        <rect x="32" y="16" width="52" height="18" rx="3" fill="#2a1650" />
        <rect x="32" y="38" width="38" height="40" rx="3" fill="#bdf4ff" />
        <rect x="74" y="38" width="12" height="40" rx="2" fill="#c93a40" />
        <rect x="32" y="82" width="56" height="20" rx="4" fill="#1a1236" />
      </g>
      {cans.map((color, i) => (
        <rect key={i} x={35 + (i % 3) * 11.5} y={41 + Math.floor(i / 3) * 12.5} width={8} height={10} rx={2} fill={color} stroke={INK} strokeWidth={1.5} />
      ))}
      <path d="M32 53 L70 53 M32 66 L70 66" stroke={INK} strokeWidth={2} />
      <path d="M36 42 L36 74" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.5} />
      {[44, 52, 60].map((y, i) => (
        <circle key={y} cx="80" cy={y} r="2.6" fill={["#ffd84a", NEON_CYAN, "#7dff8a"][i]} stroke={INK} strokeWidth={1.5} />
      ))}
      <rect x="78" y="66" width="4" height="9" rx="1" fill={INK} />
      <path d="M34 83 L38 91 L42 83 L46 91 L50 83 L54 91 L58 83 L62 91 L66 83 L70 91 L74 83 L78 91 L82 83 L86 91 L86 83 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M36 101 L40 94 L44 101 L48 94 L52 101 L56 94 L60 101 L64 94 L68 101 L72 94 L76 101 L80 94 L84 101 Z" fill="#fff" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M38 96 C30 98 22 104 18 100 C16 96 24 92 34 93" fill="#ff7aa8" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <Eye x={48} y={26} r={5} glow="#ffe14d" angry />
      <Eye x={66} y={26} r={5} glow="#ffe14d" angry />
    </CharacterSvg>
  );
}

export function HackerRat() {
  const tail = "M84 104 C102 108 112 94 104 82 C98 72 104 62 110 60";
  return (
    <CharacterSvg shadow={34}>
      <path d={tail} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={tail} fill="none" stroke="#4b4870" strokeWidth={3} strokeLinecap="round" />
      <g {...ink}>
        <path d="M110 52 L110 46 M115 52 L115 46" fill="none" strokeWidth={2} />
        <rect x="106" y="52" width="12" height="9" rx="2" fill="#9aa0c8" strokeWidth={2.5} />
        <ellipse cx="50" cy="109" rx="9" ry="4" fill="#f2a3b8" />
        <ellipse cx="76" cy="109" rx="9" ry="4" fill="#f2a3b8" />
        <path d="M38 108 C34 84 44 64 64 62 C84 64 94 84 90 108 Z" fill="#3b2f6b" />
        <path d="M50 92 L78 92 L74 104 L54 104 Z" fill="#32285c" strokeWidth={2} />
        <path d="M56 68 L54 82 M64 68 L66 82" fill="none" stroke="#d9d4ff" strokeWidth={2} />
        <circle cx="52" cy="24" r="10" fill="#9a93a8" />
        <circle cx="52" cy="24" r="5" fill="#f2a3b8" strokeWidth={2} />
        <circle cx="78" cy="26" r="10" fill="#9a93a8" />
        <circle cx="78" cy="26" r="5" fill="#f2a3b8" strokeWidth={2} />
        <path d="M44 62 C38 40 50 28 66 28 C82 28 94 40 88 62 C80 70 52 70 44 62 Z" fill="#4a3b85" />
        <path d="M28 52 C32 42 46 38 58 39 C72 40 78 48 76 58 C72 66 52 66 42 62 C34 60 28 57 28 52 Z" fill="#9a93a8" />
        <path d="M46 78 Q34 84 30 94" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M46 78 Q34 84 30 94" fill="none" stroke="#3b2f6b" strokeWidth={5} />
        <circle cx="29" cy="95" r="5" fill="#f2a3b8" />
        <path d="M37 44 L75 44 L73 54 L39 54 Z" fill="#1a1236" />
        <circle cx="28" cy="52" r="4" fill="#f2a3b8" strokeWidth={2.5} />
        <rect x="40" y="59" width="6" height="6" rx="1" fill="#fff" strokeWidth={2} />
      </g>
      <path d="M41 47 L71 47 L70 51 L42 51 Z" fill={NEON_CYAN} />
      <path d="M44 48 L52 50 M58 50 L66 48" stroke="#1a1236" strokeWidth={2} strokeLinecap="round" />
      <path d="M33 56 L20 58 M34 58 L22 63" stroke={INK} strokeWidth={1.5} strokeLinecap="round" />
      <path d="M56 98 L72 98" stroke={NEON_PINK} strokeWidth={2} strokeLinecap="round" />
      <rect x="35" y="43" width="44" height="12" rx="3" fill={NEON_CYAN} opacity={0.15} />
    </CharacterSvg>
  );
}

const MF_CABLES = [
  { d: "M30 62 C12 56 4 70 12 80 C18 88 10 96 4 94", color: NEON_PINK, plug: [4, 94] },
  { d: "M30 90 C16 90 10 100 14 110", color: NEON_CYAN, plug: [14, 110] },
  { d: "M92 52 C110 44 118 60 110 70", color: NEON_CYAN, plug: [110, 70] },
  { d: "M92 84 C108 84 116 96 108 106", color: NEON_PINK, plug: [108, 106] },
];

export function Mainframe() {
  return (
    <CharacterSvg shadow={54}>
      <circle cx="60" cy="60" r="58" fill={NEON_PINK} opacity={0.1} />
      {MF_CABLES.map(({ d }) => (
        <path key={d} d={d} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      ))}
      {MF_CABLES.map(({ d, color }) => (
        <path key={d} d={d} fill="none" stroke={color} strokeWidth={4} strokeLinecap="round" />
      ))}
      {MF_CABLES.map(({ plug: [x, y] }) => (
        <rect key={`${x}-${y}`} x={x - 5} y={y - 5} width={10} height={10} rx={2} fill="#9aa0c8" stroke={INK} strokeWidth={2.5} />
      ))}
      <g {...ink}>
        <path d="M44 12 L40 2 M78 12 L84 2" fill="none" strokeWidth={2.5} />
        <rect x="22" y="100" width="78" height="12" rx="3" fill="#23203a" />
        <rect x="26" y="10" width="68" height="94" rx="6" fill="#3d3a5c" />
      </g>
      <rect x="84" y="13" width="7" height="88" rx="3" fill="#2d2a45" />
      <g {...ink}>
        <rect x="18" y="14" width="72" height="46" rx="6" fill="#5b5880" />
        <rect x="24" y="20" width="60" height="34" rx="3" fill="#12082a" />
        {[66, 78, 90].map((y) => (
          <rect key={y} x="32" y={y} width="52" height="8" rx="2" fill="#23203a" strokeWidth={2} />
        ))}
      </g>
      <circle cx="40" cy="2" r="3" fill={NEON_CYAN} stroke={INK} strokeWidth={2} />
      <circle cx="84" cy="2" r="3" fill={NEON_PINK} stroke={INK} strokeWidth={2} />
      {[66, 78, 90].flatMap((y, row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <circle
            key={`${y}-${col}`}
            cx={38 + col * 6}
            cy={y + 4}
            r={1.8}
            fill={["#7dff8a", NEON_CYAN, "#ffd84a", NEON_PINK, "#ff5468"][(row * 2 + col) % 5]}
          />
        )),
      )}
      {[66, 78, 90].map((y) => (
        <path key={y} d={`M70 ${y + 4} L80 ${y + 4}`} stroke="#5b5880" strokeWidth={2} strokeLinecap="round" />
      ))}
      <path d="M26 26 L84 26 M26 34 L84 34 M26 42 L84 42" stroke={NEON_PINK} strokeWidth={1} opacity={0.15} />
      <path d="M28 27 L46 33 L45 39 L29 37 Z" fill={NEON_PINK} stroke={INK} strokeWidth={1.5} />
      <path d="M68 27 L52 33 L53 39 L67 37 Z" fill={NEON_PINK} stroke={INK} strokeWidth={1.5} />
      <rect x="32" y="33" width="4" height="4" fill="#fff" />
      <rect x="56" y="33" width="4" height="4" fill="#fff" />
      <path d="M30 48 L36 43 L42 48 L48 43 L54 48 L60 43 L66 48" fill="none" stroke={NEON_PINK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M22 18 L28 18" stroke="#9a96c4" strokeWidth={2} strokeLinecap="round" />
      <path d="M2 74 L8 70 M2 102 L8 100 M118 58 L112 62" stroke={NEON_CYAN} strokeWidth={2} strokeLinecap="round" />
    </CharacterSvg>
  );
}
