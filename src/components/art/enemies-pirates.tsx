import { CharacterSvg, Eye, INK, ink } from "./parts";

export function Crab() {
  return (
    <CharacterSvg shadow={44}>
      <g {...ink}>
        <path d="M40 94 L28 108 M48 98 L42 110 M80 94 L92 108 M72 98 L78 110" fill="none" strokeWidth={4} />
        <path d="M50 74 L48 56 M70 74 L72 56" fill="none" strokeWidth={4} />
        <ellipse cx="60" cy="86" rx="32" ry="18" fill="#e2553f" />
        <path d="M44 82 Q60 76 76 82" fill="none" stroke="#f08a6f" strokeWidth={3} />
        <path d="M54 92 Q60 88 66 92" fill="none" strokeWidth={2.5} />
        <path d="M32 82 L20 70" fill="none" strokeWidth={6} />
        <path d="M4 64 C2 48 18 42 26 52 L18 58 L28 62 C24 74 8 76 4 64 Z" fill="#e2553f" />
        <path d="M88 82 L100 70" fill="none" strokeWidth={6} />
        <path d="M116 64 C118 48 102 42 94 52 L102 58 L92 62 C96 74 112 76 116 64 Z" fill="#e2553f" />
      </g>
      <Eye x={48} y={52} r={6.5} angry />
      <Eye x={72} y={52} r={6.5} angry look={-1} />
    </CharacterSvg>
  );
}

export function Parrot() {
  return (
    <CharacterSvg shadow={28}>
      <g {...ink}>
        <path d="M66 92 L84 116 L72 116 L60 98 Z" fill="#2f6fd6" />
        <path d="M60 94 L70 116 L60 116 L54 98 Z" fill="#f5c542" />
        <path d="M52 108 L48 114 M58 108 L58 114" fill="none" stroke="#7a7a7a" strokeWidth={3} />
        <path d="M44 104 C36 82 42 56 62 52 C80 54 84 80 76 104 Z" fill="#e5484d" />
        <path d="M64 66 C80 70 84 90 74 102 C66 94 62 80 64 66 Z" fill="#2f6fd6" />
        <path d="M66 74 C74 78 76 84 74 88" fill="none" stroke="#f5c542" strokeWidth={4} />
        <circle cx="56" cy="42" r="18" fill="#e5484d" />
        <ellipse cx="50" cy="42" rx="8" ry="9" fill="#fff" strokeWidth={2} />
        <path d="M40 40 C29 40 27 52 33 59 C35 52 39 50 44 50 Z" fill="#f5c542" />
        <path d="M44 50 C40 52 38 55 36 56" fill="none" strokeWidth={2} />
        <path d="M36 28 C44 15 70 15 76 28 C66 23 48 23 36 28 Z" fill="#23232e" />
        <circle cx="56" cy="22" r="3" fill="#fff" strokeWidth={1.5} />
      </g>
      <Eye x={50} y={41} r={4.2} angry />
    </CharacterSvg>
  );
}

export function Swabbie() {
  return (
    <CharacterSvg shadow={34}>
      <path d="M28 20 L40 108" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M28 20 L40 108" stroke="#a0693a" strokeWidth={4} strokeLinecap="round" />
      <g {...ink}>
        <path d="M30 104 L26 114 M36 104 L34 115 M42 104 L42 115 M48 104 L50 114" fill="none" stroke="#c9c9c9" strokeWidth={4} />
        <path d="M30 100 L50 100 L50 106 L30 106 Z" fill="#8a8a8a" strokeWidth={2} />
        <path d="M48 98 L46 110 L58 110 L58 98 Z M66 98 L66 110 L78 110 L76 98 Z" fill="#2f4d7a" />
        <ellipse cx="62" cy="82" rx="24" ry="21" fill="#fff" />
        <path d="M40 74 Q62 69 84 74 M38 84 Q62 79 86 84 M41 94 Q62 89 83 94" fill="none" stroke="#d64545" strokeWidth={4} />
        <path d="M42 74 L34 76" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M42 74 L34 76" fill="none" stroke="#fff" strokeWidth={4} />
        <circle cx="34" cy="76" r="5.5" fill="#f2c29b" />
        <circle cx="60" cy="44" r="19" fill="#f2c29b" />
        <path d="M41 40 C41 21 79 21 79 40 C66 34 54 34 41 40 Z" fill="#d64545" />
        <path d="M78 34 L90 30 L86 40 Z" fill="#d64545" strokeWidth={2} />
        <path d="M43 50 C47 65 73 65 77 50 C70 57 50 57 43 50 Z" fill="#6b4a33" />
        <circle cx="56" cy="50" r="4" fill="#e8a582" strokeWidth={2} />
        <circle cx="79" cy="49" r="3" fill="none" stroke="#e6b33a" strokeWidth={2} />
      </g>
      <Eye x={52} y={43} r={4.5} angry />
      <Eye x={65} y={43} r={4.5} angry look={-1} />
    </CharacterSvg>
  );
}

