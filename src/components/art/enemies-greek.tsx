import { CharacterSvg, Eye, INK, ink } from "./parts";

export function Satyr() {
  return (
    <CharacterSvg shadow={30}>
      <g {...ink}>
        {/* goat legs */}
        <path d="M48 86 C42 96 50 102 44 112 L54 112 C58 104 54 96 58 90 Z" fill="#8a5a3b" />
        <path d="M66 88 C64 98 72 102 68 112 L78 112 C80 102 76 96 76 86 Z" fill="#8a5a3b" />
        <path d="M42 110 L54 110 L54 114 L42 114 Z M66 110 L78 110 L78 114 L66 114 Z" fill="#3a2a20" strokeWidth={2} />
        {/* fuzzy hips */}
        <path d="M40 84 C38 72 82 72 80 84 C82 94 72 96 66 92 C60 98 52 96 48 92 C42 96 38 92 40 84 Z" fill="#a8744d" />
        {/* body */}
        <path d="M46 78 C44 62 76 62 74 78 Z" fill="#f0c9a4" />
        {/* arm + pan flute */}
        <path d="M48 70 L30 60" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M48 70 L30 60" fill="none" stroke="#f0c9a4" strokeWidth={4.5} />
        <path d="M14 46 L34 46 L34 56 L30 64 L26 60 L22 66 L18 60 L14 64 Z" fill="#e6b33a" strokeWidth={2.5} />
        <path d="M19 46 L19 60 M24 46 L24 62 M29 46 L29 60" fill="none" strokeWidth={1.5} />
        {/* head */}
        <circle cx="60" cy="46" r="17" fill="#f0c9a4" />
        <path d="M44 40 C42 28 56 24 60 30 C64 24 78 28 76 40 C70 34 50 34 44 40 Z" fill="#6b4226" />
        {/* horns */}
        <path d="M48 32 C40 20 30 22 30 30 C36 26 42 30 46 36 Z" fill="#e8dcc0" />
        <path d="M72 32 C80 20 90 22 90 30 C84 26 78 30 74 36 Z" fill="#e8dcc0" />
        {/* ears */}
        <path d="M43 46 L34 42 L42 52 Z M77 46 L86 42 L78 52 Z" fill="#f0c9a4" strokeWidth={2.5} />
        {/* beard + grin */}
        <path d="M52 58 C54 68 66 68 68 58 C64 60 56 60 52 58 Z" fill="#6b4226" strokeWidth={2.5} />
        <path d="M54 54 Q60 58 66 54" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={54} y={45} r={4} />
      <Eye x={66} y={45} r={4} />
      <circle cx="10" cy="40" r="2" fill="#fff" opacity={0.8} />
      <path d="M6 32 l3 -3 M2 40 l4 0" stroke="#fff" strokeWidth={2} strokeLinecap="round" opacity={0.7} />
    </CharacterSvg>
  );
}

export function Harpy() {
  return (
    <CharacterSvg shadow={26} floating>
      {/* drawn low so her face stays clear of the battle HUD */}
      <g transform="translate(0 14)">
      <g {...ink}>
        {/* wings */}
        <path d="M44 56 C24 34 4 40 2 54 C12 50 16 58 10 66 C20 60 24 68 20 76 C32 68 40 70 44 66 Z" fill="#7c5c9e" />
        <path d="M76 56 C96 34 116 40 118 54 C108 50 104 58 110 66 C100 60 96 68 100 76 C88 68 80 70 76 66 Z" fill="#7c5c9e" />
        <path d="M14 56 L32 60 M18 66 L36 64" fill="none" strokeWidth={1.8} />
        {/* talons */}
        <path d="M52 88 L48 100 L42 102 M48 100 L50 106 M48 100 L54 104" fill="none" stroke="#e6b33a" strokeWidth={3} />
        <path d="M68 88 L72 100 L78 102 M72 100 L70 106 M72 100 L66 104" fill="none" stroke="#e6b33a" strokeWidth={3} />
        {/* feathered body */}
        <path d="M44 60 C40 78 46 92 60 92 C74 92 80 78 76 60 Z" fill="#9b7bc0" />
        <path d="M50 72 L56 78 L60 72 L64 78 L70 72 M52 82 L58 86 L62 82 L66 86" fill="none" strokeWidth={1.8} />
        {/* head + wild hair */}
        <path d="M40 46 C34 28 52 14 64 20 C78 16 90 30 82 46 C88 50 86 58 80 56 L40 56 C34 58 32 50 40 46 Z" fill="#3b2b4f" />
        <circle cx="60" cy="44" r="14" fill="#e9c6a8" />
        <path d="M46 36 C52 28 68 28 74 36 C66 32 54 32 46 36 Z" fill="#3b2b4f" strokeWidth={2} />
        <path d="M54 53 L60 56 L66 53 L60 50 Z" fill="#e6b33a" strokeWidth={2} />
      </g>
      <Eye x={54} y={43} r={4} angry />
      <Eye x={66} y={43} r={4} angry look={1} />
      </g>
    </CharacterSvg>
  );
}

