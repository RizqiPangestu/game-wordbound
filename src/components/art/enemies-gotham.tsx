import { CharacterSvg, Eye, INK, ink } from "./parts";

export function AlleyCat() {
  return (
    <CharacterSvg shadow={34}>
      <path d="M80 100 C104 100 110 76 98 62" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M80 100 C104 100 110 76 98 62" fill="none" stroke="#4a4a63" strokeWidth={7} strokeLinecap="round" />
      <g {...ink}>
        <path d="M38 108 C34 84 44 66 62 66 C80 66 90 84 86 108 Z" fill="#4a4a63" />
        <path d="M50 108 C48 92 52 80 61 80 C70 80 74 92 72 108 Z" fill="#d8dbe8" strokeWidth={2.5} />
        <ellipse cx="46" cy="109" rx="10" ry="5" fill="#d8dbe8" />
        <ellipse cx="76" cy="109" rx="10" ry="5" fill="#d8dbe8" />
        <path d="M42 80 L26 72" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M42 80 L26 72" fill="none" stroke="#4a4a63" strokeWidth={6} />
        <path d="M14 60 L22 70 M10 68 L20 74 M12 78 L22 77" fill="none" stroke="#fff" strokeWidth={3} />
        <path d="M35 44 L32 14 L52 28 Z" fill="#4a4a63" />
        <path d="M85 44 L88 14 L68 28 Z" fill="#4a4a63" />
        <path d="M39 34 L37 22 L46 28 Z M81 34 L83 22 L74 28 Z" fill="#f29bb5" strokeWidth={1.5} />
        <ellipse cx="60" cy="47" rx="28" ry="22" fill="#4a4a63" />
        <path d="M33 40 C46 33 74 33 87 40 L86 51 C76 58 66 55 60 50 C54 55 44 58 34 51 Z" fill="#15151f" strokeWidth={2} />
        <path d="M54 56 L64 56 L59 61 Z" fill="#f29bb5" strokeWidth={2} />
        <path d="M59 61 C58 66 51 66 49 62 M59 61 C60 66 67 66 69 62" fill="none" strokeWidth={2} />
        <path d="M38 58 L22 55 M38 62 L23 65 M80 58 L96 55 M80 62 L95 65" fill="none" strokeWidth={1.6} />
      </g>
      <Eye x={47} y={45} r={6} glow="#ffe14d" angry />
      <Eye x={71} y={45} r={6} glow="#ffe14d" angry look={1} />
    </CharacterSvg>
  );
}

export function Goon() {
  return (
    <CharacterSvg shadow={38}>
      <g {...ink}>
        <path d="M76 66 C88 50 114 58 116 82 C117 100 92 106 80 94 Z" fill="#c9a063" />
        <path d="M80 66 L72 58 M84 62 L80 52" fill="none" stroke="#7a5426" strokeWidth={4} />
        <path d="M92 90 L98 72 L104 90 M94 84 L102 84" fill="none" stroke="#6b4a1e" strokeWidth={3.5} />
        <path d="M46 98 L44 112 L57 112 L58 98 Z M66 98 L67 112 L80 112 L77 98 Z" fill="#2b3350" />
        <path d="M38 102 C34 78 44 62 61 62 C79 62 88 78 84 102 Z" fill="#f4f1e6" />
        <path d="M41 74 C54 69 70 69 81 74 M38 85 C52 80 72 80 85 85 M38 96 C52 91 72 91 85 96" fill="none" stroke="#23232e" strokeWidth={5} />
        <path d="M44 74 L26 84" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M44 74 L26 84" fill="none" stroke="#f4f1e6" strokeWidth={6} />
        <path d="M22 106 L22 54 C22 46 12 46 11 54" fill="none" stroke={INK} strokeWidth={8} />
        <path d="M22 106 L22 54 C22 46 12 46 11 54" fill="none" stroke="#d64545" strokeWidth={3.5} />
        <circle cx="23" cy="85" r="6.5" fill="#23232e" />
        <circle cx="60" cy="44" r="20" fill="#f2c29b" />
        <path d="M39 38 C50 33 70 33 81 38 L80 49 C72 54 65 52 60 48 C55 52 48 54 40 49 Z" fill="#15151f" strokeWidth={2} />
        <path d="M36 34 C36 14 78 10 84 32 C70 27 52 28 36 34 Z" fill="#5b6385" />
        <path d="M38 34 C30 34 24 37 21 41 C30 42 44 38 54 32 Z" fill="#424968" />
        <path d="M48 58 C54 55 62 55 68 59" fill="none" strokeWidth={2.5} />
        <path d="M55 50 C52 54 54 56 58 55" fill="none" strokeWidth={2} />
      </g>
      <Eye x={51} y={43} r={4.5} angry />
      <Eye x={69} y={43} r={4.5} angry look={-1} />
    </CharacterSvg>
  );
}

