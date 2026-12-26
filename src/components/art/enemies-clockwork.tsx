import { CharacterSvg, Eye, INK, ink } from "./parts";

/** Cog outline: `teeth` flat-topped teeth around (cx, cy). Deterministic, so it renders the same on server and client. */
function gear(cx: number, cy: number, r: number, teeth: number) {
  const step = (Math.PI * 2) / teeth;
  const inner = r * 0.76;
  const pt = (rad: number, a: number) => `${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
  const pts: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    pts.push(pt(inner, a - step * 0.3), pt(r, a - step * 0.16), pt(r, a + step * 0.16), pt(inner, a + step * 0.3));
  }
  return `M${pts.join(" L")} Z`;
}

export function GearMouse() {
  return (
    <CharacterSvg shadow={38}>
      <path d="M98 100 C114 100 114 82 104 82 C96 82 96 92 104 92" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M98 100 C114 100 114 82 104 82 C96 82 96 92 104 92" fill="none" stroke="#9aa5b1" strokeWidth={3} strokeLinecap="round" />
      <g {...ink}>
        <path d="M84 70 L90 48" fill="none" stroke={INK} strokeWidth={8} />
        <path d="M84 70 L90 48" fill="none" stroke="#e0a83a" strokeWidth={4} />
        <path d="M90 48 C76 42 76 26 89 33 C100 24 106 40 90 48 Z" fill="#e0a83a" />
        <circle cx="89" cy="40" r="3" fill="#b07a22" strokeWidth={2} />
        <circle cx="62" cy="58" r="12" fill="#9aa5b1" />
        <path d="M10 96 C18 78 40 62 68 62 C92 62 104 80 102 96 C100 108 88 110 62 110 L26 110 C16 110 10 104 10 96 Z" fill="#c4ccd6" />
        <path d="M48 64 C56 80 56 96 50 110" fill="none" stroke="#9aa5b1" strokeWidth={3} />
        <path d="M30 104 L94 104" fill="none" stroke="#9aa5b1" strokeWidth={3} />
        <circle cx="46" cy="60" r="13" fill="#c4ccd6" />
        <circle cx="46" cy="60" r="6.5" fill="#f2a5b5" strokeWidth={2} />
        <circle cx="36" cy="110" r="6" fill="#6d7682" />
        <circle cx="82" cy="110" r="6" fill="#6d7682" />
        <circle cx="11" cy="95" r="4.5" fill="#f27a9a" strokeWidth={2} />
        <path d="M16 100 L2 104 M16 98 L2 96" fill="none" strokeWidth={1.5} />
        <path d="M18 102 Q26 106 32 102" fill="none" strokeWidth={2} />
      </g>
      {[[62, 76], [70, 90], [86, 78], [36, 110], [82, 110]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={1.8} fill={INK} />
      ))}
      <Eye x={30} y={82} r={6} angry />
    </CharacterSvg>
  );
}

export function Cuckoo() {
  return (
    <CharacterSvg shadow={30} floating>
      <path d="M76 92 L76 96 M96 92 L96 100" stroke={INK} strokeWidth={2} />
      <g {...ink}>
        <path d="M72 94 C70 100 74 104 76 104 C78 104 82 100 80 94 Z M92 98 C90 104 94 108 96 108 C98 108 102 104 100 98 Z" fill="#8a5a2b" strokeWidth={2} />
        <path d="M66 50 L106 50 L106 92 L66 92 Z" fill="#9c6a35" />
        <path d="M60 54 L86 28 L112 54 Z" fill="#b3283b" />
        <path d="M66 54 L86 34 L106 54" fill="none" stroke="#e6b33a" strokeWidth={2} />
        <circle cx="86" cy="78" r="9" fill="#f4ecd4" />
        <path d="M86 78 L86 72 M86 78 L90 80" fill="none" strokeWidth={2} />
        <path d="M78 66 L78 56 C78 52 94 52 94 56 L94 66 Z" fill="#3b2414" />
        <path d="M86 62 L78 54 L70 62 L62 52 L54 60 L46 50" fill="none" stroke={INK} strokeWidth={6} />
        <path d="M86 62 L78 54 L70 62 L62 52 L54 60 L46 50" fill="none" stroke="#cbd3dc" strokeWidth={2.5} />
        <path d="M44 48 C52 46 60 34 56 26 C52 34 46 38 44 40 Z" fill="#e07b2a" />
        <circle cx="36" cy="40" r="15" fill="#ffb938" />
        <ellipse cx="38" cy="46" rx="8" ry="7" fill="#ffe7a8" strokeWidth={2} />
        <path d="M40 36 C48 30 56 36 50 44 C46 42 42 40 40 36 Z" fill="#e07b2a" strokeWidth={2} />
        <path d="M22 36 L6 32 L22 42 Z" fill="#ffd84a" strokeWidth={2.5} />
        <path d="M22 42 L8 48 L24 44 Z" fill="#e6a520" strokeWidth={2.5} />
        <path d="M34 26 C32 18 38 14 40 20 C42 14 48 18 44 26" fill="#b3283b" strokeWidth={2} />
      </g>
      <path d="M2 26 L-4 22 M0 34 L-6 34 M2 42 L-4 46" stroke="#fff1c2" strokeWidth={2} strokeLinecap="round" />
      <Eye x={30} y={36} r={5} angry />
    </CharacterSvg>
  );
}

export function TinSoldier() {
  return (
    <CharacterSvg shadow={32}>
      <path d="M30 110 L30 30" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M30 110 L30 30" stroke="#8a5a2b" strokeWidth={4} strokeLinecap="round" />
      <g {...ink}>
        <path d="M27 32 L30 8 L33 32 Z" fill="#dfe5ec" strokeWidth={2.5} />
        <path d="M48 92 L48 106 L58 106 L58 92 Z M64 92 L64 106 L74 106 L74 92 Z" fill="#2f5bb0" />
        <path d="M46 104 L46 112 L60 112 L60 104 Z M62 104 L62 112 L76 112 L76 104 Z" fill="#1d1d26" />
        <path d="M44 96 L44 64 C44 58 78 58 78 64 L78 96 Z" fill="#d64545" />
        <path d="M46 62 L76 92 M76 62 L46 92" fill="none" stroke="#f4ecd4" strokeWidth={4} />
        <path d="M44 88 L78 88 L78 94 L44 94 Z" fill="#1d1d26" strokeWidth={2.5} />
        <path d="M38 64 C38 58 46 56 50 60 L48 66 Z M84 64 C84 58 76 56 72 60 L74 66 Z" fill="#e6b33a" strokeWidth={2.5} />
        <path d="M46 68 L34 76" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M46 68 L34 76" fill="none" stroke="#d64545" strokeWidth={5} />
        <circle cx="31" cy="77" r="5" fill="#f4ecd4" strokeWidth={2.5} />
        <circle cx="60" cy="48" r="13" fill="#f6d7c3" />
        <path d="M44 40 L44 14 C44 2 76 2 76 14 L76 40 Z" fill="#1d1d26" />
        <path d="M44 36 L76 36" fill="none" stroke="#e6b33a" strokeWidth={4} />
        <path d="M54 20 L60 14 L66 20 L60 28 Z" fill="#e6b33a" strokeWidth={2} />
        <path d="M76 18 C86 10 88 2 82 0 C82 6 78 10 74 12 Z" fill="#d64545" strokeWidth={2.5} />
        <path d="M50 56 C54 52 58 54 58 56 C58 54 62 52 66 56" fill="#6e4426" strokeWidth={2} />
      </g>
      <circle cx="52" cy="52" r="2.5" fill="#f29a9a" />
      <circle cx="70" cy="52" r="2.5" fill="#f29a9a" />
      <Eye x={54} y={45} r={3.8} angry />
      <Eye x={65} y={45} r={3.8} angry />
    </CharacterSvg>
  );
}

export function WindupBot() {
  return (
    <CharacterSvg shadow={40}>
      <g {...ink}>
        <path d="M84 64 L98 52" fill="none" stroke={INK} strokeWidth={8} />
        <path d="M84 64 L98 52" fill="none" stroke="#e0a83a" strokeWidth={4} />
        <path d="M98 52 C92 38 104 32 106 44 C118 42 114 56 98 52 Z" fill="#e0a83a" />
        <path d="M44 98 L42 112 L56 112 L56 98 Z M64 98 L64 112 L78 112 L76 98 Z" fill="#5d6873" />
        <path d="M84 76 L96 90" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M84 76 L96 90" fill="none" stroke="#9aa5b1" strokeWidth={4} />
        <path d="M96 84 C106 82 112 90 108 98 L102 94 C104 90 100 88 96 90 Z M94 92 C94 100 100 104 106 102 L102 98 Z" fill="#8a96a3" strokeWidth={2.5} />
        <path d="M36 60 L84 60 L84 100 L36 100 Z" fill="#3f9c9a" />
        <path d="M36 92 L84 92" fill="none" stroke="#2f7f7c" strokeWidth={3} />
        <circle cx="60" cy="76" r="10" fill="#f4ecd4" />
        <path d="M60 76 L54 70" fill="none" stroke="#d64545" strokeWidth={2.5} />
        <path d="M36 70 L22 80" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M36 70 L22 80" fill="none" stroke="#9aa5b1" strokeWidth={4} />
        <path d="M24 74 C14 66 4 72 6 82 L12 80 C12 76 16 74 20 78 Z M20 84 C16 92 6 92 4 86 L10 84 C12 86 16 86 18 82 Z" fill="#8a96a3" strokeWidth={2.5} />
        <path d="M60 28 L60 16" fill="none" strokeWidth={3} />
        <circle cx="60" cy="13" r="4.5" fill="#ff9a2e" strokeWidth={2.5} />
        <path d="M40 28 L80 28 L80 58 L40 58 Z" fill="#5cb8b4" />
        <path d="M34 36 L40 36 L40 50 L34 50 Z M80 36 L86 36 L86 50 L80 50 Z" fill="#e0a83a" strokeWidth={2.5} />
        <path d="M46 48 L68 48 L68 54 L46 54 Z" fill="#1d1d26" strokeWidth={2.5} />
        <path d="M51 48 L51 54 M56 48 L56 54 M61 48 L61 54" fill="none" stroke="#9aa5b1" strokeWidth={1.5} />
      </g>
      {[[40, 64], [80, 64], [40, 96], [80, 96], [44, 32], [76, 32]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={1.8} fill={INK} />
      ))}
      <Eye x={51} y={40} r={5} glow="#ffcf4a" angry />
      <Eye x={68} y={40} r={5} glow="#ffcf4a" angry look={1} />
    </CharacterSvg>
  );
}

export function PendulumKnight() {
  return (
    <CharacterSvg shadow={38}>
      <path d="M24 108 L24 34" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M24 108 L24 34" stroke="#b07a22" strokeWidth={4} strokeLinecap="round" />
      <g {...ink}>
        <circle cx="24" cy="24" r="17" fill="#dfe5ec" />
        <circle cx="24" cy="24" r="11" fill="#e0a83a" />
        <circle cx="24" cy="24" r="4" fill="#b07a22" strokeWidth={2} />
        <path d="M70 60 C92 66 98 92 96 110 L72 110 Z" fill="#3a4a7a" />
        <path d="M44 96 L42 112 L56 112 L56 96 Z M64 96 L64 112 L78 112 L76 96 Z" fill="#7a8594" />
        <path d="M40 98 L42 64 C44 56 76 56 78 64 L80 98 Z" fill="#9aa5b1" />
        <path d="M40 90 L80 90" fill="none" stroke="#e0a83a" strokeWidth={4} />
        <path d={gear(60, 76, 10, 8)} fill="#e0a83a" strokeWidth={2.5} />
        <circle cx="60" cy="76" r="3.5" fill="#7a8594" strokeWidth={2} />
        <path d="M36 58 C36 52 48 50 50 58 L46 66 Z M84 58 C84 52 72 50 70 58 L74 66 Z" fill="#7a8594" />
        <path d="M44 68 L28 74" fill="none" stroke={INK} strokeWidth={11} />
        <path d="M44 68 L28 74" fill="none" stroke="#9aa5b1" strokeWidth={6} />
        <circle cx="25" cy="74" r="6" fill="#7a8594" />
        <path d="M42 52 L42 30 C42 16 78 16 78 30 L78 52 C78 58 42 58 42 52 Z" fill="#b8c2cc" />
        <path d="M44 38 L76 38 L76 46 L44 46 Z" fill="#1d1d26" strokeWidth={2.5} />
        <path d="M60 20 L60 56" fill="none" strokeWidth={2} />
        <path d="M62 18 C66 4 84 2 92 10 C80 10 72 14 66 22 Z" fill="#e0a83a" />
      </g>
      <path d="M48 42 L56 41 M64 41 L72 42" stroke="#ffb938" strokeWidth={3.5} strokeLinecap="round" />
    </CharacterSvg>
  );
}

export function Clockmaster() {
  return (
    <CharacterSvg shadow={52}>
      <circle cx="60" cy="58" r="58" fill="#ffb938" opacity={0.12} />
      <g {...ink}>
        <path d={gear(96, 30, 18, 10)} fill="#8a5a2b" />
        <circle cx="96" cy="30" r="6" fill="#5e3b1c" />
        <path d={gear(104, 62, 11, 8)} fill="#b07a22" strokeWidth={2.5} />
      </g>
      <path d="M14 112 L18 24" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M14 112 L18 24" stroke="#5e3b1c" strokeWidth={4} strokeLinecap="round" />
      <g {...ink}>
        <path d={gear(18, 18, 13, 10)} fill="#e0a83a" />
        <circle cx="18" cy="18" r="5" fill="#66e6ff" strokeWidth={2} />
        <path d="M12 112 C14 70 30 44 60 40 C90 44 106 70 108 112 Z" fill="#3a1f3e" />
        <path d="M28 112 C32 82 42 62 60 60 C78 62 88 82 92 112 Z" fill="#6b2a5a" strokeWidth={2.5} />
        <path d="M40 110 L42 62 C46 54 74 54 78 62 L80 110 Z" fill="#2a2638" />
        <path d="M40 104 L80 104" fill="none" stroke="#e0a83a" strokeWidth={3} />
        <circle cx="60" cy="78" r="17" fill="#e0a83a" />
        <circle cx="60" cy="78" r="12.5" fill="#f4ecd4" strokeWidth={2} />
        <path d="M60 78 L60 69 M60 78 L67 82" fill="none" strokeWidth={2.5} />
        <path d="M44 66 L24 72" fill="none" stroke={INK} strokeWidth={11} />
        <path d="M44 66 L24 72" fill="none" stroke="#3a1f3e" strokeWidth={6} />
        <circle cx="20" cy="72" r="6" fill="#c98a3e" />
        <path d="M46 50 C44 58 54 62 60 62 C66 62 76 58 74 50 Z" fill="#dfe5ec" />
        <circle cx="60" cy="40" r="15" fill="#c98a3e" />
        <path d="M30 28 L90 28 L78 22 L72 0 C64 -2 58 4 50 8 L44 22 Z" fill="#2a2638" />
        <path d="M44 22 L76 22" fill="none" stroke="#e0a83a" strokeWidth={4} />
        <path d="M30 28 L90 28" fill="none" strokeWidth={4} />
      </g>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d="M60 67 L60 69.5" transform={`rotate(${i * 90} 60 78)`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
      ))}
      <circle cx="52" cy="40" r="7.5" fill="none" stroke="#e0a83a" strokeWidth={2.5} />
      <path d="M45 42 C40 50 42 58 46 62" fill="none" stroke="#e0a83a" strokeWidth={1.5} />
      <Eye x={52} y={40} r={5} glow="#ff5a3c" angry />
      <Eye x={67} y={40} r={4} glow="#ff5a3c" angry look={1} />
      <path d="M53 50 L67 50" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
    </CharacterSvg>
  );
}
