import { CharacterSvg, Eye, INK, ink } from "./parts";

export function MagmaSlug() {
  return (
    <CharacterSvg shadow={44}>
      <path d="M32 72 C30 62 26 54 22 46 M42 70 C44 60 46 52 48 44" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M32 72 C30 62 26 54 22 46 M42 70 C44 60 46 52 48 44" fill="none" stroke="#4a3636" strokeWidth={3.5} strokeLinecap="round" />
      <g {...ink}>
        <path d="M12 110 C8 88 18 68 38 66 C56 64 62 80 74 86 C88 92 104 92 112 110 Z" fill="#4a3636" />
        <path d="M20 84 C26 74 38 70 50 74" fill="none" stroke="#6e504b" strokeWidth={3} />
        <path d="M16 96 Q24 101 32 96" fill="none" strokeWidth={2.5} />
      </g>
      <path d="M14 109 C40 103 84 103 110 109" fill="none" stroke="#ff7a1a" strokeWidth={4} strokeLinecap="round" />
      <path d="M36 78 L44 88 L40 100 M58 84 L64 94 L76 98 M86 96 L92 104" fill="none" stroke="#ff7a1a" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 78 L44 88 L40 100 M58 84 L64 94 L76 98 M86 96 L92 104" fill="none" stroke="#ffd23a" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
      <g {...ink} strokeWidth={2}>
        <path d="M100 98 C102 104 106 104 106 100 Z" fill="#ff7a1a" />
        <circle cx="70" cy="76" r="3" fill="#ffb02e" />
      </g>
      <circle cx="88" cy="80" r="2" fill="#ffb02e" opacity={0.8} />
      <circle cx="96" cy="72" r="1.5" fill="#ffd23a" opacity={0.7} />
      <Eye x={22} y={44} r={6.5} angry />
      <Eye x={48} y={42} r={6.5} angry />
    </CharacterSvg>
  );
}

export function FireImp() {
  return (
    <CharacterSvg shadow={26} floating>
      <path d="M70 82 C90 90 100 78 96 64" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d="M70 82 C90 90 100 78 96 64" fill="none" stroke="#c23a22" strokeWidth={3} strokeLinecap="round" />
      <path d="M30 98 L30 20" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M30 98 L30 20" stroke="#5a3a2a" strokeWidth={3.5} strokeLinecap="round" />
      <g {...ink}>
        <path d="M96 66 L90 56 L102 58 Z" fill="#c23a22" strokeWidth={2.5} />
        <path d="M68 62 C80 42 98 38 108 46 C100 48 100 56 104 62 C96 60 90 64 90 72 C84 66 76 66 70 70 Z" fill="#7a1f18" />
        <path d="M56 86 L52 98 M66 86 L70 98" fill="none" strokeWidth={5} />
        <ellipse cx="62" cy="76" rx="15" ry="14" fill="#e5482f" />
        <ellipse cx="59" cy="79" rx="8" ry="8" fill="#ff9a5a" strokeWidth={2} />
        <path d="M18 30 L18 16 M30 30 L30 12 M42 30 L42 16 M18 30 L42 30" fill="none" stroke="#ffcf4a" strokeWidth={4} />
        <path d="M40 46 L24 38 L40 54 Z" fill="#c23a22" />
        <path d="M44 30 L38 14 L52 25 Z M68 28 L76 12 L74 30 Z" fill="#3a2b2b" />
        <circle cx="58" cy="44" r="19" fill="#e5482f" />
        <path d="M56 24 C52 16 58 10 58 4 C64 10 66 16 62 24 Z" fill="#ffb02e" strokeWidth={2.5} />
        <path d="M42 53 Q52 62 66 54 Z" fill={INK} />
        <path d="M48 56 L50 59 L52 57 Z M58 57 L60 60 L62 56 Z" fill="#fff" strokeWidth={1} />
        <path d="M50 74 L32 68" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M50 74 L32 68" fill="none" stroke="#e5482f" strokeWidth={4} />
        <circle cx="30" cy="66" r="5" fill="#e5482f" strokeWidth={2.5} />
      </g>
      <path d="M18 16 L18 12 M42 16 L42 12" stroke="#ffcf4a" strokeWidth={2} />
      <Eye x={50} y={42} r={5.5} angry />
      <Eye x={64} y={41} r={5.5} angry />
    </CharacterSvg>
  );
}

