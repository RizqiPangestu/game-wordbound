import { CharacterSvg, Eye, INK, ink } from "./parts";

/** Points of a ring of spikes around (cx, cy): base half-width `w` degrees, tip at radius `r + len`. */
function spikes(cx: number, cy: number, r: number, len: number, count: number, w = 9, start = 0) {
  const p = (deg: number, rad: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
  };
  return Array.from({ length: count }, (_, i) => {
    const deg = start + (i * 360) / count;
    return `M${p(deg - w, r - 2)} L${p(deg, r + len)} L${p(deg + w, r - 2)} Z`;
  }).join(" ");
}

export function Angler() {
  return (
    <CharacterSvg shadow={38}>
      <circle cx="20" cy="22" r="15" fill="#c6ff5a" opacity={0.25} />
      <path d="M52 50 C50 22 34 10 20 18" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M52 50 C50 22 34 10 20 18" fill="none" stroke="#5f73ab" strokeWidth={2.5} strokeLinecap="round" />
      <g {...ink}>
        <path d="M92 78 L114 58 L108 80 L114 102 Z" fill="#33426b" />
        <path d="M60 50 L66 36 L72 48 L80 38 L84 54 Z" fill="#33426b" />
        <path d="M66 98 L58 112 L80 112 Z" fill="#33426b" />
        <path d="M16 74 C16 52 40 46 62 46 C88 46 100 62 98 80 C96 100 78 110 56 110 C34 110 16 100 16 74 Z" fill="#4b5f94" />
        <path d="M32 100 C46 108 74 108 90 94 C78 102 48 104 32 100 Z" fill="#7d8fc4" strokeWidth={2} />
        <path d="M12 66 C28 72 46 78 58 84 C46 92 30 98 16 100 C10 90 8 76 12 66 Z" fill="#1d1d26" />
        <path d="M16 68 L19 78 L23 70 L27 81 L31 73 L35 84 L39 76 L43 86 L47 79 L50 86" fill="#fff" strokeWidth={1.5} />
        <path d="M18 99 L21 89 L25 97 L29 87 L33 95 L37 86 L41 92 L45 85" fill="#fff" strokeWidth={1.5} />
        <path d="M74 70 C78 78 78 86 74 92" fill="none" strokeWidth={2.5} />
        <circle cx="20" cy="22" r="7" fill="#e6ff8a" />
      </g>
      <circle cx="18" cy="20" r="2.5" fill="#fff" />
      <circle cx="80" cy="60" r="2" fill="#7d8fc4" />
      <circle cx="88" cy="70" r="1.6" fill="#7d8fc4" />
      <Eye x={46} y={60} r={7} angry />
    </CharacterSvg>
  );
}

export function Jellyfish() {
  const tentacles = [
    "M38 54 C32 66 44 74 38 86 C34 94 40 100 36 106",
    "M50 58 C46 72 54 80 48 96",
    "M70 58 C74 72 66 80 72 96",
    "M82 54 C88 66 76 76 82 86 C86 94 80 100 84 106",
  ];
  return (
    <CharacterSvg shadow={26} floating>
      <circle cx="60" cy="44" r="40" fill="#e59bff" opacity={0.16} />
      {tentacles.map((d) => (
        <path key={d} d={d} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      ))}
      {tentacles.map((d) => (
        <path key={`c${d}`} d={d} fill="none" stroke="#c47bf0" strokeWidth={2.5} strokeLinecap="round" />
      ))}
      <g {...ink}>
        <path d="M54 54 C48 64 64 70 56 80 C50 88 62 92 58 98 L64 98 C68 90 58 86 64 80 C72 70 58 64 66 54 Z" fill="#f6c8ff" strokeWidth={2.5} />
        <path d="M26 52 C22 24 40 10 60 10 C80 10 98 24 94 52 C88 58 82 52 76 56 C70 60 66 54 60 56 C54 54 50 60 44 56 C38 52 32 58 26 52 Z" fill="#d77bff" />
        <path d="M34 46 C38 50 44 48 48 50 C54 48 58 52 62 50 C68 52 72 48 78 50 C82 48 86 50 88 46" fill="none" stroke="#a24fd6" strokeWidth={2} />
      </g>
      <path d="M36 30 C40 20 50 15 58 15" fill="none" stroke="#fbe6ff" strokeWidth={3} strokeLinecap="round" />
      {[[74, 22], [84, 34], [40, 40], [66, 18]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} fill="#fff6a8" />
      ))}
      <Eye x={50} y={36} r={5} angry />
      <Eye x={66} y={36} r={5} angry look={-1} />
      <path d="M52 46 Q57 43 62 46" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
    </CharacterSvg>
  );
}

