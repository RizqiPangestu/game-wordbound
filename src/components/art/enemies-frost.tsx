import { CharacterSvg, Eye, INK, ink } from "./parts";

export function SnowHare() {
  return (
    <CharacterSvg shadow={34}>
      <g {...ink}>
        <circle cx="98" cy="86" r="8" fill="#ffffff" />
        <ellipse cx="84" cy="108" rx="16" ry="5" fill="#cbd9e8" />
        <path d="M46 104 C42 82 56 68 76 70 C96 72 104 90 98 104 C92 112 54 112 46 104 Z" fill="#eef4fa" />
        <path d="M66 98 C66 86 76 80 88 84" fill="none" stroke="#c3d3e4" strokeWidth={3} />
        <ellipse cx="44" cy="108" rx="9" ry="5" fill="#cbd9e8" />
        <path d="M56 54 C60 34 70 22 78 24 C80 32 72 46 62 58 Z" fill="#d6e2ee" />
        <path d="M44 52 C38 32 42 14 50 12 C57 15 58 34 54 52 Z" fill="#eef4fa" />
        <path d="M47 46 C44 32 46 22 50 18 C53 24 53 36 51 46 Z" fill="#ffb3c4" strokeWidth={1.5} />
        <path d="M20 70 C18 56 30 46 44 48 C58 50 64 62 60 74 C56 84 40 86 30 82 C24 80 20 76 20 70 Z" fill="#eef4fa" />
        <path d="M52 78 L60 84 M50 82 L56 90" fill="none" stroke="#c3d3e4" strokeWidth={2.5} />
        <ellipse cx="20" cy="68" rx="3.5" ry="3" fill="#ff8fa8" strokeWidth={2} />
        <path d="M22 75 Q28 79 36 76" fill="none" strokeWidth={2} />
        <path d="M24 76 L26 86 L29 77 Z M31 77 L33 85 L35 76 Z" fill="#bfeaff" strokeWidth={1.8} />
      </g>
      <path d="M72 74 L75 68 L78 74 Z M82 76 L86 70 L88 77 Z" fill="#9fdcff" />
      <Eye x={36} y={62} r={6} angry />
    </CharacterSvg>
  );
}

export function IceWolf() {
  return (
    <CharacterSvg shadow={44}>
      <g {...ink}>
        <path d="M96 80 C112 74 116 58 108 46 C106 58 100 66 92 70 Z" fill="#7f98b8" />
        <path d="M82 88 L84 110 L94 110 L92 86 Z M40 88 L38 110 L48 110 L50 86 Z" fill="#6c85a6" />
        <path d="M52 68 L56 48 L64 64 Z M62 64 L70 44 L76 62 Z M74 62 L84 46 L88 64 Z M86 66 L98 54 L98 72 Z" fill="#bfeaff" />
        <ellipse cx="70" cy="82" rx="32" ry="17" fill="#8fa6c4" />
        <path d="M46 92 C56 98 80 98 92 92" fill="none" stroke="#c9d8ea" strokeWidth={4} />
        <path d="M54 88 L52 110 L62 110 L64 88 Z M70 90 L72 110 L82 110 L80 88 Z" fill="#8fa6c4" />
        <path d="M44 48 L40 30 L52 42 Z" fill="#8fa6c4" />
        <path d="M54 50 L56 32 L62 48 Z" fill="#7f98b8" />
        <path d="M58 64 C58 50 46 44 34 48 L14 58 C8 62 8 70 14 72 L30 74 C40 82 58 78 58 64 Z" fill="#8fa6c4" />
        <path d="M30 74 C40 82 52 80 56 70 C50 74 40 74 30 74 Z" fill="#c9d8ea" strokeWidth={2} />
        <circle cx="11" cy="63" r="3.5" fill={INK} />
        <path d="M14 70 L32 72" fill="none" strokeWidth={2.5} />
        <path d="M18 71 L20 78 L23 71 Z M26 72 L28 77 L30 72 Z" fill="#fff" strokeWidth={1.5} />
      </g>
      <Eye x={36} y={57} r={5} glow="#5fe0ff" angry />
    </CharacterSvg>
  );
}