export function Salamander() {
  return (
    <CharacterSvg shadow={46}>
      <path d="M86 98 C104 100 114 88 108 70" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M86 98 C104 100 114 88 108 70" fill="none" stroke="#e8562a" strokeWidth={7} strokeLinecap="round" />
      <g {...ink}>
        <path d="M108 74 C98 68 100 56 106 46 C108 54 114 54 112 42 C122 52 120 68 108 74 Z" fill="#ffb02e" />
        <path d="M48 98 L44 108 M84 96 L90 106" fill="none" strokeWidth={10} />
        <path d="M48 98 L44 108 M84 96 L90 106" fill="none" stroke="#c8431f" strokeWidth={5} />
        <ellipse cx="42" cy="110" rx="7" ry="3.5" fill="#c8431f" strokeWidth={2.5} />
        <ellipse cx="92" cy="109" rx="7" ry="3.5" fill="#c8431f" strokeWidth={2.5} />
        <path d="M16 90 C22 78 46 74 66 78 C82 80 94 88 94 96 C94 104 82 108 60 108 C40 108 18 102 16 90 Z" fill="#e8562a" />
        <path d="M30 98 L24 108 M70 100 L74 108" fill="none" strokeWidth={11} />
        <path d="M30 98 L24 108 M70 100 L74 108" fill="none" stroke="#ef6a35" strokeWidth={6} />
        <ellipse cx="22" cy="110" rx="8" ry="4" fill="#ef6a35" strokeWidth={2.5} />
        <ellipse cx="76" cy="110" rx="8" ry="4" fill="#ef6a35" strokeWidth={2.5} />
        <path d="M4 82 C6 70 20 64 32 68 C42 72 42 88 34 92 C24 96 6 94 4 82 Z" fill="#ef6a35" />
        <path d="M6 86 Q18 90 28 85" fill="none" strokeWidth={2.5} />
        <path d="M40 76 L44 68 L50 76 Z M54 76 L60 68 L64 77 Z M68 78 L76 71 L78 81 Z M82 84 L90 79 L90 90 Z" fill="#ffd23a" strokeWidth={2} />
      </g>
      <path d="M26 102 C46 106 72 106 88 100" fill="none" stroke="#ffb070" strokeWidth={3} strokeLinecap="round" />
      {[[50, 88, 3.5], [64, 86, 3], [76, 92, 3.5], [58, 96, 2.5], [100, 92, 2.5], [40, 92, 2.5]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#ffd23a" />
      ))}
      <circle cx="10" cy="80" r="1.6" fill={INK} />
      <Eye x={24} y={72} r={6} angry />
    </CharacterSvg>
  );
}

export function AshGolem() {
  return (
    <CharacterSvg shadow={50}>
      <path d="M84 58 C100 62 108 76 106 90" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
      <path d="M84 58 C100 62 108 76 106 90" fill="none" stroke="#6e6965" strokeWidth={12} strokeLinecap="round" />
      <g {...ink}>
        <circle cx="104" cy="94" r="11" fill="#5e5955" />
        <path d="M34 112 C32 100 36 92 46 92 C54 92 56 100 56 112 Z M64 112 C64 100 66 92 74 92 C84 92 86 100 84 112 Z" fill="#5e5955" />
        <path d="M26 94 C20 70 32 48 60 46 C88 48 98 70 92 94 C86 104 32 104 26 94 Z" fill="#8a8580" />
        <path d="M66 58 L80 56 L84 68 L70 72 Z M36 82 L48 80 L50 90 L38 92 Z" fill="#6e6965" strokeWidth={2} />
        <path d="M42 46 C40 30 48 20 58 20 C70 20 76 30 74 46 C70 54 46 54 42 46 Z" fill="#9a958f" />
        <path d="M44 36 L72 32" fill="none" strokeWidth={2} />
        <path d="M34 58 C18 60 10 74 12 90" fill="none" stroke={INK} strokeWidth={18} />
        <path d="M34 58 C18 60 10 74 12 90" fill="none" stroke="#7a7570" strokeWidth={12} />
        <circle cx="14" cy="96" r="12" fill="#6e6965" />
        <path d="M8 92 L12 98 M16 90 L20 96" fill="none" strokeWidth={2} />
      </g>
      <path d="M60 58 L56 70 L62 80 L58 92 M80 74 L76 84 M42 64 L48 70" fill="none" stroke="#ff7a1a" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M60 58 L56 70 L62 80 L58 92 M80 74 L76 84 M42 64 L48 70" fill="none" stroke="#ffd23a" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M52 48 L64 48" stroke="#ff7a1a" strokeWidth={2.5} strokeLinecap="round" />
      <circle cx="30" cy="44" r="5" fill="#b5b0aa" opacity={0.7} />
      <circle cx="24" cy="36" r="3.5" fill="#b5b0aa" opacity={0.55} />
      <circle cx="88" cy="42" r="6" fill="#b5b0aa" opacity={0.7} />
      <circle cx="94" cy="32" r="4" fill="#b5b0aa" opacity={0.55} />
      <Eye x={51} y={40} r={4.5} glow="#ff7a1a" angry />
      <Eye x={65} y={39} r={4.5} glow="#ff7a1a" angry />
    </CharacterSvg>
  );
}