export function Cyclops() {
  return (
    <CharacterSvg shadow={40}>
      <g {...ink}>
        {/* club */}
        <path d="M22 108 L14 60" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M22 108 L14 60" fill="none" stroke="#8a5a2b" strokeWidth={5} />
        <path d="M4 58 C2 40 26 36 26 56 C26 64 6 66 4 58 Z" fill="#a0693a" />
        <circle cx="10" cy="50" r="2" fill={INK} />
        <circle cx="20" cy="46" r="2" fill={INK} />
        {/* legs */}
        <path d="M46 96 L44 112 L58 112 L58 96 Z M66 96 L66 112 L80 112 L78 96 Z" fill="#7aa0b8" />
        {/* body with toga */}
        <path d="M30 100 C24 72 40 56 62 56 C86 56 100 72 94 100 Z" fill="#8fb6cc" />
        <path d="M40 58 L90 96 L78 100 L36 66 Z" fill="#f4ecd4" strokeWidth={2.5} />
        {/* arms */}
        <path d="M34 72 L22 90" fill="none" stroke={INK} strokeWidth={13} />
        <path d="M34 72 L22 90" fill="none" stroke="#8fb6cc" strokeWidth={8} />
        {/* head */}
        <path d="M38 40 C38 18 86 18 86 40 C86 56 76 62 62 62 C48 62 38 56 38 40 Z" fill="#8fb6cc" />
        <path d="M44 22 C50 14 74 14 80 22 C70 20 54 20 44 22 Z" fill="#5a4636" />
        <path d="M50 52 Q62 58 74 52" fill="none" strokeWidth={2.5} />
        <path d="M54 53 L56 57 M68 53 L66 57" fill="none" strokeWidth={2} />
      </g>
      <Eye x={62} y={36} r={10} angry />
    </CharacterSvg>
  );
}

export function Minotaur() {
  return (
    <CharacterSvg shadow={40}>
      <g {...ink}>
        {/* axe */}
        <path d="M100 112 L100 30" fill="none" stroke={INK} strokeWidth={7} />
        <path d="M100 112 L100 30" fill="none" stroke="#8a5a2b" strokeWidth={3} />
        <path d="M100 34 C116 28 118 50 100 54 Z" fill="#cbd3dc" />
        <path d="M100 34 C86 28 84 50 100 54 Z" fill="#b8c2cc" />
        {/* legs */}
        <path d="M42 94 L38 110 L52 112 L54 94 Z M68 94 L68 112 L82 110 L78 94 Z" fill="#6b3f26" />
        <path d="M36 108 L52 108 L52 114 L36 114 Z M68 108 L84 108 L84 114 L68 114 Z" fill="#2b1d14" strokeWidth={2} />
        {/* belt + body */}
        <path d="M32 98 C28 70 42 58 60 58 C80 58 92 70 88 98 Z" fill="#8a4f2e" />
        <path d="M34 90 L86 90 L86 98 L34 98 Z" fill="#b3283b" strokeWidth={2.5} />
        <path d="M50 70 Q60 76 70 70" fill="none" strokeWidth={2} />
        {/* arm to axe */}
        <path d="M82 70 L98 76" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M82 70 L98 76" fill="none" stroke="#8a4f2e" strokeWidth={7} />
        {/* head */}
        <path d="M40 30 C26 20 14 26 12 36 C22 30 30 34 36 40 Z" fill="#f4ecd4" />
        <path d="M80 30 C94 20 106 26 108 36 C98 30 90 34 84 40 Z" fill="#f4ecd4" />
        <path d="M38 44 C36 26 84 26 82 44 C82 52 78 58 74 60 L46 60 C42 58 38 52 38 44 Z" fill="#7a4628" />
        <path d="M44 50 C44 64 76 64 76 50 C70 46 50 46 44 50 Z" fill="#d9a07a" />
        <circle cx="54" cy="54" r="2" fill={INK} />
        <circle cx="66" cy="54" r="2" fill={INK} />
        <path d="M56 60 C56 66 64 66 64 60" fill="none" stroke="#e6b33a" strokeWidth={2.5} />
      </g>
      <Eye x={50} y={40} r={4} angry glow="#ff5a3c" />
      <Eye x={70} y={40} r={4} angry look={1} glow="#ff5a3c" />
    </CharacterSvg>
  );
}

