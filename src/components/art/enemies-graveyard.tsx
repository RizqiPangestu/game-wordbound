import { CharacterSvg, Eye, INK, ink } from "./parts";

export function Wisp() {
  return (
    <CharacterSvg shadow={26} floating>
      <g {...ink}>
        <path d="M60 12 C74 28 92 44 90 70 C88 90 76 102 60 102 C44 102 32 90 30 70 C28 50 46 40 52 22 C54 32 58 32 60 12 Z" fill="#7fd3ff" />
        <path d="M30 76 C22 78 18 72 20 66 M90 76 C98 78 102 72 100 66" fill="none" stroke="#7fd3ff" strokeWidth={5} />
      </g>
      <path d="M60 46 C70 56 78 64 76 80 C74 92 66 96 60 96 C52 96 46 90 46 80 C46 66 56 60 60 46 Z" fill="#dff6ff" />
      <Eye x={51} y={72} r={6} glow="#1b3a5c" />
      <Eye x={68} y={72} r={6} glow="#1b3a5c" />
      <ellipse cx="60" cy="86" rx="4" ry="5" fill={INK} />
    </CharacterSvg>
  );
}

export function BoneRat() {
  return (
    <CharacterSvg shadow={38}>
      <path d="M90 96 C106 96 114 84 110 68" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M90 96 C106 96 114 84 110 68" fill="none" stroke="#f0a3b4" strokeWidth={3} strokeLinecap="round" />
      <g {...ink}>
        <ellipse cx="52" cy="108" rx="7" ry="4" fill="#8f8a99" />
        <ellipse cx="80" cy="108" rx="7" ry="4" fill="#8f8a99" />
        <ellipse cx="68" cy="88" rx="28" ry="18" fill="#a7a3b0" />
        <path d="M60 76 Q64 88 60 100 M68 73 Q72 88 68 103 M76 75 Q80 88 76 101" fill="none" stroke="#efecf3" strokeWidth={3} />
        <circle cx="48" cy="66" r="9" fill="#b9b5c2" />
        <circle cx="48" cy="66" r="5" fill="#f0a3b4" strokeWidth={2} />
        <path d="M18 86 C22 72 36 66 48 70 C56 76 56 92 48 98 C38 100 24 96 18 86 Z" fill="#b9b5c2" />
        <path d="M26 92 L28 98 L31 93" fill="#fff" strokeWidth={2} />
        <circle cx="18" cy="85" r="3.5" fill="#f0a3b4" strokeWidth={2} />
      </g>
      <Eye x={38} y={80} r={5} glow="#ff4d5e" angry />
    </CharacterSvg>
  );
}

export function Skeleton() {
  const bone = { fill: "none", stroke: "#f1ede0", strokeWidth: 5, strokeLinecap: "round" as const };
  const boneInk = { fill: "none", stroke: INK, strokeWidth: 10, strokeLinecap: "round" as const };
  return (
    <CharacterSvg shadow={30}>
      <path d="M54 94 L48 108 M66 94 L72 108 M60 62 L60 90 M46 68 L32 86 M74 68 L88 84" {...boneInk} />
      <path d="M54 94 L48 108 M66 94 L72 108 M60 62 L60 90 M46 68 L32 86 M74 68 L88 84" {...bone} />
      <path d="M18 54 L36 98" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M18 54 L36 98" stroke="#f1ede0" strokeWidth={7} strokeLinecap="round" />
      <g {...ink}>
        <circle cx="16" cy="52" r="6" fill="#f1ede0" />
        <circle cx="23" cy="49" r="6" fill="#f1ede0" />
        <ellipse cx="44" cy="110" rx="8" ry="4" fill="#f1ede0" />
        <ellipse cx="76" cy="110" rx="8" ry="4" fill="#f1ede0" />
        <path d="M44 66 Q60 60 76 66 Q78 80 60 86 Q42 80 44 66 Z" fill="#f1ede0" />
        <path d="M48 70 Q60 76 72 70 M50 77 Q60 82 70 77" fill="none" strokeWidth={2.5} />
        <path d="M50 88 L70 88 L66 96 L54 96 Z" fill="#f1ede0" />
        <circle cx="33" cy="86" r="5" fill="#f1ede0" />
        <path d="M40 40 C40 22 52 14 62 14 C74 14 84 22 84 40 C84 50 78 54 74 56 L74 62 L50 62 L50 56 C44 54 40 50 40 40 Z" fill="#f6f2e6" />
        <path d="M56 56 L56 62 M62 56 L62 62 M68 56 L68 62" fill="none" strokeWidth={2} />
        <path d="M60 46 L57 51 L63 51 Z" fill={INK} strokeWidth={1.5} />
      </g>
      <ellipse cx="53" cy="38" rx="6" ry="7" fill={INK} />
      <ellipse cx="71" cy="38" rx="6" ry="7" fill={INK} />
      <circle cx="53" cy="39" r="2.4" fill="#66e6ff" />
      <circle cx="71" cy="39" r="2.4" fill="#66e6ff" />
    </CharacterSvg>
  );
}

