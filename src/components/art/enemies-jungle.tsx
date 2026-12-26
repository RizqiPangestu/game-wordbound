import { CharacterSvg, Eye, INK, ink } from "./parts";

export function Vinesnake() {
  return (
    <CharacterSvg shadow={38}>
      <g {...ink}>
        <ellipse cx="64" cy="100" rx="38" ry="11" fill="#4c9f38" />
        <ellipse cx="66" cy="88" rx="29" ry="10" fill="#5cb544" />
        <path d="M80 86 C92 68 84 52 66 46 L52 56 C64 60 70 70 64 84 Z" fill="#6cc852" />
        <path d="M70 60 L76 64 M72 70 L79 72 M70 79 L77 80" fill="none" stroke="#3f8a2e" strokeWidth={2} />
        <path d="M28 44 C28 30 44 22 58 26 C72 30 76 46 68 54 C60 62 40 62 30 56 Z" fill="#7bd65c" />
        <path d="M33 53 Q46 59 60 54" fill="none" strokeWidth={2.5} />
        <path d="M31 55 L17 58 M17 58 L11 54 M17 58 L12 63" fill="none" stroke="#e5484d" strokeWidth={2.5} />
        <path d="M50 26 C52 12 68 8 74 14 C68 24 60 27 50 26 Z" fill="#3f8f2f" />
        <path d="M54 24 C60 18 66 15 72 15" fill="none" strokeWidth={2} />
      </g>
      <circle cx="46" cy="96" r="3" fill="#3f8a2e" />
      <circle cx="84" cy="100" r="3" fill="#3f8a2e" />
      <circle cx="64" cy="104" r="2.5" fill="#3f8a2e" />
      <Eye x={40} y={39} r={6} angry />
      <Eye x={55} y={37} r={6} angry />
    </CharacterSvg>
  );
}

export function BogFrog() {
  return (
    <CharacterSvg shadow={44}>
      <g {...ink}>
        <ellipse cx="26" cy="106" rx="12" ry="6" fill="#62822c" />
        <ellipse cx="94" cy="106" rx="12" ry="6" fill="#62822c" />
        <path d="M16 104 C12 76 28 56 60 56 C92 56 108 76 104 104 Z" fill="#7d9c3b" />
        <ellipse cx="58" cy="92" rx="27" ry="13" fill="#dbe4a3" />
        <circle cx="38" cy="54" r="15" fill="#7d9c3b" />
        <circle cx="78" cy="52" r="15" fill="#7d9c3b" />
        <path d="M24 74 Q56 92 92 72" fill="none" strokeWidth={3.5} />
        <ellipse cx="58" cy="44" rx="14" ry="5" fill="#4caf50" />
        <path d="M58 44 L66 40" fill="none" strokeWidth={2} />
        <circle cx="54" cy="40" r="4" fill="#ff8fb8" strokeWidth={2} />
      </g>
      <circle cx="88" cy="68" r="3" fill="#5c7a26" />
      <circle cx="24" cy="86" r="2.5" fill="#5c7a26" />
      <circle cx="96" cy="84" r="2" fill="#5c7a26" />
      <Eye x={38} y={53} r={9} angry />
      <Eye x={78} y={51} r={9} angry />
    </CharacterSvg>
  );
}

export function Monkey() {
  return (
    <CharacterSvg shadow={32}>
      <path d="M84 98 C108 94 110 64 96 62 C88 62 88 72 96 72" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M84 98 C108 94 110 64 96 62 C88 62 88 72 96 72" fill="none" stroke="#8b5a33" strokeWidth={4} strokeLinecap="round" />
      <g {...ink}>
        <ellipse cx="50" cy="108" rx="8" ry="5" fill="#6e4426" />
        <ellipse cx="72" cy="108" rx="8" ry="5" fill="#6e4426" />
        <ellipse cx="62" cy="88" rx="22" ry="20" fill="#8b5a33" />
        <ellipse cx="60" cy="92" rx="13" ry="13" fill="#e8c39e" />
        <circle cx="34" cy="46" r="10" fill="#8b5a33" />
        <circle cx="34" cy="46" r="5" fill="#e8c39e" strokeWidth={2} />
        <circle cx="86" cy="46" r="10" fill="#8b5a33" />
        <circle cx="86" cy="46" r="5" fill="#e8c39e" strokeWidth={2} />
        <circle cx="60" cy="48" r="24" fill="#8b5a33" />
        <path d="M41 50 C41 37 53 35 60 41 C67 35 79 37 79 50 C81 64 71 70 60 70 C49 70 39 64 41 50 Z" fill="#e8c39e" />
        <path d="M49 59 Q60 69 71 59 Z" fill="#fff" />
        <path d="M44 80 Q32 78 28 66" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M44 80 Q32 78 28 66" fill="none" stroke="#8b5a33" strokeWidth={4} />
        <path d="M20 70 C16 54 28 44 36 48 C28 54 28 62 32 72 Z" fill="#ffd84a" />
        <circle cx="28" cy="66" r="5" fill="#8b5a33" />
      </g>
      <Eye x={52} y={49} r={5.5} />
      <Eye x={68} y={49} r={5.5} />
    </CharacterSvg>
  );
}

