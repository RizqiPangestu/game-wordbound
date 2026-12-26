import { CharacterSvg, Eye, INK, ink } from "./parts";

export function Scorpion() {
  const tail = "M86 88 C102 82 104 58 92 42 C84 32 70 30 62 36";
  return (
    <CharacterSvg shadow={44}>
      <path d={tail} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" />
      <path d={tail} fill="none" stroke="#d9822b" strokeWidth={9} strokeLinecap="round" />
      <g {...ink}>
        <path d="M60 36 C54 32 50 38 54 44 L62 40 Z" fill="#7a3a12" />
        <path d="M48 98 L38 110 M58 100 L54 112 M74 100 L78 112 M84 98 L94 110" fill="none" strokeWidth={4} />
        <ellipse cx="66" cy="92" rx="28" ry="13" fill="#d9822b" />
        <path d="M60 80 L60 104 M72 80 L72 104 M84 84 L84 100" fill="none" strokeWidth={2} />
        <path d="M42 86 L28 76" fill="none" strokeWidth={6} />
        <path d="M14 72 C8 60 20 52 28 60 L22 66 L30 70 C26 80 16 80 14 72 Z" fill="#e29342" />
        <path d="M42 96 L26 98" fill="none" strokeWidth={6} />
        <path d="M10 98 C4 88 14 80 22 86 L18 92 L26 94 C24 104 14 106 10 98 Z" fill="#e29342" />
        <ellipse cx="44" cy="90" rx="10" ry="9" fill="#e29342" />
      </g>
      <Eye x={40} y={84} r={4} angry />
      <Eye x={49} y={83} r={4} angry />
    </CharacterSvg>
  );
}

export function Cactus() {
  return (
    <CharacterSvg shadow={34}>
      <g {...ink}>
        <ellipse cx="60" cy="110" rx="32" ry="6" fill="#e8c27a" />
        <path d="M44 108 L44 42 C44 24 76 24 76 42 L76 108 Z" fill="#4c9a4c" />
        <path d="M54 34 L54 106 M66 34 L66 106" fill="none" stroke="#3b7d3b" strokeWidth={2.5} />
        <path d="M44 76 L32 76 C24 76 22 70 22 62 L22 50 C22 44 32 44 32 50 L32 64 L44 64 Z" fill="#4c9a4c" />
        <path d="M76 66 L88 66 C96 66 98 60 98 52 L98 40 C98 34 88 34 88 40 L88 54 L76 54 Z" fill="#4c9a4c" />
        <path d="M60 26 C54 16 60 10 64 16 C68 10 76 16 70 24 C78 24 76 32 68 30 C66 36 58 34 60 26 Z" fill="#ff7aa8" strokeWidth={2.5} />
        <path d="M50 64 L54 60 L58 64 L62 60 L66 64 L70 60" fill="none" strokeWidth={2.5} />
      </g>
      <path d="M40 54 L36 52 M40 88 L36 88 M80 80 L84 78 M80 96 L84 98 M24 56 L20 56 M96 46 L100 46 M50 98 L48 102 M72 40 L76 38" stroke="#f3eed7" strokeWidth={2} strokeLinecap="round" />
      <Eye x={53} y={48} r={5} angry />
      <Eye x={67} y={48} r={5} angry look={-1} />
    </CharacterSvg>
  );
}

export function Wyrm() {
  return (
    <CharacterSvg shadow={48}>
      <g {...ink}>
        <path d="M70 104 C72 76 78 54 64 34 L38 40 C50 56 46 80 44 104 Z" fill="#c98f4e" />
        <path d="M46 92 L70 92 M48 78 L72 76 M48 62 L70 58" fill="none" stroke="#9b6a35" strokeWidth={3} />
        <path d="M4 112 C18 92 102 92 116 112 Z" fill="#e8c27a" />
        <path d="M24 104 C34 98 44 98 52 102 M72 102 C82 98 92 100 98 106" fill="none" stroke="#c9a05a" strokeWidth={2.5} />
        <ellipse cx="50" cy="34" rx="25" ry="21" fill="#d9a15e" />
        <circle cx="34" cy="38" r="13" fill="#5a1f1f" />
        <path d="M26 30 L29 35 L32 28 L35 34 L39 28 L41 34 M26 46 L30 42 L33 48 L37 42 L40 48" fill="#fff" strokeWidth={1.5} />
      </g>
      <Eye x={54} y={22} r={4.5} glow="#ffd84a" angry />
      <Eye x={66} y={26} r={4.5} glow="#ffd84a" angry look={1} />
    </CharacterSvg>
  );
}

