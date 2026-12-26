import { CharacterSvg, Eye, INK, ink } from "./parts";

export function CloudRam() {
  return (
    <CharacterSvg shadow={38}>
      <g {...ink}>
        {/* legs + hooves */}
        <path d="M44 88 L42 110 L52 110 L54 88 Z M74 88 L74 110 L84 110 L82 88 Z" fill="#5b6478" />
        <path d="M41 106 L53 106 L53 113 L41 113 Z M73 106 L85 106 L85 113 L73 113 Z" fill="#2f3442" strokeWidth={2} />
        {/* puffy tail */}
        <circle cx="104" cy="66" r="8" fill="#e3e9f2" />
        {/* cloud wool body */}
        <path d="M32 78 C24 70 30 58 42 60 C42 48 58 44 64 52 C70 42 88 44 90 56 C102 54 108 66 102 74 C110 82 102 96 92 92 C88 100 74 100 70 94 C64 100 48 100 44 92 C34 96 26 86 32 78 Z" fill="#f4f7fb" />
        <path d="M52 82 C54 76 62 76 62 82 M76 70 C78 64 86 64 86 70 M80 88 C82 84 88 84 90 88" fill="none" stroke="#b9c6d9" strokeWidth={2.5} />
        {/* face */}
        <path d="M18 54 C14 62 14 76 22 80 C30 84 40 78 42 70 L44 54 C40 44 24 44 18 54 Z" fill="#7d8aa3" />
        <ellipse cx="22" cy="72" rx="8" ry="6.5" fill="#9aa7bf" strokeWidth={2.5} />
        <path d="M17 70 L19 71 M22 77 Q25 79 28 76" fill="none" strokeWidth={2} />
        {/* wool tuft */}
        <path d="M22 50 C20 40 32 36 36 42 C40 36 50 40 48 48 C42 46 30 46 22 50 Z" fill="#f4f7fb" />
      </g>
      {/* curled horn */}
      <path d="M40 50 C54 42 64 54 58 64 C52 72 42 66 46 58 C48 54 54 56 52 60" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <path d="M40 50 C54 42 64 54 58 64 C52 72 42 66 46 58 C48 54 54 56 52 60" fill="none" stroke="#d9b779" strokeWidth={5} strokeLinecap="round" />
      <Eye x={29} y={60} r={4.5} angry />
      <path d="M96 28 L90 40 L96 40 L91 50" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M96 28 L90 40 L96 40 L91 50" fill="none" stroke="#ffe14d" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
    </CharacterSvg>
  );
}

export function Thunderbird() {
  return (
    <CharacterSvg shadow={28} floating>
      <g transform="translate(0 10)">
        <circle cx="60" cy="52" r="46" fill="#9cc4ff" opacity={0.15} />
        <g {...ink}>
          {/* back wing */}
          <path d="M72 50 C80 24 98 10 116 6 C112 16 114 20 108 26 C116 28 112 38 104 40 C110 46 104 52 94 52 Z" fill="#2a4590" />
          {/* front wing */}
          <path d="M60 50 C48 28 26 12 4 10 C10 18 6 22 12 28 C4 32 8 40 16 42 C10 48 16 54 26 54 C34 60 48 62 60 60 Z" fill="#4f7fe0" />
          <path d="M14 28 L36 36 M18 42 L40 46" fill="none" strokeWidth={2} />
          {/* tail */}
          <path d="M74 72 L100 84 L92 88 L98 96 L84 92 L82 98 L68 80 Z" fill="#2a4590" />
          {/* talons */}
          <path d="M54 80 L50 92 L44 94 M50 92 L50 98 M50 92 L56 96 M66 80 L66 92 L60 96 M66 92 L68 98 M66 92 L72 96" fill="none" stroke="#e6b33a" strokeWidth={3} />
          {/* body */}
          <path d="M38 52 C38 38 56 34 68 40 C82 46 84 66 76 76 C68 86 50 84 44 74 C40 66 38 60 38 52 Z" fill="#3c66c4" />
          <path d="M44 60 C46 72 56 80 68 78 C64 72 58 64 56 56 Z" fill="#cfe2ff" strokeWidth={2} />
          {/* head, lightning crest, hooked beak */}
          <path d="M44 28 L50 12 L52 22 L60 14 L58 30 Z" fill="#ffd84a" />
          <circle cx="42" cy="38" r="14" fill="#3c66c4" />
          <path d="M30 32 L14 36 C12 42 14 46 18 47 C20 42 24 42 30 44 Z" fill="#ffd84a" />
        </g>
        <path d="M44 46 C48 50 54 50 56 46" fill="none" stroke="#cfe2ff" strokeWidth={2.5} strokeLinecap="round" />
        <Eye x={37} y={35} r={4.5} angry />
        {[
          "M106 44 L98 56 L106 56 L96 72",
          "M16 54 L10 64 L16 64 L10 76",
          "M84 4 L80 12 L86 12 L82 20",
        ].map((d) => (
          <g key={d}>
            <path d={d} fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
            <path d={d} fill="none" stroke="#ffe14d" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
          </g>
        ))}
      </g>
    </CharacterSvg>
  );
}

