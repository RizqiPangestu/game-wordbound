import { CharacterSvg, Eye, INK, ink } from "./parts";

export function Guard() {
  return (
    <CharacterSvg shadow={34}>
      <path d="M98 10 L98 112" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M98 10 L98 112" stroke="#8a5a2b" strokeWidth={3} strokeLinecap="round" />
      <g {...ink}>
        <path d="M98 2 L92 18 L104 18 Z" fill="#cbd3dc" />
        <path d="M46 98 L44 112 L56 112 L56 98 Z M64 98 L64 112 L76 112 L74 98 Z" fill="#9aa5b1" />
        <path d="M40 100 L40 66 C40 58 80 58 80 66 L80 100 Z" fill="#b8c2cc" />
        <path d="M48 64 L72 64 L72 100 L48 100 Z" fill="#b3283b" strokeWidth={2.5} />
        <path d="M60 70 L60 92 M52 78 L68 78" fill="none" stroke="#e6b33a" strokeWidth={3} />
        <path d="M80 70 L96 76" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M80 70 L96 76" fill="none" stroke="#b8c2cc" strokeWidth={5} />
        <path d="M12 64 L42 64 L42 86 C42 100 27 108 27 108 C27 108 12 100 12 86 Z" fill="#2f5bb0" />
        <path d="M27 70 L27 98 M17 80 L37 80" fill="none" stroke="#e6b33a" strokeWidth={3} />
        <path d="M58 22 C58 10 72 4 80 10 C70 12 64 16 62 24 Z" fill="#d64545" />
        <path d="M40 48 C40 24 80 24 80 48 L80 60 L40 60 Z" fill="#cbd3dc" />
        <path d="M60 26 L60 60" fill="none" strokeWidth={2} />
        <path d="M44 42 L76 42 L76 48 L44 48 Z" fill="#1d1d26" strokeWidth={2.5} />
      </g>
      <circle cx="52" cy="45" r="2.5" fill="#66e6ff" />
      <circle cx="68" cy="45" r="2.5" fill="#66e6ff" />
    </CharacterSvg>
  );
}

export function Jester() {
  return (
    <CharacterSvg shadow={32}>
      <g {...ink}>
        <path d="M48 98 L46 110 L34 108 C34 114 46 116 54 112 L56 98 Z" fill="#7b3fb0" />
        <path d="M64 98 L64 112 C72 116 84 114 86 108 L74 110 L72 98 Z" fill="#e6b33a" />
        <path d="M40 100 L44 64 L76 64 L80 100 Z" fill="#7b3fb0" />
        <path d="M60 64 L60 100 L80 100 L76 64 Z" fill="#e6b33a" />
        <path d="M60 72 L66 80 L60 88 L54 80 Z" fill="#d64545" strokeWidth={2} />
        <path d="M40 64 L46 72 L52 64 L58 72 L62 64 L68 72 L74 64 L80 64 L74 58 L46 58 Z" fill="#f4ecd4" strokeWidth={2.5} />
        <path d="M44 70 L28 58" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M44 70 L28 58" fill="none" stroke="#7b3fb0" strokeWidth={4} />
        <path d="M76 70 L92 58" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M76 70 L92 58" fill="none" stroke="#e6b33a" strokeWidth={4} />
        <circle cx="26" cy="56" r="5" fill="#f6d7c3" />
        <circle cx="94" cy="56" r="5" fill="#f6d7c3" />
        <circle cx="60" cy="46" r="16" fill="#fbeee6" />
        <path d="M44 38 C38 22 24 20 14 28 C26 28 32 34 40 44 Z" fill="#7b3fb0" />
        <path d="M76 38 C82 22 96 20 106 28 C94 28 88 34 80 44 Z" fill="#e6b33a" />
        <path d="M46 36 C48 16 72 16 74 36 C66 32 54 32 46 36 Z" fill="#d64545" />
        <path d="M50 52 Q60 60 70 52" fill="#d64545" strokeWidth={2} />
        <circle cx="14" cy="28" r="4" fill="#ffd84a" strokeWidth={2} />
        <circle cx="106" cy="28" r="4" fill="#ffd84a" strokeWidth={2} />
        <circle cx="60" cy="16" r="4" fill="#ffd84a" strokeWidth={2} />
        <circle cx="22" cy="40" r="4.5" fill="#38bdf8" strokeWidth={2} />
        <circle cx="34" cy="30" r="4.5" fill="#84cc16" strokeWidth={2} />
        <circle cx="98" cy="40" r="4.5" fill="#f97316" strokeWidth={2} />
      </g>
      <path d="M50 38 L52 42 M70 38 L68 42" stroke="#7b3fb0" strokeWidth={2} />
      <Eye x={53} y={45} r={4} />
      <Eye x={67} y={45} r={4} />
    </CharacterSvg>
  );
}