export function Mummy() {
  return (
    <CharacterSvg shadow={32}>
      <g {...ink}>
        <path d="M46 98 L44 112 L56 112 L56 98 Z M64 98 L64 112 L76 112 L74 98 Z" fill="#e9dfc6" />
        <path d="M38 102 L40 64 C40 54 80 54 80 64 L82 102 Z" fill="#e9dfc6" />
        <path d="M40 70 L80 78 M40 82 L82 72 M39 92 L82 88 M40 100 L80 96" fill="none" stroke="#c9bc98" strokeWidth={2.5} />
        <path d="M44 68 L14 74 L16 84 L44 80 Z" fill="#e9dfc6" />
        <path d="M24 78 C22 88 26 94 22 100" fill="none" stroke="#e9dfc6" strokeWidth={4} />
        <path d="M76 70 L48 88 L52 96 L80 80 Z" fill="#e9dfc6" />
        <path d="M40 40 C40 22 50 16 60 16 C72 16 80 24 80 40 C80 52 72 58 60 58 C48 58 40 52 40 40 Z" fill="#efe6cf" />
        <path d="M41 30 L79 36 M40 44 L80 40 M44 52 L76 50" fill="none" stroke="#c9bc98" strokeWidth={2.5} />
        <path d="M46 34 C50 32 58 34 60 38 C58 42 50 42 46 40 Z" fill="#1d1a14" strokeWidth={2} />
      </g>
      <circle cx="53" cy="37" r="2.8" fill="#ffd84a" />
      <circle cx="53" cy="37" r="5" fill="#ffd84a" opacity={0.3} />
    </CharacterSvg>
  );
}

export function Jackal() {
  return (
    <CharacterSvg shadow={34}>
      <path d="M92 6 L92 112" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M92 6 L92 112" stroke="#7a5a2f" strokeWidth={3} strokeLinecap="round" />
      <g {...ink}>
        <path d="M92 2 L86 16 L92 22 L98 16 Z" fill="#e6b33a" />
        <path d="M46 98 L44 112 L56 112 L56 98 Z M64 98 L64 112 L76 112 L74 98 Z" fill="#2c2840" />
        <path d="M42 96 C40 74 46 60 60 58 C74 60 80 74 78 96 Z" fill="#3a3550" />
        <path d="M40 92 L80 92 L86 106 L34 106 Z" fill="#f4ecd4" />
        <path d="M40 92 L80 92 L80 97 L40 97 Z" fill="#e6b33a" strokeWidth={2} />
        <path d="M44 62 C52 70 68 70 76 62 L78 68 C68 78 52 78 42 68 Z" fill="#e6b33a" />
        <path d="M76 70 L90 74" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M76 70 L90 74" fill="none" stroke="#3a3550" strokeWidth={5} />
        <circle cx="92" cy="74" r="5" fill="#2c2840" />
        <path d="M56 26 L52 2 L66 22 Z M68 26 L76 4 L78 30 Z" fill="#2c2840" />
        <path d="M44 36 C44 24 54 20 62 22 C72 24 76 34 74 44 C72 54 62 56 54 54 L28 50 C22 48 22 42 28 40 Z" fill="#2c2840" />
        <circle cx="24" cy="44" r="3" fill={INK} />
        <path d="M30 50 L44 52" fill="none" strokeWidth={2} />
      </g>
      <path d="M44 36 L60 34" stroke="#e6b33a" strokeWidth={2} />
      <Eye x={52} y={39} r={4} glow="#ffd84a" angry />
    </CharacterSvg>
  );
}

export function Sphinx() {
  return (
    <CharacterSvg shadow={54}>
      <g {...ink}>
        <path d="M104 96 C118 92 118 76 110 74 C106 74 104 80 108 84" fill="none" stroke={INK} strokeWidth={4} />
        <path d="M30 112 C30 88 52 78 80 78 C100 78 114 92 112 112 Z" fill="#d9a85a" />
        <path d="M6 112 L6 102 C6 96 40 96 46 100 L46 112 Z" fill="#e3b46a" />
        <path d="M12 104 L12 112 M20 104 L20 112" fill="none" strokeWidth={2} />
        <path d="M18 30 C18 8 64 4 68 28 L74 74 L60 68 L46 78 L32 68 L14 74 Z" fill="#2f5bb0" />
        <path d="M18 40 L14 74 M24 44 L22 70 M66 40 L72 72 M60 46 L62 68" fill="none" stroke="#e6b33a" strokeWidth={3} />
        <path d="M26 30 C26 20 58 20 58 30 L58 54 C58 66 26 66 26 54 Z" fill="#e3b46a" />
        <path d="M22 24 C34 16 52 16 62 24" fill="none" stroke="#e6b33a" strokeWidth={4} />
        <path d="M38 64 L46 64 L45 80 L39 80 Z" fill="#2f5bb0" />
        <path d="M42 14 C40 10 44 6 46 10 C46 14 44 18 42 14 Z" fill="#e6b33a" strokeWidth={2} />
        <path d="M36 56 Q42 59 48 56" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={35} y={40} r={4.5} glow="#4dd6ff" angry />
      <Eye x={49} y={40} r={4.5} glow="#4dd6ff" angry look={1} />
    </CharacterSvg>
  );
}
