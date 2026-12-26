import { CharacterSvg, Eye, INK, ink } from "./parts";

/** Pip, a fox adventurer with an explorer hat and a word-slinging quill. Faces right. */
export function Hero({ accent }: { accent: string }) {
  return (
    <CharacterSvg shadow={30}>
      <g {...ink}>
        {/* tail */}
        <path d="M44 98 C22 102 4 84 8 62 C11 48 24 48 27 60 C30 74 36 84 50 86 Z" fill="#ef8434" />
        <path d="M8 62 C11 48 24 48 27 60 C20 63 13 65 8 62 Z" fill="#fff4e6" />
        {/* feet */}
        <ellipse cx="52" cy="108" rx="9" ry="5" fill="#5a3825" />
        <ellipse cx="72" cy="108" rx="9" ry="5" fill="#5a3825" />
        {/* body */}
        <path d="M44 106 C41 88 46 72 61 70 C76 72 82 88 79 106 Z" fill="#ef8434" />
        <ellipse cx="63" cy="92" rx="10" ry="11" fill="#fff4e6" />
        {/* satchel */}
        <path d="M50 72 L76 98" fill="none" stroke="#6b4423" strokeWidth={4} />
        <path d="M44 90 L56 90 L56 102 L44 102 Z" fill="#a0693a" />
        <path d="M44 90 L56 90 L56 95 L44 95 Z" fill="#7d4f2a" />
        {/* scarf */}
        <path d="M48 70 L36 84 L42 76 L32 80 L46 68 Z" fill={accent} />
        <path d="M46 69 Q62 78 78 69 L78 75 Q62 84 46 75 Z" fill={accent} />
        {/* ears */}
        <path d="M44 32 L30 8 L56 24 Z" fill="#ef8434" />
        <path d="M44 28 L36 14 L51 24 Z" fill="#5a3825" strokeWidth={2} />
        <path d="M76 24 L94 6 L90 32 Z" fill="#ef8434" />
        <path d="M79 24 L90 13 L88 28 Z" fill="#5a3825" strokeWidth={2} />
        {/* head */}
        <path d="M38 46 C38 30 50 24 64 24 C80 24 90 32 92 44 C100 48 105 52 103 56 C99 62 88 64 80 64 C72 68 50 68 42 60 C38 56 38 52 38 46 Z" fill="#f5913f" />
        <path d="M66 54 C76 51 92 50 103 56 C99 62 88 64 80 64 C74 66 66 62 66 54 Z" fill="#fff4e6" />
        <circle cx="102" cy="55" r="3.6" fill={INK} />
        <path d="M84 60 Q90 64 96 60" fill="none" strokeWidth={2.5} />
        {/* explorer hat */}
        <ellipse cx="62" cy="29" rx="29" ry="6" fill="#cfa865" />
        <path d="M43 29 C43 10 81 10 81 29 Z" fill="#e8c98a" />
        <path d="M44 22 L80 22 L81 28 L43 28 Z" fill="#8a5a2b" strokeWidth={2.5} />
        {/* arm + quill */}
        <path d="M91 88 L109 48 C112 41 118 43 116 50 L95 91 Z" fill="#fdf8ec" />
        <path d="M100 70 L110 50" fill="none" stroke="#c9b48f" strokeWidth={2} />
        <path d="M91 88 L95 91 L90 98 Z" fill="#e6b33a" strokeWidth={2} />
        <path d="M70 78 Q80 86 90 86" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M70 78 Q80 86 90 86" fill="none" stroke="#ef8434" strokeWidth={4} />
        <circle cx="92" cy="86" r="5" fill="#f5913f" />
      </g>
      <Eye x={70} y={42} r={5.5} look={1} />
      <Eye x={84} y={41} r={5.5} look={1} />
      <path d="M64 33 L74 35 M80 34 L89 33" {...ink} strokeWidth={2.5} />
    </CharacterSvg>
  );
}