export function LavaHound() {
  return (
    <CharacterSvg shadow={46}>
      <path d="M92 80 C106 76 112 64 106 54" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M92 80 C106 76 112 64 106 54" fill="none" stroke="#2a2230" strokeWidth={4.5} strokeLinecap="round" />
      <g {...ink}>
        <path d="M106 58 C100 54 100 46 104 40 C106 46 110 46 110 38 C116 46 114 56 106 58 Z" fill="#ff6a1a" strokeWidth={2.5} />
        <path d="M82 88 L84 110 L96 110 L94 88 Z M48 88 L46 110 L58 110 L58 88 Z" fill="#1d1724" />
        <ellipse cx="68" cy="82" rx="28" ry="15" fill="#2a2230" />
        <path d="M70 90 L68 110 L80 110 L82 88 Z M34 86 L30 110 L42 110 L46 88 Z" fill="#3d3448" />
        <path d="M28 76 C26 60 32 46 44 40 L48 30 L55 40 L64 32 L65 44 L76 42 L71 53 L82 56 L72 63 L78 71 L62 72 C52 80 40 82 28 76 Z" fill="#ff6a1a" />
        <path d="M36 72 C36 60 42 52 50 48 L56 54 L64 50 L64 58 L70 62 L58 66 C50 72 44 74 36 72 Z" fill="#ffb02e" strokeWidth={2} />
        <path d="M36 48 L40 28 L50 46 Z" fill="#2a2230" />
        <path d="M6 64 C6 56 14 54 24 52 L32 44 C44 42 52 52 50 64 C48 74 38 78 28 76 L12 76 C6 74 6 68 6 64 Z" fill="#3d3448" />
        <path d="M8 70 L30 70" fill="none" strokeWidth={2.5} />
        <path d="M12 70 L14 76 L17 70 Z M21 70 L23 76 L26 70 Z" fill="#fff" strokeWidth={1.5} />
      </g>
      <circle cx="8" cy="61" r="3" fill={INK} />
      <path d="M30 108 L34 104 M72 108 L76 104 M60 82 L70 88 L84 84 M74 76 L80 78" fill="none" stroke="#ff6a1a" strokeWidth={2.5} strokeLinecap="round" />
      <Eye x={32} y={56} r={4.5} glow="#ffb02e" angry />
    </CharacterSvg>
  );
}

export function CinderDrake() {
  return (
    <CharacterSvg shadow={54}>
      <circle cx="60" cy="60" r="56" fill="#ff5a1a" opacity={0.12} />
      <path d="M90 104 C110 106 118 92 112 76" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" />
      <path d="M90 104 C110 106 118 92 112 76" fill="none" stroke="#2f2530" strokeWidth={7} strokeLinecap="round" />
      <g {...ink}>
        <path d="M112 80 L106 68 L118 70 Z" fill="#ff6a1a" strokeWidth={2.5} />
        <path d="M64 50 C74 20 98 4 118 6 C110 16 112 26 118 32 C108 34 106 42 110 52 C98 50 90 56 90 66 Z" fill="#5a2226" />
        <path d="M68 46 L112 10 M78 54 L114 32 M86 60 L108 50" fill="none" stroke="#2a1416" strokeWidth={2} />
        <path d="M70 96 C68 104 70 112 76 112 L96 112 C98 104 96 96 88 88 Z" fill="#241c28" />
        <path d="M26 112 C20 86 32 62 56 56 C82 52 102 70 100 94 C100 104 94 112 86 112 Z" fill="#2f2530" />
        <path d="M54 58 L60 46 L66 56 Z M70 56 L80 46 L80 60 Z M86 64 L98 58 L94 72 Z" fill="#ff6a1a" strokeWidth={2.5} />
        <path d="M36 110 C32 90 38 74 52 68 C62 80 66 96 64 110 Z" fill="#ff8a2a" />
        <path d="M18 112 C16 104 22 96 32 94 C40 96 42 104 40 112 Z" fill="#3d3240" />
        <path d="M42 76 C32 62 28 48 34 38 L52 40 C48 50 50 62 58 68 Z" fill="#2f2530" />
        <path d="M36 28 C38 14 48 6 60 4 C52 12 48 20 46 32 Z M26 26 C26 16 30 10 38 8 C34 14 32 20 34 28 Z" fill="#e8dcc4" />
        <path d="M2 42 C4 32 16 26 28 26 C42 24 52 30 52 42 C52 50 46 54 38 54 L14 54 C6 52 2 48 2 42 Z" fill="#3d3240" />
        <path d="M8 54 L34 54 C40 58 38 64 30 64 L12 60 Z" fill="#2f2530" />
      </g>
      <path d="M10 54 L34 54 L31 58 L13 57 Z" fill="#ff5a1a" />
      <path d="M14 54 L16 58 L18 54 Z M24 54 L26 58 L28 54 Z M16 60 L18 56 L20 60 Z" fill="#fff" />
      <path d="M40 82 L60 78 M38 92 L63 90 M38 102 L64 102" stroke="#c8431f" strokeWidth={2.5} strokeLinecap="round" />
      <circle cx="5" cy="40" r="1.8" fill={INK} />
      <circle cx="2" cy="30" r="4" fill="#8a8580" opacity={0.7} />
      <circle cx="8" cy="22" r="5" fill="#8a8580" opacity={0.55} />
      <circle cx="14" cy="13" r="3.5" fill="#8a8580" opacity={0.4} />
      <circle cx="104" cy="96" r="2" fill="#ffb02e" />
      <circle cx="12" cy="80" r="1.6" fill="#ffd23a" />
      <Eye x={30} y={37} r={5.5} glow="#ffd23a" angry />
    </CharacterSvg>
  );
}