export function Gargoyle() {
  return (
    <CharacterSvg shadow={44}>
      <g {...ink}>
        <path d="M36 70 C20 50 4 50 0 62 C8 62 10 70 8 76 C16 72 22 76 22 84 Z" fill="#6f747d" />
        <path d="M84 70 C100 50 116 50 120 62 C112 62 110 70 112 76 C104 72 98 76 98 84 Z" fill="#6f747d" />
        <path d="M30 108 C26 86 40 66 62 66 C84 68 94 88 90 108 Z" fill="#8a8f98" />
        <path d="M44 84 L50 92 L46 100 M76 80 L72 90" fill="none" strokeWidth={2} />
        <path d="M30 106 L24 112 L36 112 Z M90 106 L96 112 L84 112 Z" fill="#6f747d" strokeWidth={2.5} />
        <path d="M44 34 C38 26 38 16 44 10 C46 18 50 24 54 30 Z M76 34 C82 26 82 16 76 10 C74 18 70 24 66 30 Z" fill="#c9bfa8" />
        <path d="M36 52 C36 34 48 28 60 28 C74 28 84 36 84 52 C84 64 74 70 60 70 C46 70 36 64 36 52 Z" fill="#9aa0a8" />
        <path d="M46 60 Q60 68 74 60" fill="none" strokeWidth={2.5} />
        <path d="M50 61 L52 66 L54 62 M66 62 L68 66 L70 61" fill="#fff" strokeWidth={1.5} />
        <path d="M54 54 L58 52 L62 52 L66 54" fill="none" strokeWidth={2} />
      </g>
      <Eye x={51} y={46} r={5} glow="#ff9a2e" angry />
      <Eye x={69} y={46} r={5} glow="#ff9a2e" angry look={1} />
    </CharacterSvg>
  );
}

export function Mage() {
  return (
    <CharacterSvg shadow={34}>
      <circle cx="24" cy="68" r="12" fill="#ff7ad9" opacity={0.3} />
      <g {...ink}>
        <path d="M34 112 L44 60 L76 60 L88 112 Z" fill="#2f4ea8" />
        <path d="M36 104 L86 104" fill="none" stroke="#e6b33a" strokeWidth={3} />
        <path d="M44 66 L28 70" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M44 66 L28 70" fill="none" stroke="#2f4ea8" strokeWidth={5} />
        <circle cx="24" cy="68" r="7" fill="#ffb3ec" />
        <circle cx="60" cy="46" r="15" fill="#f2c29b" />
        <path d="M46 50 C46 80 74 80 74 50 C68 56 52 56 46 50 Z" fill="#f2f0ea" />
        <path d="M52 52 C56 50 64 50 68 52" fill="none" strokeWidth={2} />
        <path d="M38 38 L82 38 L76 32 L64 2 L54 22 L44 32 Z" fill="#2f4ea8" />
        <path d="M38 38 L82 38" fill="none" strokeWidth={4} />
      </g>
      <path d="M60 22 L61.5 25.5 L65 26 L62.5 28.5 L63 32 L60 30.3 L57 32 L57.5 28.5 L55 26 L58.5 25.5 Z" fill="#ffd84a" />
      <path d="M52 76 L53 78 L55 78 L53.5 79.5 L54 81.5 L52 80.4 L50 81.5 L50.5 79.5 L49 78 L51 78 Z M72 90 L73 92 L75 92 L73.5 93.5 L74 95.5 L72 94.4 L70 95.5 L70.5 93.5 L69 92 L71 92 Z" fill="#ffd84a" />
      <Eye x={54} y={44} r={4} angry />
      <Eye x={66} y={44} r={4} angry look={-1} />
    </CharacterSvg>
  );
}