export function PenguinBrute() {
  return (
    <CharacterSvg shadow={38}>
      <g {...ink}>
        <ellipse cx="46" cy="110" rx="10" ry="4.5" fill="#ffa43a" />
        <ellipse cx="78" cy="110" rx="10" ry="4.5" fill="#ffa43a" />
        <path d="M90 70 Q104 78 102 92" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M90 70 Q104 78 102 92" fill="none" stroke="#2b3448" strokeWidth={6} />
        <circle cx="102" cy="94" r="10" fill="#d9363e" />
        <path d="M28 108 C20 76 32 36 62 34 C92 36 102 76 96 108 Z" fill="#2b3448" />
        <path d="M42 106 C36 82 44 62 62 60 C80 62 86 82 80 106 Z" fill="#f4f4f0" />
        <path d="M36 58 C50 66 76 66 90 56 L92 66 C76 76 48 76 34 68 Z" fill="#3fa7d6" />
        <path d="M78 68 L90 92 L100 86 L88 64 Z" fill="#3fa7d6" />
        <path d="M84 76 L94 72 M88 84 L98 80" fill="none" stroke="#e8f6ff" strokeWidth={3} />
        <path d="M46 66 L48 74 M60 68 L60 76 M74 66 L72 74" fill="none" stroke="#e8f6ff" strokeWidth={3} />
        <path d="M38 48 L16 53 L38 58 Z" fill="#ffa43a" />
        <path d="M38 80 Q26 86 22 78" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M38 80 Q26 86 22 78" fill="none" stroke="#2b3448" strokeWidth={6} />
        <rect x="22" y="70" width="10" height="12" rx="3" fill="#f4f4f0" transform="rotate(-20 27 76)" />
        <circle cx="18" cy="70" r="12" fill="#d9363e" />
        <path d="M12 64 Q16 60 22 62" fill="none" stroke="#ff8a8f" strokeWidth={2.5} />
      </g>
      <Eye x={42} y={44} r={5.5} angry />
      <Eye x={57} y={43} r={5.5} angry />
    </CharacterSvg>
  );
}

export function Snowman() {
  const ball = (cx: number, cy: number, r: number) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#cbd9e8" {...ink} />
      <circle cx={cx - r * 0.12} cy={cy - r * 0.12} r={r * 0.8} fill="#f4f8fc" />
    </g>
  );
  return (
    <CharacterSvg shadow={40}>
      <path d="M76 58 L98 40 M90 46 L94 34 M92 44 L104 42" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M76 58 L98 40 M90 46 L94 34 M92 44 L104 42" fill="none" stroke="#7a4f2c" strokeWidth={3} strokeLinecap="round" />
      {ball(62, 90, 22)}
      {ball(62, 58, 16)}
      {ball(60, 32, 14)}
      <g {...ink}>
        <path d="M17 60 L22 12 L30 60 Z" fill="#bfeaff" strokeWidth={2.5} />
        <path d="M22.5 52 L23.5 24" fill="none" stroke="#ffffff" strokeWidth={2} />
      </g>
      <path d="M48 62 L22 52 M36 57 L30 66 M26 54 L20 50" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M48 62 L22 52 M36 57 L30 66 M26 54 L20 50" fill="none" stroke="#7a4f2c" strokeWidth={3} strokeLinecap="round" />
      <g {...ink}>
        <path d="M48 22 L50 12 C56 8 66 8 72 12 L74 22 Z" fill="#6f8fbf" strokeWidth={2.5} />
        <path d="M46 34 L28 38 L46 41 Z" fill="#ff8a2e" strokeWidth={2.5} />
      </g>
      <circle cx="51" cy="28" r="3.5" fill={INK} />
      <circle cx="64" cy="28" r="3.5" fill={INK} />
      <circle cx="50" cy="27" r="1" fill="#fff" />
      <circle cx="63" cy="27" r="1" fill="#fff" />
      <path d="M46 21 L55 25 M69 21 L60 25" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {[[50, 44], [55, 42], [61, 41], [67, 42], [72, 44]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={1.6} fill={INK} />
      ))}
      {[52, 62, 74].map((y) => (
        <circle key={y} cx={58} cy={y} r={2.4} fill={INK} />
      ))}
    </CharacterSvg>
  );
}