export function LanternEel() {
  const neck = "M76 88 C94 72 88 50 66 44 C56 42 48 42 42 44";
  return (
    <CharacterSvg shadow={42}>
      <g {...ink}>
        <path d="M94 102 C106 100 114 94 114 84 L106 90 L108 80 C104 90 100 94 92 96 Z" fill="#1f5c59" />
        <ellipse cx="60" cy="100" rx="40" ry="12" fill="#2e7f7a" />
        <path d="M24 102 C40 110 80 110 96 102" fill="none" stroke="#5fb3a6" strokeWidth={3} />
        <ellipse cx="60" cy="86" rx="30" ry="10" fill="#2e7f7a" />
        <path d="M34 88 C46 94 74 94 86 88" fill="none" stroke="#5fb3a6" strokeWidth={3} />
        <path d="M92 66 L100 58 L96 72 L104 70 L94 82 Z M84 50 L88 38 L92 54 Z" fill="#1f5c59" strokeWidth={2.5} />
      </g>
      <path d={neck} fill="none" stroke={INK} strokeWidth={21} strokeLinecap="round" />
      <path d={neck} fill="none" stroke="#2e7f7a" strokeWidth={15} strokeLinecap="round" />
      <g {...ink}>
        <path d="M48 32 C32 28 16 32 8 40 C14 44 24 46 30 46 C22 48 14 50 10 54 C22 60 40 58 52 52 C60 46 58 36 48 32 Z" fill="#378f89" />
        <path d="M10 54 C18 50 24 48 30 46" fill="none" strokeWidth={2.5} />
        <path d="M14 42 L16 47 L19 43 M14 52 L17 48 L20 52" fill="#fff" strokeWidth={1.5} />
        <path d="M44 32 L50 20 L54 30 L60 22 L60 36 Z" fill="#1f5c59" strokeWidth={2.5} />
      </g>
      {[[30, 98], [50, 104], [74, 103], [90, 98], [44, 84], [64, 90], [80, 84], [84, 66], [76, 52], [60, 48]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.6} fill="#e4ff6a" stroke={INK} strokeWidth={1.2} />
      ))}
      <Eye x={34} y={39} r={5} glow="#e4ff6a" angry />
    </CharacterSvg>
  );
}

export function Puffer() {
  return (
    <CharacterSvg shadow={34}>
      <g {...ink}>
        <path d="M88 66 L108 52 L104 70 L110 88 Z" fill="#d9952e" />
        <path d={spikes(58, 70, 32, 9, 18, 7, 5)} fill="#f6e3a0" strokeWidth={2} />
        <circle cx="58" cy="70" r="32" fill="#f2c94c" />
        <path d="M32 84 C40 100 74 104 86 86 C76 96 46 98 32 84 Z" fill="#fff3c4" strokeWidth={2} />
        <path d="M70 76 L86 70 L82 82 Z" fill="#d9952e" strokeWidth={2.5} />
        <ellipse cx="27" cy="72" rx="5" ry="6" fill="#e86a5a" />
        <ellipse cx="26" cy="72" rx="2" ry="3" fill="#7a2a24" strokeWidth={0} />
      </g>
      {[[66, 50], [76, 58], [56, 46], [80, 70], [70, 62]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.4} fill="#b8782a" />
      ))}
      <Eye x={38} y={58} r={7.5} angry />
      <Eye x={55} y={56} r={6.5} angry look={-1} />
    </CharacterSvg>
  );
}