export function Bat() {
  return (
    <CharacterSvg shadow={30} floating>
      <g {...ink}>
        <path d="M50 64 C36 42 14 38 2 50 C10 54 12 60 10 68 C18 62 26 66 28 74 C34 66 42 68 46 76 Z" fill="#4b2a6b" />
        <path d="M70 64 C84 42 106 38 118 50 C110 54 108 60 110 68 C102 62 94 66 92 74 C86 66 78 68 74 76 Z" fill="#4b2a6b" />
        <path d="M48 58 L44 36 L57 52 Z M72 58 L76 36 L63 52 Z" fill="#5e3585" />
        <ellipse cx="60" cy="70" rx="17" ry="21" fill="#5e3585" />
        <ellipse cx="60" cy="80" rx="9" ry="9" fill="#8b5fb0" strokeWidth={2} />
        <path d="M54 74 L56 80 L58 74 M62 74 L64 80 L66 74" fill="#fff" strokeWidth={1.5} />
        <path d="M54 91 L52 96 M66 91 L68 96" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={53} y={64} r={5} glow="#ff4d5e" angry />
      <Eye x={67} y={64} r={5} glow="#ff4d5e" angry look={1} />
    </CharacterSvg>
  );
}

export function Zombie() {
  return (
    <CharacterSvg shadow={32}>
      <g {...ink}>
        <path d="M46 96 L44 110 L56 110 L56 96 Z M64 96 L64 110 L76 110 L74 96 Z" fill="#3e4c7a" />
        <path d="M40 64 L80 64 L84 98 L74 94 L70 100 L62 94 L54 100 L48 94 L38 98 Z" fill="#6b8f9e" />
        <path d="M46 70 L16 72 L16 81 L46 80 Z" fill="#6b8f9e" />
        <path d="M18 72 L8 70 L8 76 L4 78 L8 82 L18 81 Z" fill="#9cc48a" />
        <path d="M74 70 L34 86 L36 94 L76 80 Z" fill="#6b8f9e" />
        <path d="M36 86 L24 88 L22 92 L26 96 L37 94 Z" fill="#9cc48a" />
        <path d="M42 42 C42 26 52 20 62 20 C74 20 80 28 80 42 C80 54 72 62 62 62 C50 62 42 54 42 42 Z" fill="#9cc48a" />
        <path d="M56 22 C54 14 62 12 64 20 C66 12 74 16 70 24" fill="#4a3a2a" />
        <path d="M72 50 L78 46 M74 46 L76 52" fill="none" strokeWidth={2} />
        <path d="M48 54 Q56 50 64 55" fill="none" strokeWidth={2.5} />
        <path d="M58 52 L60 57 L62 53" fill="#fff" strokeWidth={1.5} />
      </g>
      <Eye x={52} y={39} r={6.5} />
      <Eye x={69} y={41} r={4} />
    </CharacterSvg>
  );
}

export function Lich() {
  return (
    <CharacterSvg shadow={44}>
      <path d="M22 26 L24 112" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M22 26 L24 112" stroke="#6b4a2f" strokeWidth={4} strokeLinecap="round" />
      <circle cx="22" cy="20" r="16" fill="#7CFFB2" opacity={0.25} />
      <g {...ink}>
        <circle cx="22" cy="20" r="10" fill="#f1ede0" />
        <path d="M34 112 L40 52 C44 38 76 38 80 52 L88 112 Z" fill="#3d2a5c" />
        <path d="M48 112 L54 60 L66 60 L72 112 Z" fill="#5b3f86" strokeWidth={2} />
        <path d="M44 84 L76 84" fill="none" stroke="#c9a227" strokeWidth={4} />
        <path d="M38 52 C34 26 46 10 60 8 C76 10 86 26 82 52 C76 46 44 46 38 52 Z" fill="#2e1f47" />
        <path d="M40 66 L26 64" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M40 66 L26 64" fill="none" stroke="#3d2a5c" strokeWidth={5} />
        <circle cx="25" cy="64" r="4" fill="#e6e1d3" />
        <path d="M80 66 L96 72" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M80 66 L96 72" fill="none" stroke="#3d2a5c" strokeWidth={5} />
      </g>
      <ellipse cx="60" cy="38" rx="14" ry="13" fill="#120b1f" />
      <circle cx="99" cy="74" r="11" fill="#7CFFB2" opacity={0.35} />
      <circle cx="99" cy="74" r="6" fill="#b8ffd6" stroke={INK} strokeWidth={2} />
      <circle cx="19" cy="19" r="2.5" fill={INK} />
      <circle cx="26" cy="19" r="2.5" fill={INK} />
      <path d="M18 25 L26 25" stroke={INK} strokeWidth={1.5} />
      <Eye x={54} y={37} r={3.5} glow="#7CFFB2" angry />
      <Eye x={66} y={37} r={3.5} glow="#7CFFB2" angry look={1} />
      <path d="M54 46 L56 49 L58 46 L60 49 L62 46 L64 49 L66 46" fill="none" stroke="#e6e1d3" strokeWidth={1.5} />
    </CharacterSvg>
  );
}