export function KiteBandit() {
  return (
    <CharacterSvg shadow={34}>
      {/* glider strings */}
      <path d="M40 40 L20 24 M80 40 L100 24 M40 40 L60 18 M80 40 L60 18" stroke={INK} strokeWidth={1.5} />
      <g {...ink}>
        {/* kite glider */}
        <path d="M4 26 L60 4 L116 26 L60 18 Z" fill="#e5484d" />
        <path d="M32 15 L60 4 L60 18 L34 22 Z M88 15 L60 4 L60 18 L86 22 Z" fill="#ffd84a" strokeWidth={2.5} />
        <path d="M38 40 L82 40" fill="none" strokeWidth={4} />
        {/* legs dangling */}
        <path d="M48 94 L44 106 L54 108 L56 94 Z M64 94 L68 108 L78 106 L72 94 Z" fill="#3a3a4a" />
        <path d="M42 104 L54 106 L52 112 L40 110 Z M68 106 L80 104 L82 110 L70 112 Z" fill="#6b4226" strokeWidth={2.5} />
        {/* loot sack */}
        <path d="M74 70 C92 62 100 76 94 90 C88 98 76 96 74 86 Z" fill="#c9a86b" />
        <path d="M84 76 L88 82 M86 74 L82 82" fill="none" strokeWidth={2} />
        {/* body */}
        <path d="M44 96 L46 62 L74 62 L76 96 Z" fill="#2f6f73" />
        <path d="M45 82 L75 82 L75 88 L45 88 Z" fill="#e6b33a" strokeWidth={2.5} />
        {/* arms up to the bar */}
        <path d="M48 66 L42 40 M72 66 L78 40" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M48 66 L42 40 M72 66 L78 40" fill="none" stroke="#2f6f73" strokeWidth={5} />
        <circle cx="42" cy="40" r="4.5" fill="#f0c9a4" strokeWidth={2.5} />
        <circle cx="78" cy="40" r="4.5" fill="#f0c9a4" strokeWidth={2.5} />
        {/* head + mask */}
        <circle cx="58" cy="50" r="14" fill="#f0c9a4" />
        <path d="M44 46 C44 32 72 32 72 46 C64 42 52 42 44 46 Z" fill="#6b4226" />
        <path d="M71 47 L90 40 L88 48 Z M71 51 L92 54 L86 60 Z" fill="#1d1d26" strokeWidth={2.5} />
        <path d="M44 45 L72 45 L72 53 L44 53 Z" fill="#1d1d26" strokeWidth={2.5} />
        <path d="M52 58 L60 57" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={51} y={49} r={3.5} angry />
      <Eye x={63} y={49} r={3.5} angry />
      <path d="M100 70 L116 70 M104 80 L118 80 M8 62 L20 62" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
    </CharacterSvg>
  );
}