export function Gator() {
  return (
    <CharacterSvg shadow={44}>
      <g {...ink}>
        <path d="M78 98 C98 104 112 96 118 80 C120 100 108 114 82 111 Z" fill="#4f8a4a" />
        <path d="M46 98 L42 112 L60 112 L60 98 Z M68 98 L68 112 L86 112 L82 98 Z" fill="#4f8a4a" />
        <path d="M86 46 L95 52 L88 58 L98 66 L90 72 L99 82 L88 86 Z" fill="#2f5f35" />
        <path d="M40 104 C36 74 46 48 66 46 C86 48 96 76 90 104 Z" fill="#5fa257" />
        <path d="M46 104 C44 82 50 66 62 64 C73 66 78 84 76 104 Z" fill="#d9e3a0" strokeWidth={2.5} />
        <path d="M48 78 L74 78 M46 90 L76 90" fill="none" stroke="#a9b56c" strokeWidth={2.5} />
        {/* manhole cover held like a shield */}
        <path d="M82 70 L92 82" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M82 70 L92 82" fill="none" stroke="#5fa257" strokeWidth={6} />
        <ellipse cx="96" cy="86" rx="15" ry="18" fill="#7c8494" />
        <path d="M90 74 L90 98 M96 71 L96 101 M102 74 L102 98" fill="none" stroke="#4d5462" strokeWidth={2.5} />
        {/* head */}
        <path d="M50 50 L10 56 C4 58 4 64 12 65 L58 66 Z" fill="#4f8a4a" />
        <path d="M14 58 L18 65 L23 58 L28 65 L33 57 L38 65 L43 56 L47 64" fill="#fff" strokeWidth={1.8} />
        <path d="M84 44 C84 24 66 20 54 28 C44 32 32 38 12 40 C2 41 2 54 12 55 L56 56 C74 58 84 54 84 44 Z" fill="#5fa257" />
        <path d="M11 45 L15 43" fill="none" strokeWidth={3} />
        <circle cx="56" cy="26" r="8" fill="#5fa257" />
        <circle cx="72" cy="26" r="8" fill="#5fa257" />
        <path d="M44 72 L28 80" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M44 72 L28 80" fill="none" stroke="#5fa257" strokeWidth={6} />
        <path d="M27 78 L18 79 M27 81 L19 86 M29 83 L25 90" fill="none" stroke="#fff" strokeWidth={3} />
      </g>
      <path d="M30 66 C30 72 27 72 27 77" stroke="#b5f25c" strokeWidth={3.5} strokeLinecap="round" fill="none" />
      <Eye x={55} y={26} r={5} glow="#ffd84a" angry />
      <Eye x={71} y={26} r={5} glow="#ffd84a" angry />
    </CharacterSvg>
  );
}

/** Black squares of the crossword printed on the Crook's suit: [column, row]. */
const CROOK_SQUARES = [[1, 0], [3, 1], [0, 2], [2, 2], [4, 3], [1, 3], [3, 4], [0, 4]];