export function FrostSprite() {
  const sparkles = [[22, 30, 5], [98, 24, 4], [96, 92, 5], [26, 86, 3.5]];
  return (
    <CharacterSvg shadow={26} floating>
      <g {...ink} strokeWidth={2.5}>
        <path d="M62 54 C72 30 98 24 104 38 C100 54 78 60 64 60 Z" fill="#dff6ff" />
        <path d="M62 62 C76 64 96 72 92 86 C82 92 68 78 62 66 Z" fill="#dff6ff" />
        <path d="M56 54 C46 32 22 28 16 40 C20 54 40 60 54 60 Z" fill="#e8f9ff" />
        <path d="M66 42 C80 38 92 36 98 40 M66 64 C76 70 84 76 88 82" fill="none" stroke="#9fdcff" strokeWidth={2} />
        <path d="M50 70 C44 84 52 94 62 98 C58 88 62 80 72 72 Z" fill="#9fdcff" />
        <path d="M44 46 L40 26 L50 38 L56 18 L62 36 L70 22 L72 44 Z" fill="#e8f9ff" />
        <circle cx="58" cy="58" r="17" fill="#bfeaff" />
        <path d="M46 52 C48 44 56 42 62 44" fill="none" stroke="#ffffff" strokeWidth={3} />
        <path d="M50 68 Q56 64 62 68" fill="none" strokeWidth={2} />
        <path d="M52 66.5 L53 70 L55 66" fill="#fff" strokeWidth={1.2} />
      </g>
      {sparkles.map(([x, y, s]) => (
        <path
          key={x}
          d={`M${x} ${y - s * 2} L${x + s * 0.5} ${y - s * 0.5} L${x + s * 2} ${y} L${x + s * 0.5} ${y + s * 0.5} L${x} ${y + s * 2} L${x - s * 0.5} ${y + s * 0.5} L${x - s * 2} ${y} L${x - s * 0.5} ${y - s * 0.5} Z`}
          fill="#ffffff"
          stroke="#5fb8e8"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      ))}
      <Eye x={50} y={57} r={5} glow="#2b8fd6" angry />
      <Eye x={64} y={56} r={5} glow="#2b8fd6" angry />
    </CharacterSvg>
  );
}

export function YetiKing() {
  return (
    <CharacterSvg shadow={54}>
      <circle cx="60" cy="62" r="56" fill="#7fd3ff" opacity={0.14} />
      <g {...ink}>
        <ellipse cx="40" cy="111" rx="14" ry="5" fill="#7d93b3" />
        <ellipse cx="82" cy="111" rx="14" ry="5" fill="#7d93b3" />
        <path d="M14 112 L10 100 L16 94 L12 82 L20 76 L18 64 L30 56 L44 50 L60 48 L76 50 L90 56 L102 64 L100 76 L108 82 L104 94 L110 100 L106 112 Z" fill="#e9eef5" />
        <path d="M38 108 C34 88 44 72 60 70 C76 72 86 88 82 108 Z" fill="#c4d0de" strokeWidth={2.5} />
        <path d="M48 84 L52 90 M66 80 L70 86 M56 96 L60 102 M72 96 L74 102" fill="none" stroke="#9fb0c6" strokeWidth={2.5} />
        <path d="M32 60 C16 68 8 84 12 98" fill="none" stroke={INK} strokeWidth={20} />
        <path d="M32 60 C16 68 8 84 12 98" fill="none" stroke="#e9eef5" strokeWidth={14} />
        <path d="M14 68 L8 72 M10 80 L4 82" fill="none" strokeWidth={2.5} />
        <circle cx="14" cy="100" r="12" fill="#7d93b3" />
        <path d="M6 108 L3 115 L10 110 Z M13 111 L12 118 L17 111 Z" fill="#ffffff" strokeWidth={2} />
        <path d="M88 60 C104 68 112 84 108 98" fill="none" stroke={INK} strokeWidth={20} />
        <path d="M88 60 C104 68 112 84 108 98" fill="none" stroke="#e9eef5" strokeWidth={14} />
        <path d="M106 68 L112 72 M110 80 L116 82" fill="none" strokeWidth={2.5} />
        <circle cx="106" cy="100" r="12" fill="#7d93b3" />
        <path d="M34 46 C30 26 44 16 60 16 C76 16 90 26 86 46 L90 54 L80 56 L74 62 L60 60 L46 62 L40 56 L30 54 Z" fill="#e9eef5" />
        <path d="M40 40 C40 30 50 28 58 32 C66 28 76 30 78 40 C80 52 70 58 58 58 C48 58 38 52 40 40 Z" fill="#7d93b3" />
        <path d="M44 48 Q58 44 72 48 Q68 58 58 58 Q48 58 44 48 Z" fill="#3a1d2a" strokeWidth={2.5} />
        <path d="M47 48 L50 54 L53 47 Z M63 47 L66 54 L69 48 Z" fill="#ffffff" strokeWidth={1.5} />
        <path d="M40 26 L36 4 L47 15 L53 2 L60 13 L67 2 L73 15 L84 4 L80 26 Z" fill="#bfeaff" />
        <path d="M44 22 L76 22" fill="none" stroke="#7fd3ff" strokeWidth={2} />
      </g>
      <path d="M57 15 L60 9 L63 15 L60 20 Z" fill="#2b8fd6" stroke={INK} strokeWidth={1.5} />
      <Eye x={51} y={39} r={4.5} glow="#5fe0ff" angry />
      <Eye x={67} y={39} r={4.5} glow="#5fe0ff" angry />
    </CharacterSvg>
  );
}