export function Spider() {
  const legs = [
    "M52 84 Q30 60 16 74",
    "M50 88 Q24 76 10 92",
    "M52 92 Q28 94 18 110",
    "M56 96 Q42 104 36 112",
  ];
  return (
    <CharacterSvg shadow={40}>
      {legs.map((d) => (
        <g key={d}>
          <path d={d} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
          <path d={d} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" transform="translate(124 0) scale(-1 1)" />
        </g>
      ))}
      <g {...ink}>
        <ellipse cx="72" cy="74" rx="28" ry="24" fill="#5b2a86" />
        <path d="M66 62 L78 62 L72 73 L78 84 L66 84 L72 73 Z" fill="#e5484d" strokeWidth={2} />
        <circle cx="50" cy="88" r="17" fill="#6d35a0" />
        <path d="M42 100 L40 109 L46 102 Z M52 101 L52 110 L56 102 Z" fill="#fff" strokeWidth={2} />
      </g>
      <Eye x={42} y={84} r={4.5} glow="#ff5468" />
      <Eye x={53} y={81} r={4.5} glow="#ff5468" />
      <Eye x={44} y={93} r={3} glow="#ff5468" />
      <Eye x={55} y={91} r={3} glow="#ff5468" />
    </CharacterSvg>
  );
}

export function Beetle() {
  return (
    <CharacterSvg shadow={44}>
      <g {...ink}>
        <path d="M44 96 L36 110 M62 98 L60 112 M84 96 L92 110" fill="none" strokeWidth={5} />
        <path d="M28 96 C28 64 50 48 76 52 C100 56 108 78 104 96 Z" fill="#2d4a7a" />
        <path d="M70 54 L68 96" fill="none" />
        <path d="M50 64 C60 58 72 58 80 62" fill="none" stroke="#7aa2e3" strokeWidth={3} />
        <path d="M12 92 C10 78 22 70 34 72 C40 80 40 92 34 98 C26 101 14 99 12 92 Z" fill="#1f355a" />
        <path d="M18 76 C8 64 6 48 12 40 C17 52 24 62 32 70 Z" fill="#d9c387" />
        <path d="M28 70 C26 64 30 58 34 58 C34 64 32 68 30 72 Z" fill="#d9c387" strokeWidth={2} />
      </g>
      <Eye x={24} y={84} r={4.5} glow="#ffd84a" angry />
    </CharacterSvg>
  );
}

export function Gorilla() {
  return (
    <CharacterSvg shadow={50}>
      <g {...ink}>
        <path d="M20 112 C14 84 26 56 60 52 C94 56 106 84 100 112 Z" fill="#3b3b44" />
        <path d="M76 60 C92 66 100 84 100 102 C92 88 84 74 76 60 Z" fill="#9aa0ab" strokeWidth={2} />
        <path d="M42 70 C50 64 70 64 78 70 C80 86 72 96 60 96 C48 96 40 86 42 70 Z" fill="#5c5c68" />
        <path d="M30 66 C16 74 10 90 14 102" fill="none" stroke={INK} strokeWidth={16} />
        <path d="M30 66 C16 74 10 90 14 102" fill="none" stroke="#3b3b44" strokeWidth={10} />
        <circle cx="16" cy="104" r="12" fill="#4a4a55" />
        <path d="M10 100 L14 106 M16 98 L20 104" fill="none" strokeWidth={2} />
        <path d="M90 66 C104 74 110 90 106 102" fill="none" stroke={INK} strokeWidth={16} />
        <path d="M90 66 C104 74 110 90 106 102" fill="none" stroke="#3b3b44" strokeWidth={10} />
        <circle cx="104" cy="104" r="12" fill="#4a4a55" />
        <path d="M36 48 C34 26 48 16 60 16 C72 16 86 26 84 48 C84 58 72 64 60 64 C48 64 36 58 36 48 Z" fill="#3b3b44" />
        <path d="M42 44 C42 34 52 32 60 36 C68 32 78 34 78 44 C80 56 70 60 60 60 C50 60 40 56 42 44 Z" fill="#6e6a73" />
        <path d="M42 34 Q60 27 78 34" fill="none" strokeWidth={5} />
        <path d="M50 54 Q60 49 70 54" fill="none" strokeWidth={2.5} />
        <path d="M55 47 L56 49 M65 47 L64 49" fill="none" strokeWidth={2} />
        <path d="M42 22 L38 6 L49 15 L54 0 L60 13 L66 0 L71 15 L82 6 L78 22 Z" fill="#4caf50" />
        <circle cx="60" cy="16" r="4.5" fill="#ff5a5a" strokeWidth={2} />
      </g>
      <Eye x={51} y={40} r={4.5} glow="#ff5a3c" angry />
      <Eye x={69} y={40} r={4.5} glow="#ff5a3c" angry />
    </CharacterSvg>
  );
}