export function Medusa() {
  const snakes = [
    "M42 34 C30 26 28 14 36 10",
    "M50 28 C46 16 52 6 60 6",
    "M62 26 C66 14 76 10 82 14",
    "M74 32 C86 26 94 32 92 42",
    "M42 46 C30 46 24 54 28 62",
  ];
  return (
    <CharacterSvg shadow={30}>
      <g {...ink}>
        {/* serpent tail */}
        <path d="M40 112 C20 112 18 96 34 92 C48 88 50 78 46 70 L76 70 C80 84 74 96 60 102 C52 106 56 112 70 112 Z" fill="#5f9a4c" />
        <path d="M38 104 L46 100 M50 98 L58 96" fill="none" strokeWidth={1.8} />
        {/* robe */}
        <path d="M44 80 C42 62 78 62 76 80 Z" fill="#c9a24a" />
        <path d="M52 66 L60 80 L68 66" fill="none" strokeWidth={2} />
        {/* snakes */}
        {snakes.map((d) => (
          <g key={d}>
            <path d={d} fill="none" stroke={INK} strokeWidth={8} />
            <path d={d} fill="none" stroke="#6fbf5e" strokeWidth={4.5} />
          </g>
        ))}
        {/* head */}
        <circle cx="60" cy="44" r="16" fill="#b9d8a8" />
        <path d="M54 54 Q60 50 66 54" fill="none" strokeWidth={2.5} />
      </g>
      {[[36, 10], [60, 6], [82, 14], [92, 42], [28, 62]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={4.5} fill="#6fbf5e" stroke={INK} strokeWidth={2} />
          <circle cx={x - 1.5} cy={y - 1} r={1} fill="#ffd84a" />
        </g>
      ))}
      <Eye x={54} y={43} r={4.5} glow="#ffd84a" angry />
      <Eye x={66} y={43} r={4.5} glow="#ffd84a" angry look={1} />
    </CharacterSvg>
  );
}

export function Hydra() {
  const necks: [string, number, number][] = [
    ["M60 76 C58 56 40 46 30 34", 28, 30],
    ["M62 74 C64 52 62 36 60 20", 60, 16],
    ["M66 76 C76 58 90 48 96 36", 96, 32],
  ];
  return (
    <CharacterSvg shadow={46}>
      <g {...ink}>
        {/* tail */}
        <path d="M92 104 C108 104 114 92 110 82 C106 92 100 96 88 96 Z" fill="#3f8a6e" />
        {/* body */}
        <path d="M26 108 C18 86 34 70 62 70 C90 70 104 86 96 108 Z" fill="#4fa384" />
        <path d="M40 104 C40 90 84 90 84 104 Z" fill="#c7e6a0" strokeWidth={2.5} />
        <path d="M46 96 L78 96 M48 100 L76 100" fill="none" strokeWidth={1.5} />
        <path d="M30 108 L26 114 L38 114 Z M88 108 L94 114 L82 114 Z" fill="#3f8a6e" strokeWidth={2.5} />
        {/* necks */}
        {necks.map(([d]) => (
          <g key={d}>
            <path d={d} fill="none" stroke={INK} strokeWidth={14} />
            <path d={d} fill="none" stroke="#4fa384" strokeWidth={9} />
          </g>
        ))}
        {/* heads */}
        {necks.map(([, x, y]) => (
          <g key={`h${x}`}>
            <path d={`M${x - 12} ${y} C${x - 12} ${y - 12} ${x + 10} ${y - 12} ${x + 10} ${y} C${x + 10} ${y + 6} ${x + 2} ${y + 9} ${x - 4} ${y + 9} L${x - 16} ${y + 8} C${x - 18} ${y + 4} ${x - 16} ${y + 1} ${x - 12} ${y} Z`} fill="#5cb894" />
            <path d={`M${x - 16} ${y + 5} L${x - 4} ${y + 5}`} fill="none" strokeWidth={1.8} />
            <path d={`M${x - 2} ${y - 10} L${x + 2} ${y - 16} L${x + 4} ${y - 9}`} fill="#e6b33a" strokeWidth={2} />
          </g>
        ))}
      </g>
      {necks.map(([, x, y]) => (
        <Eye key={`e${x}`} x={x - 2} y={y - 3} r={3.5} glow="#ff9a2e" angry />
      ))}
    </CharacterSvg>
  );
}