export function StormMonk() {
  return (
    <CharacterSvg shadow={34}>
      <circle cx="24" cy="20" r="17" fill="#9cd6ff" opacity={0.3} />
      <path d="M24 112 L24 28" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M24 112 L24 28" stroke="#8a5a2b" strokeWidth={4} strokeLinecap="round" />
      <g {...ink}>
        {/* staff head + orb */}
        <path d="M16 32 C14 22 18 14 24 12 C30 14 34 22 32 32 Z" fill="none" stroke="#e6b33a" strokeWidth={3} />
        <circle cx="24" cy="21" r="8" fill="#dff3ff" />
        {/* robe */}
        <path d="M34 112 L44 62 L78 62 L88 112 Z" fill="#3b6fc4" />
        <path d="M60 62 L64 112 L88 112 L78 62 Z" fill="#2a5299" />
        <path d="M44 62 L60 84 L78 62" fill="none" stroke="#dff3ff" strokeWidth={3} />
        <path d="M42 84 L80 84 L81 90 L41 90 Z" fill="#ffd84a" strokeWidth={2.5} />
        <path d="M70 90 L72 104 L78 104 L74 90 Z" fill="#ffd84a" strokeWidth={2} />
        {/* arm to the staff */}
        <path d="M48 68 L28 74" fill="none" stroke={INK} strokeWidth={11} />
        <path d="M48 68 L28 74" fill="none" stroke="#3b6fc4" strokeWidth={6} />
        <circle cx="25" cy="74" r="5.5" fill="#e8b98f" />
        {/* head */}
        <circle cx="60" cy="46" r="15" fill="#e8b98f" />
        <path d="M44 50 C40 50 40 44 45 44 M76 50 C80 50 80 44 75 44" fill="#e8b98f" strokeWidth={2.5} />
        <path d="M52 56 Q58 52 66 56" fill="none" strokeWidth={2.5} />
        {/* prayer beads */}
        {[46, 52, 60, 68, 74].map((x, i) => (
          <circle key={x} cx={x} cy={64 + (i === 2 ? 4 : i % 4 === 0 ? 0 : 3)} r={3} fill="#7fe8ff" strokeWidth={1.8} />
        ))}
      </g>
      <path d="M60 32 L56 38 L61 38 L57 44" fill="none" stroke="#2f78e0" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M27 14 L21 21 L26 21 L20 29" fill="none" stroke="#2f78e0" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M8 10 L12 14 M40 12 L36 16 M6 30 L11 28" stroke="#ffe14d" strokeWidth={2.5} strokeLinecap="round" />
      <Eye x={54} y={45} r={4} angry />
      <Eye x={66} y={45} r={4} angry />
    </CharacterSvg>
  );
}

export function WindDjinn() {
  return (
    <CharacterSvg shadow={22} floating>
      <circle cx="18" cy="56" r="12" fill="#cfeff7" opacity={0.35} />
      <g {...ink}>
        {/* whirlwind tail */}
        <path d="M32 70 C38 62 84 62 90 70 C88 80 76 84 72 92 C68 98 66 102 60 108 C54 108 58 100 52 94 C46 88 34 82 32 70 Z" fill="#9edcec" />
        <path d="M38 76 C50 80 72 80 84 74 M46 86 C56 90 66 88 74 84 M54 96 C58 98 62 98 66 94" fill="none" stroke="#e8fbff" strokeWidth={3} />
        {/* torso */}
        <path d="M40 70 C38 54 48 48 60 48 C72 48 82 54 80 70 C70 74 50 74 40 70 Z" fill="#45b8c9" />
        <path d="M44 62 L76 62 L74 68 L46 68 Z" fill="#7b3fb0" strokeWidth={2.5} />
        {/* back arm crossed */}
        <path d="M74 56 L88 62 L80 70" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M74 56 L88 62 L80 70" fill="none" stroke="#45b8c9" strokeWidth={5} />
        {/* front arm casting */}
        <path d="M46 56 L28 58 L20 54" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M46 56 L28 58 L20 54" fill="none" stroke="#45b8c9" strokeWidth={5} />
        <path d="M30 52 L34 52 L34 62 L30 62 Z" fill="#e6b33a" strokeWidth={2} />
        <circle cx="20" cy="54" r="5" fill="#45b8c9" strokeWidth={2.5} />
        {/* head */}
        <circle cx="58" cy="36" r="13" fill="#45b8c9" />
        <path d="M45 36 L36 30 L44 42 Z" fill="#45b8c9" strokeWidth={2.5} />
        <path d="M52 22 C52 12 64 12 64 22 C70 14 80 18 84 10 C84 22 74 28 64 26 Z" fill="#f4f7fb" />
        <path d="M50 46 L56 56 L60 46 Z" fill="#1d4f6b" strokeWidth={2} />
        <path d="M52 44 Q57 42 62 44" fill="none" strokeWidth={2} />
      </g>
      <circle cx="44" cy="46" r="2.5" fill="#e6b33a" stroke={INK} strokeWidth={1.5} />
      <path d="M12 52 C6 52 6 60 12 60 C16 60 16 56 12 56 M18 40 C12 40 12 48 18 48" fill="none" stroke="#e8fbff" strokeWidth={2.5} strokeLinecap="round" />
      <Eye x={52} y={34} r={4} angry glow="#e8fbff" />
      <Eye x={63} y={34} r={4} angry glow="#e8fbff" />
      <path d="M96 30 L114 30 M92 44 L110 44 M98 96 L114 96" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
    </CharacterSvg>
  );
}