export function Urchin() {
  return (
    <CharacterSvg shadow={36}>
      <path d="M24 30 L28 112" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M24 30 L28 112" stroke="#d8c39a" strokeWidth={3} strokeLinecap="round" />
      <g {...ink}>
        <path d="M24 32 C16 24 16 14 20 6 C22 14 24 18 26 22 C26 14 30 8 34 6 C32 14 32 20 28 30 Z" fill="#ff7a6b" strokeWidth={2.5} />
        <path d={spikes(64, 68, 26, 13, 20, 5, 0)} fill="#4a2a74" strokeWidth={2} />
        <path d="M52 90 L50 112 L62 112 L60 90 Z M68 90 L68 112 L80 112 L76 90 Z" fill="#3e2a5c" />
        <circle cx="64" cy="68" r="26" fill="#7b4fb8" />
        <path d="M44 74 C50 92 78 92 84 74 C76 84 52 84 44 74 Z" fill="#9a72d4" strokeWidth={2} />
        <path d="M46 74 L32 66" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M46 74 L32 66" fill="none" stroke="#7b4fb8" strokeWidth={4} />
        <circle cx="28" cy="64" r="5" fill="#9a72d4" />
        <path d="M86 70 C104 64 110 78 104 94 C98 100 88 98 84 90 C82 82 82 76 86 70 Z" fill="#f2a8b8" />
        <path d="M94 70 L94 96 M88 74 L100 92 M100 72 L90 96" fill="none" stroke="#c76a82" strokeWidth={2} />
        <path d="M42 54 C48 44 80 44 86 54 L84 60 L44 60 Z" fill="#cbd3dc" strokeWidth={2.5} />
      </g>
      <Eye x={54} y={68} r={5.5} angry />
      <Eye x={70} y={68} r={5} angry look={-1} />
      <path d="M58 80 Q62 77 66 80" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
    </CharacterSvg>
  );
}

export function Leviathan() {
  const neck = "M72 118 C80 86 80 62 56 46";
  const hump = "M92 118 C92 96 112 96 112 118";
  const tail = "M12 118 C12 98 36 98 36 118";
  const barnacles = [[84, 100], [87, 80], [80, 62], [100, 101], [108, 108], [68, 52], [22, 104]];
  return (
    <CharacterSvg shadow={54}>
      <circle cx="58" cy="58" r="58" fill="#1f6f78" opacity={0.16} />
      <g {...ink}>
        <path d="M84 60 L104 48 L98 64 L114 66 L92 78 Z M92 84 L110 80 L100 94 Z" fill="#0f4a55" />
        <path d="M16 104 L14 90 L22 100 L26 86 L30 102 Z M98 100 L100 88 L106 98 L112 90 L110 104 Z" fill="#0f4a55" strokeWidth={2.5} />
      </g>
      {[tail, hump, neck].map((d, i) => (
        <path key={d} d={d} fill="none" stroke={INK} strokeWidth={[18, 18, 36][i]} />
      ))}
      {[tail, hump, neck].map((d, i) => (
        <path key={`c${d}`} d={d} fill="none" stroke="#1f6f78" strokeWidth={[12, 12, 30][i]} />
      ))}
      <path d="M62 118 C70 90 72 70 52 56" fill="none" stroke="#9fd6c2" strokeWidth={10} />
      <path d="M60 104 L72 106 M63 90 L75 90 M62 76 L74 74 M54 64 L64 60" stroke="#5aa596" strokeWidth={2} strokeLinecap="round" />
      <g {...ink}>
        <path d="M62 22 L68 4 L72 18 L84 8 L82 26 L96 24 L80 40 L64 36 Z" fill="#0f4a55" />
        <path d="M4 30 C20 36 36 40 50 44 C36 50 22 56 8 62 C2 52 0 40 4 30 Z" fill="#3a0f1e" />
        <path d="M74 42 C76 20 60 8 40 10 C24 12 10 20 2 30 C14 36 32 40 50 46 C62 50 72 50 74 42 Z" fill="#2a8a8f" />
        <path d="M50 46 C36 50 22 54 8 60 C12 70 32 70 46 64 C58 58 64 52 62 48 Z" fill="#2a8a8f" />
        <path d="M14 64 C26 68 40 66 50 60" fill="none" stroke="#9fd6c2" strokeWidth={3} />
        <path d="M8 31 L12 41 L16 33 L20 44 L25 35 L29 45 L34 38 M14 60 L17 51 L21 57 L25 48 L29 55 L33 47" fill="#fff" strokeWidth={1.5} />
        <path d="M22 18 C30 14 40 14 46 16" fill="none" strokeWidth={2.5} />
        <path d="M46 118 C52 104 114 102 120 118 Z M2 118 C6 108 42 108 46 118 Z" fill="#8a7a5c" />
      </g>
      {barnacles.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={3.4} fill="#e8dfc4" stroke={INK} strokeWidth={1.5} />
          <circle cx={x} cy={y} r={1.2} fill={INK} />
        </g>
      ))}
      <circle cx="56" cy="28" r="3" fill="#e8dfc4" stroke={INK} strokeWidth={1.5} />
      <Eye x={30} y={26} r={5.5} glow="#7dfcff" angry />
      <Eye x={48} y={24} r={6} glow="#7dfcff" angry look={-1} />
    </CharacterSvg>
  );
}