export function Golem() {
  return (
    <CharacterSvg shadow={46}>
      <g {...ink}>
        <path d="M40 96 L38 112 L56 112 L56 96 Z M64 96 L64 112 L82 112 L80 96 Z" fill="#5b6773" />
        <path d="M32 56 L88 56 L86 98 L34 98 Z" fill="#6f7c88" />
        <path d="M14 58 L32 58 L32 92 L14 92 Z" fill="#5f6b77" />
        <path d="M10 92 L34 92 L34 106 L10 106 Z" fill="#7f8c98" />
        <path d="M88 58 L106 58 L106 92 L88 92 Z" fill="#5f6b77" />
        <path d="M86 92 L110 92 L110 106 L86 106 Z" fill="#7f8c98" />
        <path d="M44 28 L76 28 L76 56 L44 56 Z" fill="#7f8c98" />
        <path d="M48 38 L72 38 L72 44 L48 44 Z" fill="#1d1d26" strokeWidth={2.5} />
        <circle cx="60" cy="76" r="9" fill="#ff9a2e" />
      </g>
      <circle cx="60" cy="76" r="15" fill="#ff9a2e" opacity={0.25} />
      <rect x="50" y="39" width="20" height="4" fill="#ff9a2e" />
      {[[38, 62], [82, 62], [38, 92], [82, 92], [18, 62], [102, 62]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} fill={INK} />
      ))}
    </CharacterSvg>
  );
}

export function ShadowKing() {
  return (
    <CharacterSvg shadow={50}>
      <circle cx="60" cy="60" r="56" fill="#7b3fb0" opacity={0.12} />
      <path d="M12 104 L30 30" stroke="#b77dff" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
      <path d="M12 104 L30 30" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M12 104 L30 30" stroke="#3d3554" strokeWidth={4} strokeLinecap="round" />
      <g {...ink}>
        <path d="M6 96 L24 102 M14 92 L12 108" fill="none" stroke="#e6b33a" strokeWidth={4} />
        <path d="M18 112 C22 70 36 50 60 46 C84 50 98 70 102 112 Z" fill="#2a1840" />
        <path d="M30 112 C34 80 44 62 60 60 C76 62 86 80 90 112 Z" fill="#6a2c9c" strokeWidth={2} />
        <path d="M42 108 L44 66 C48 58 72 58 76 66 L78 108 Z" fill="#1c1428" />
        <path d="M50 72 L70 72 L66 86 L54 86 Z" fill="#3d3554" strokeWidth={2} />
        <path d="M44 72 L22 92" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M44 72 L22 92" fill="none" stroke="#1c1428" strokeWidth={5} />
        <circle cx="60" cy="44" r="17" fill="#15101f" />
        <path d="M41 32 L43 14 L50 23 L56 8 L60 21 L64 8 L70 23 L77 14 L79 32 Z" fill="#e6b33a" />
        <circle cx="60" cy="26" r="3" fill="#e5484d" strokeWidth={1.5} />
      </g>
      <path d="M48 42 L57 46 L48 47 Z M72 42 L63 46 L72 47 Z" fill="#ffe14d" />
      <path d="M52 54 Q60 50 68 54" stroke="#ffe14d" strokeWidth={1.5} fill="none" />
    </CharacterSvg>
  );
}