export function Crook() {
  return (
    <CharacterSvg shadow={34}>
      {/* giant pencil */}
      <path d="M22 106 L22 36" stroke={INK} strokeWidth={13} strokeLinecap="butt" />
      <path d="M22 104 L22 38" stroke="#ffc93c" strokeWidth={7} />
      <g {...ink}>
        <path d="M15.5 38 L22 20 L28.5 38 Z" fill="#f3d9b1" />
        <path d="M19.5 27 L22 20 L24.5 27 Z" fill={INK} strokeWidth={1} />
        <path d="M15.5 102 L28.5 102 L28.5 111 L15.5 111 Z" fill="#f29bb5" />
        <path d="M46 98 L45 112 L58 112 L58 98 Z M66 98 L67 112 L80 112 L78 98 Z" fill="#23232e" />
        <path d="M40 102 L42 68 C44 60 80 60 82 68 L85 102 Z" fill="#fffdf2" />
      </g>
      {CROOK_SQUARES.map(([c, r]) => (
        <rect key={`${c}-${r}`} x={43.5 + c * 8} y={65 + r * 7.2} width={8} height={7.2} fill="#23232e" />
      ))}
      <path d="M51.5 64 V101 M59.5 64 V101 M67.5 64 V101 M75.5 64 V101 M42 72.2 H83 M42 79.4 H83 M41 86.6 H84 M41 93.8 H84" stroke="#23232e" strokeWidth={1} fill="none" />
      <g {...ink}>
        <path d="M46 72 L26 78" fill="none" stroke={INK} strokeWidth={11} />
        <path d="M46 72 L26 78" fill="none" stroke="#fffdf2" strokeWidth={5} />
        <circle cx="24" cy="78" r="6" fill="#7b3fb0" />
        <path d="M80 72 L98 64" fill="none" stroke={INK} strokeWidth={11} />
        <path d="M80 72 L98 64" fill="none" stroke="#fffdf2" strokeWidth={5} />
        <circle cx="100" cy="63" r="6" fill="#7b3fb0" />
        <path d="M61 64 L50 58 L50 70 Z M61 64 L72 58 L72 70 Z" fill="#7b3fb0" strokeWidth={2.5} />
        <circle cx="60" cy="43" r="18" fill="#f6d7c3" />
        <path d="M41 38 C52 33 68 33 79 38 L77 48 C70 52 64 50 60 46 C56 50 50 52 43 48 Z" fill="#7b3fb0" strokeWidth={2} />
        <path d="M44 30 C44 8 76 8 76 30 Z" fill="#23232e" />
        <path d="M34 32 C44 26 76 26 86 32 C76 36 44 36 34 32 Z" fill="#23232e" />
        <path d="M45 27 C54 24 66 24 75 27" fill="none" stroke="#7b3fb0" strokeWidth={4} />
        <path d="M48 53 C54 60 64 59 69 52" fill="none" strokeWidth={2.5} />
        <path d="M57 52 C52 49 46 51 43 55 M59 52 C64 49 70 51 73 55" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={51} y={42} r={4.2} angry />
      <Eye x={68} y={42} r={4.2} angry look={-1} />
    </CharacterSvg>
  );
}

export function Bruiser() {
  return (
    <CharacterSvg shadow={50}>
      <g {...ink}>
        <path d="M46 96 L44 112 L62 112 L62 96 Z M72 96 L73 112 L92 112 L88 96 Z" fill="#2b2f45" />
        <path d="M34 102 C28 66 42 46 68 46 C96 46 110 68 102 102 Z" fill="#3b4163" />
        <path d="M78 52 L80 101 M88 55 L92 101 M98 64 L101 92" fill="none" stroke="#6a729c" strokeWidth={1.6} />
        <path d="M56 48 L68 76 L80 48 Z" fill="#fff" strokeWidth={2.5} />
        <path d="M68 54 L73 60 L69 80 L63 60 Z" fill="#b3283b" strokeWidth={2} />
        <path d="M98 62 L108 88" fill="none" stroke={INK} strokeWidth={19} />
        <path d="M98 62 L108 88" fill="none" stroke="#3b4163" strokeWidth={13} />
        <circle cx="108" cy="94" r="9" fill="#e8b08c" />
        {/* head */}
        <path d="M50 46 C48 24 88 24 86 46 C86 60 50 60 50 46 Z" fill="#e8b08c" />
        <path d="M52 50 C56 60 80 60 84 50 C78 53 58 53 52 50 Z" fill="#b98262" strokeWidth={2} />
        <path d="M52 22 C54 4 64 10 68 11 C74 9 82 5 84 22 L85 28 L51 28 Z" fill="#2b2f45" />
        <path d="M40 29 C50 24 86 24 96 29 C88 35 48 35 40 29 Z" fill="#2b2f45" />
        <path d="M52 24 L85 24" fill="none" stroke="#b3283b" strokeWidth={4} />
        {/* bank vault door as a shield */}
        <circle cx="30" cy="78" r="28" fill="#8d97a8" />
        <circle cx="30" cy="78" r="20" fill="#b9c2d0" />
        <path d="M30 62 L30 94 M16 70 L44 86 M44 70 L16 86" fill="none" stroke={INK} strokeWidth={7} />
        <path d="M30 62 L30 94 M16 70 L44 86 M44 70 L16 86" fill="none" stroke="#e6b33a" strokeWidth={3.5} />
        <circle cx="30" cy="78" r="6" fill="#e6b33a" />
      </g>
      {[[30, 54], [47, 61], [54, 78], [47, 95], [30, 102], [13, 95], [6, 78], [13, 61]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill={INK} />
      ))}
      <Eye x={60} y={41} r={4.2} angry />
      <Eye x={75} y={41} r={4.2} angry look={-1} />
    </CharacterSvg>
  );
}