export function StormTitan() {
  return (
    <CharacterSvg shadow={52}>
      <circle cx="60" cy="58" r="58" fill="#5aa0ff" opacity={0.13} />
      {/* bolt in hand */}
      <path d="M22 0 L10 26 L22 26 L6 56" fill="none" stroke="#fff6a0" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" opacity={0.35} />
      <path d="M22 0 L10 26 L22 26 L6 56" fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
      <path d="M22 0 L10 26 L22 26 L6 56" fill="none" stroke="#ffe14d" strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" />
      <g {...ink}>
        {/* stone legs */}
        <path d="M34 92 L28 113 L56 113 L56 92 Z M66 92 L66 113 L94 113 L88 92 Z" fill="#6f7c88" />
        <path d="M36 102 L50 102 M72 104 L86 104" fill="none" strokeWidth={2} />
        {/* back arm + fist */}
        <path d="M90 64 L104 92" fill="none" stroke={INK} strokeWidth={16} />
        <path d="M90 64 L104 92" fill="none" stroke="#586470" strokeWidth={10} />
        <circle cx="106" cy="96" r="10" fill="#6f7c88" />
        {/* armored torso */}
        <path d="M24 96 C22 70 32 52 60 50 C88 52 98 70 96 96 Z" fill="#3d4a6b" />
        <path d="M42 60 L78 60 L74 84 L60 92 L46 84 Z" fill="#586a92" />
        <path d="M63 64 L55 76 L63 76 L56 88" fill="none" stroke="#ffe14d" strokeWidth={3} />
        {/* cloud belt */}
        <path d="M20 96 C14 90 20 82 30 86 C34 78 46 80 48 86 C54 80 66 80 68 86 C72 78 86 80 88 86 C98 82 104 90 98 96 C102 102 94 108 86 104 C80 108 70 108 66 104 C60 108 48 108 44 104 C36 108 24 106 20 96 Z" fill="#c7d0e0" />
        {/* front arm raised */}
        <path d="M34 62 L18 38" fill="none" stroke={INK} strokeWidth={16} />
        <path d="M34 62 L18 38" fill="none" stroke="#586470" strokeWidth={10} />
        <circle cx="16" cy="34" r="9" fill="#6f7c88" />
        {/* cloud pauldrons */}
        <path d="M14 62 C8 52 18 42 28 46 C34 38 48 44 46 54 C50 62 42 70 34 66 C26 72 12 70 14 62 Z" fill="#c7d0e0" />
        <path d="M106 62 C112 52 102 42 92 46 C86 38 72 44 74 54 C70 62 78 70 86 66 C94 72 108 70 106 62 Z" fill="#9aa6bd" />
        {/* stone head */}
        <path d="M44 52 C42 36 48 28 60 28 C72 28 78 36 76 52 C70 56 50 56 44 52 Z" fill="#6f7c88" />
        <path d="M47 38 L73 38 L73 47 L47 47 Z" fill="#1d1d26" strokeWidth={2.5} />
        <path d="M52 50 L68 50" fill="none" strokeWidth={2.5} />
        {/* crackling crown */}
        <path d="M42 32 L40 14 L48 24 L52 4 L60 20 L68 4 L72 24 L80 14 L78 32 Z" fill="#ffd84a" />
        <circle cx="60" cy="27" r="3" fill="#7fe8ff" strokeWidth={1.5} />
      </g>
      <Eye x={54} y={42} r={4} angry glow="#7fe8ff" />
      <Eye x={66} y={42} r={4} angry glow="#7fe8ff" />
      <path d="M34 8 L38 14 L34 16 L38 22 M86 6 L82 12 L86 14 L82 20 M100 26 L106 24 M96 38 L104 40" fill="none" stroke="#fff6a0" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
    </CharacterSvg>
  );
}