export function Octopus() {
  const tentacles = [
    "M36 82 C24 94 20 110 34 112 C30 104 36 98 44 90",
    "M48 88 C42 100 44 112 54 112 C50 106 52 98 56 90",
    "M62 90 C62 102 66 112 76 110 C70 104 70 98 70 90",
    "M76 86 C82 98 90 108 102 104 C92 100 88 94 84 84",
    "M86 80 C98 86 110 84 112 72 C104 78 98 78 90 74",
  ];
  return (
    <CharacterSvg shadow={40}>
      <g {...ink}>
        {tentacles.map((d) => (
          <path key={d} d={d} fill="#8e4fbb" />
        ))}
        <path d="M30 70 C26 40 40 18 62 18 C86 18 98 40 94 70 C90 90 34 90 30 70 Z" fill="#9b5cc4" />
        <path d="M36 32 C48 26 80 24 92 40" fill="none" stroke={INK} strokeWidth={3} />
        <circle cx="78" cy="30" r="4" fill="#b98ad9" strokeWidth={0} />
        <circle cx="40" cy="44" r="3" fill="#b98ad9" strokeWidth={0} />
        <path d="M66 56 C66 48 82 46 84 56 C84 64 68 66 66 56 Z" fill="#1d1d26" />
        <path d="M56 74 Q60 70 64 74" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={48} y={56} r={8} angry />
    </CharacterSvg>
  );
}

export function Shark() {
  return (
    <CharacterSvg shadow={38}>
      <g {...ink}>
        <path d="M70 60 L86 34 L84 64 Z" fill="#6f8296" />
        <path d="M46 98 L44 112 L56 112 L56 98 Z M64 98 L64 112 L76 112 L74 98 Z" fill="#2f4d7a" />
        <path d="M38 102 C34 82 40 62 60 58 C82 62 88 82 84 102 Z" fill="#7d8fa3" />
        <path d="M48 102 C46 86 52 72 62 70 C72 74 76 88 74 102 Z" fill="#e6ecf2" />
        <path d="M38 96 L84 96 L84 104 L38 104 Z" fill="#c08a3e" strokeWidth={2.5} />
        <path d="M40 68 C28 72 22 82 24 92 C32 86 38 80 44 76 Z" fill="#6f8296" />
        <path d="M80 68 C92 72 98 82 96 92 C88 86 82 80 76 76 Z" fill="#6f8296" />
        <path d="M14 36 C14 27 30 27 40 30 L80 30 C90 27 106 27 106 36 C106 45 92 45 80 42 L74 58 L46 58 L40 42 C28 45 14 45 14 36 Z" fill="#8ea0b4" />
        <path d="M46 49 L74 49 L72 56 L48 56 Z" fill="#fff" strokeWidth={2.5} />
        <path d="M48 49 L51 53 L54 49 L57 53 L60 49 L63 53 L66 49 L69 53 L72 49" fill="none" strokeWidth={1.5} />
      </g>
      <Eye x={20} y={36} r={5} angry />
      <Eye x={100} y={36} r={5} angry look={-1} />
    </CharacterSvg>
  );
}

export function Captain() {
  return (
    <CharacterSvg shadow={46}>
      <g {...ink}>
        <path d="M22 88 C14 70 12 50 16 32 L21 32 C22 52 26 70 30 86 Z" fill="#dfe4ea" />
        <path d="M16 88 L34 84" fill="none" stroke="#c9a227" strokeWidth={5} />
        <path d="M44 100 L42 112 L56 112 L56 100 Z M64 100 L64 112 L78 112 L76 100 Z" fill="#1f1f2b" />
        <path d="M28 104 C26 82 36 62 60 60 C84 62 94 82 92 104 Z" fill="#b3283b" />
        <path d="M50 62 L60 86 L70 62" fill="#f4ecd4" strokeWidth={2.5} />
        <path d="M30 92 L90 92" fill="none" stroke="#3a2a1a" strokeWidth={5} />
        <circle cx="60" cy="92" r="4" fill="#e6b33a" strokeWidth={2} />
        <path d="M34 72 L26 84" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M34 72 L26 84" fill="none" stroke="#b3283b" strokeWidth={7} />
        <circle cx="26" cy="86" r="6" fill="#f2c29b" />
        <path d="M86 72 L96 86" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M86 72 L96 86" fill="none" stroke="#b3283b" strokeWidth={7} />
        <path d="M98 86 C110 86 112 100 100 102" fill="none" stroke={INK} strokeWidth={7} />
        <path d="M98 86 C110 86 112 100 100 102" fill="none" stroke="#c0c6cf" strokeWidth={3.5} />
        <circle cx="60" cy="44" r="20" fill="#f2c29b" />
        <path d="M40 46 C40 76 80 76 80 46 C74 57 46 57 40 46 Z" fill="#4a2c1a" />
        <path d="M48 54 C52 50 58 52 60 54 C62 52 68 50 72 54 C66 56 54 56 48 54 Z" fill="#3a2010" strokeWidth={2} />
        <path d="M42 34 L78 46" fill="none" strokeWidth={2} />
        <circle cx="51" cy="40" r="6" fill="#16161e" />
        <path d="M20 30 C28 4 92 4 100 30 C80 22 40 22 20 30 Z" fill="#1f1f2b" />
        <path d="M24 28 C40 22 80 22 96 28" fill="none" stroke="#e6b33a" strokeWidth={2.5} />
        <circle cx="60" cy="16" r="5" fill="#fff" strokeWidth={2} />
      </g>
      <path d="M54 22 L66 26 M66 22 L54 26" stroke="#fff" strokeWidth={2} />
      <Eye x={68} y={40} r={5} angry look={-1} />
    </CharacterSvg>
  );
}