/** The Night Mayor: a full moon in a top hat, with the key to the city. */
export function NightMayor() {
  return (
    <CharacterSvg shadow={50}>
      <circle cx="60" cy="50" r="50" fill="#ffe99a" opacity={0.12} />
      <g {...ink}>
        {/* cape with a skyline hem */}
        <path d="M44 58 C20 64 10 88 6 112 L16 106 L22 112 L30 104 L38 112 L82 112 L90 104 L98 112 L104 106 L114 112 C110 88 100 64 76 58 Z" fill="#141a36" />
        <path d="M44 60 C34 74 32 94 34 108 M76 60 C86 74 88 94 86 108" fill="none" stroke="#7b3fb0" strokeWidth={3} />
        <path d="M48 100 L46 112 L58 112 L59 100 Z M63 100 L64 112 L76 112 L74 100 Z" fill="#23232e" />
        <path d="M42 104 C38 80 46 62 61 62 C76 62 84 80 80 104 Z" fill="#2b2447" />
        <path d="M54 63 L61 78 L68 63 Z" fill="#fff" strokeWidth={2} />
        <path d="M46 70 L78 100 L70 104 L43 80 Z" fill="#b3283b" strokeWidth={2.5} />
        <circle cx="71" cy="96" r="5" fill="#e6b33a" strokeWidth={2} />
        {/* key to the city */}
        <path d="M18 108 L18 44" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M18 108 L18 44" fill="none" stroke="#e6b33a" strokeWidth={4} />
        <path d="M18 100 L6 100 L6 93 L12 93 L12 88 L18 88 Z" fill="#e6b33a" strokeWidth={2.5} />
        <circle cx="18" cy="34" r="11" fill="#e6b33a" />
        <circle cx="18" cy="34" r="4.5" fill="#141a36" strokeWidth={2.5} />
        <path d="M46 74 L22 76" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M46 74 L22 76" fill="none" stroke="#2b2447" strokeWidth={6} />
        <circle cx="19" cy="76" r="6.5" fill="#fff" />
        <path d="M78 74 L98 84" fill="none" stroke={INK} strokeWidth={12} />
        <path d="M78 74 L98 84" fill="none" stroke="#2b2447" strokeWidth={6} />
        <circle cx="101" cy="86" r="6.5" fill="#fff" />
        {/* moon head */}
        <circle cx="61" cy="44" r="22" fill="#fff1b8" />
        <path d="M77 30 C86 42 82 58 68 65 C76 56 80 44 77 30 Z" fill="#e0c878" strokeWidth={0} />
        <circle cx="75" cy="53" r="3.5" fill="#e0c878" strokeWidth={1.5} />
        <circle cx="46" cy="35" r="2.6" fill="#e0c878" strokeWidth={1.5} />
        <path d="M44 52 C50 64 68 64 74 50 C64 55 54 56 44 52 Z" fill="#fff" strokeWidth={2.5} />
        <path d="M51 54.5 L52 60 M58 55.5 L58.5 61 M65 54 L66 59.5" fill="none" strokeWidth={1.8} />
        {/* top hat */}
        <path d="M46 24 L43 -4 C52 -8 72 -8 80 -4 L77 24 Z" fill="#141a36" />
        <path d="M45 17 C54 20 68 20 78 17 L77 24 L46 24 Z" fill="#7b3fb0" strokeWidth={2} />
        <path d="M34 25 C44 20 78 20 88 25 C80 31 42 31 34 25 Z" fill="#141a36" />
      </g>
      <Eye x={52} y={42} r={5} glow="#e5484d" angry />
      <Eye x={69} y={42} r={5} glow="#e5484d" angry />
      <circle cx="52" cy="42" r="8" fill="none" stroke="#e6b33a" strokeWidth={2} />
      <path d="M45 46 C40 54 41 60 44 66" fill="none" stroke="#e6b33a" strokeWidth={1.6} />
    </CharacterSvg>
  );
}
