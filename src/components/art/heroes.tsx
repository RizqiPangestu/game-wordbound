import type { ComponentType } from "react";
import { HEROES, TWIN_ACCENT } from "../../lib/heroes";
import { Sprite, renderedArt } from "./Sprite";
import type { HeroId } from "../../lib/types";
import { Hero } from "./Hero";
import { CharacterSvg, Eye, INK, ink } from "./parts";

/** `accent` is the scarf or cape color; PvP changes it when both players pick the same character. */
export interface HeroArtProps {
  accent: string;
}

/** Bruna, a bear blacksmith with an ink-stamp hammer. Faces right. */
function Bruna({ accent }: HeroArtProps) {
  return (
    <CharacterSvg shadow={36}>
      <g {...ink}>
        {/* hammer, held behind the shoulder */}
        <path d="M78 96 L100 34" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M78 96 L100 34" fill="none" stroke="#a0693a" strokeWidth={4} />
        <path d="M84 12 L118 24 L111 44 L77 32 Z" fill="#64748b" />
        <path d="M84 12 L92 15 L85 35 L77 32 Z" fill="#94a3b8" />
        <path d="M110 21 L118 24 L111 44 L103 41 Z" fill={INK} />
        {/* feet */}
        <ellipse cx="46" cy="108" rx="12" ry="6" fill="#5b3a21" />
        <ellipse cx="72" cy="108" rx="12" ry="6" fill="#5b3a21" />
        {/* body */}
        <path d="M30 106 C24 82 34 64 58 62 C84 64 92 84 86 106 Z" fill="#8a5a34" />
        {/* apron */}
        <path d="M44 76 L76 76 L80 104 L40 104 Z" fill="#4b5563" />
        <path d="M48 88 L70 88 L69 98 L49 98 Z" fill="#6b7280" strokeWidth={2} />
        {/* scarf */}
        <path d="M36 66 Q58 80 82 66 L82 74 Q58 88 36 74 Z" fill={accent} />
        {/* ears */}
        <circle cx="36" cy="22" r="9" fill="#8a5a34" />
        <circle cx="36" cy="22" r="4" fill="#d6a77a" strokeWidth={2} />
        <circle cx="74" cy="20" r="9" fill="#8a5a34" />
        <circle cx="74" cy="20" r="4" fill="#d6a77a" strokeWidth={2} />
        {/* head */}
        <path d="M28 44 C28 24 42 16 58 16 C76 16 88 28 88 44 C88 60 76 68 58 68 C40 68 28 60 28 44 Z" fill="#9a6a40" />
        <path d="M62 48 C70 40 90 42 92 52 C92 62 74 66 66 60 C60 56 60 52 62 48 Z" fill="#ecc9a0" />
        <ellipse cx="86" cy="46" rx="5" ry="3.6" fill={INK} />
        <path d="M74 58 Q80 62 87 57" fill="none" strokeWidth={2.5} />
        {/* bandana */}
        <path d="M30 34 C36 18 78 14 87 34 C70 26 48 26 30 34 Z" fill={accent} />
        <path d="M31 33 L16 28 L22 38 L14 44 L32 39 Z" fill={accent} />
        {/* arms */}
        <path d="M74 78 Q84 88 84 84" fill="none" stroke={INK} strokeWidth={13} />
        <path d="M74 78 Q84 88 84 84" fill="none" stroke="#8a5a34" strokeWidth={7} />
        <circle cx="84" cy="83" r="7" fill="#9a6a40" />
      </g>
      <Eye x={60} y={41} r={5} look={1} />
      <Eye x={76} y={38} r={5} look={1} />
      <path d="M53 32 L65 35 M71 32 L81 29" {...ink} strokeWidth={3} />
    </CharacterSvg>
  );
}

/** Bodo, a badger knight who uses a giant dictionary as a shield. Faces right. */
function Bodo({ accent }: HeroArtProps) {
  return (
    <CharacterSvg shadow={35}>
      <g {...ink}>
        {/* cape */}
        <path d="M42 66 C26 76 18 94 20 108 L48 106 Z" fill={accent} />
        {/* feet */}
        <ellipse cx="48" cy="108" rx="10" ry="5.5" fill="#475569" />
        <ellipse cx="70" cy="108" rx="10" ry="5.5" fill="#475569" />
        {/* body in plate armor */}
        <path d="M36 106 C32 84 40 68 58 66 C76 68 84 86 80 106 Z" fill="#94a3b8" />
        <path d="M40 88 Q58 96 79 88" fill="none" strokeWidth={2.5} />
        <path d="M58 68 L58 104" fill="none" strokeWidth={2} />
        {/* head */}
        <path d="M34 46 C34 28 46 20 60 20 C76 20 86 30 90 42 C98 46 104 50 102 55 C98 62 86 66 74 66 C50 68 34 62 34 46 Z" fill="#f8fafc" />
        {/* badger stripes */}
        <path d="M42 28 C50 24 58 30 64 40 C70 48 78 50 88 50 C80 58 66 58 56 50 C48 44 42 38 42 28 Z" fill="#374151" />
        <path d="M66 21 C74 22 82 28 86 36 C80 36 72 30 66 21 Z" fill="#374151" />
        <circle cx="101" cy="54" r="3.8" fill={INK} />
        <path d="M82 61 Q88 63 93 60" fill="none" strokeWidth={2.5} />
        {/* ears */}
        <circle cx="40" cy="26" r="6.5" fill="#374151" />
        <circle cx="40" cy="26" r="2.6" fill="#f8fafc" strokeWidth={1.5} />
        {/* helmet */}
        <path d="M38 32 C38 10 78 8 82 28 C68 20 52 22 38 32 Z" fill="#94a3b8" />
        <path d="M58 13 C52 2 40 0 34 6 C42 6 46 12 52 16 Z" fill={accent} />
        {/* dictionary shield */}
        <path d="M74 64 L110 60 L113 98 L77 104 Z" fill={accent} />
        <path d="M74 64 L80 63 L83 103 L77 104 Z" fill="#fdf8ec" strokeWidth={2} />
        <path d="M86 70 L105 68 L107 90 L88 93 Z" fill="none" stroke="#fde68a" strokeWidth={2.5} />
        <path d="M91 88 L96 73 L103 86 M93 83 L100 82" fill="none" stroke="#fde68a" strokeWidth={2.8} />
      </g>
      <Eye x={66} y={44} r={4.8} look={1} />
      <Eye x={81} y={41} r={4.8} look={1} />
      <path d="M60 37 L70 38 M78 35 L86 34" {...ink} stroke="#f8fafc" strokeWidth={2.5} />
    </CharacterSvg>
  );
}

/** Luma, a rabbit enchanter with a starry hat and a glowing letter. Faces right. */
function Luma({ accent }: HeroArtProps) {
  return (
    <CharacterSvg shadow={28}>
      <g transform="translate(6 12) scale(0.9)">
      <g {...ink}>
        {/* tail */}
        <circle cx="34" cy="96" r="8" fill="#fff" />
        {/* feet */}
        <ellipse cx="50" cy="109" rx="11" ry="5" fill="#f1f5f9" />
        <ellipse cx="72" cy="109" rx="11" ry="5" fill="#f1f5f9" />
        {/* robe */}
        <path d="M36 107 C40 86 46 72 60 70 C74 72 82 88 86 107 Q60 112 36 107 Z" fill={accent} />
        <path d="M58 71 L52 108 L70 108 L63 71 Z" fill="#fde68a" strokeWidth={2} />
        {/* back ear */}
        <path d="M44 26 C30 14 22 0 28 -4 C36 -6 48 8 52 22 Z" fill="#e2e8f0" />
        <path d="M42 20 C34 12 29 3 31 1 C36 1 44 11 47 19 Z" fill="#f9a8d4" strokeWidth={1.5} />
        {/* head */}
        <path d="M38 46 C38 30 48 24 62 24 C78 24 88 34 88 47 C88 60 76 68 62 68 C46 68 38 60 38 46 Z" fill="#fff" />
        <ellipse cx="80" cy="56" rx="6" ry="4" fill="#fbcfe8" stroke="none" />
        <path d="M84 48 L91 48 L87.5 52 Z" fill="#f472b6" strokeWidth={2} />
        <path d="M87 52 Q84 58 79 56" fill="none" strokeWidth={2.2} />
        {/* wizard hat */}
        <path d="M34 30 C48 20 76 18 92 28 C78 36 48 38 34 30 Z" fill={accent} />
        <path d="M46 26 C52 12 58 4 74 -6 C72 4 80 14 80 25 C70 30 56 30 46 26 Z" fill={accent} />
        <path d="M47 24 C56 28 70 28 80 23 L80 27 C70 31 56 31 46 28 Z" fill="#fde68a" strokeWidth={2} />
        <path d="M64 8 L66 13 L71 13 L67 16 L69 21 L64 18 L60 21 L61 16 L57 13 L62 13 Z" fill="#fde68a" strokeWidth={1.5} />
        {/* front ear, folded over the brim */}
        <path d="M82 26 C94 14 106 12 108 20 C106 28 94 32 86 33 Z" fill="#fff" />
        {/* arm and floating letter */}
        <path d="M74 80 Q86 88 94 78" fill="none" stroke={INK} strokeWidth={9} />
        <path d="M74 80 Q86 88 94 78" fill="none" stroke={accent} strokeWidth={4} />
        <circle cx="95" cy="77" r="5" fill="#fff" />
        <circle cx="106" cy="58" r="15" fill="#fde047" opacity={0.3} stroke="none" />
        <path d="M97 50 L114 48 L116 65 L99 67 Z" fill="#fff6dc" strokeWidth={2.5} />
        <path d="M103 63 L106 52 L111 62 M104.5 59 L109.5 58.4" fill="none" strokeWidth={2.4} />
      </g>
      <Eye x={64} y={46} r={5.6} look={1} />
      <Eye x={79} y={44} r={5.2} look={1} />
      </g>
    </CharacterSvg>
  );
}

/** Orin, an owl mystic with a rune amulet and a reading staff. Faces right. */
function Orin({ accent }: HeroArtProps) {
  return (
    <CharacterSvg shadow={30}>
      <g {...ink}>
        {/* staff */}
        <path d="M99 108 L99 34" fill="none" stroke={INK} strokeWidth={8} />
        <path d="M99 108 L99 34" fill="none" stroke="#a0693a" strokeWidth={3.5} />
        <circle cx="99" cy="26" r="15" fill="#5eead4" opacity={0.3} stroke="none" />
        <path d="M99 12 L109 25 L99 39 L89 25 Z" fill="#2dd4bf" />
        <path d="M99 12 L102 25 L99 39" fill="none" stroke="#ccfbf1" strokeWidth={2} />
        {/* tail and feet */}
        <path d="M34 92 L20 110 L44 104 Z" fill="#6b4a2f" />
        <path d="M46 108 L58 108 M66 108 L78 108" stroke="#f59e0b" strokeWidth={6} />
        <path d="M46 108 L58 108 M66 108 L78 108" fill="none" stroke={INK} strokeWidth={1.5} />
        {/* body */}
        <path d="M32 104 C26 78 38 58 60 58 C82 58 92 80 84 104 Q58 112 32 104 Z" fill="#a67c52" />
        <path d="M46 104 C42 84 50 72 63 72 C76 74 80 90 77 104 Q62 109 46 104 Z" fill="#f3e2c0" />
        <path d="M54 84 l4 4 l4 -4 M64 84 l4 4 l4 -4 M58 94 l4 4 l4 -4" fill="none" stroke="#a67c52" strokeWidth={2.2} />
        {/* wing over the staff */}
        <path d="M36 72 C26 84 26 98 34 104 C44 98 48 86 46 74 Z" fill="#7c5836" />
        <path d="M80 72 C90 72 100 76 104 82 C98 92 86 90 78 84 Z" fill="#7c5836" />
        {/* hood */}
        <path d="M30 50 C28 70 44 74 60 74 C78 74 92 68 90 48 L96 62 C92 78 76 82 60 82 C42 82 26 76 24 62 Z" fill={accent} />
        {/* head with ear tufts */}
        <path d="M32 22 L26 4 L46 14 C54 11 68 11 76 14 L94 4 L90 24 C96 38 92 56 80 64 C68 72 50 72 40 64 C28 54 26 36 32 22 Z" fill="#a67c52" />
        <path d="M38 40 C38 26 54 24 62 34 C70 24 88 26 88 40 C88 54 72 60 62 50 C54 60 38 54 38 40 Z" fill="#f3e2c0" />
        <path d="M60 44 L69 46 L63 56 Z" fill="#f59e0b" strokeWidth={2.4} />
        {/* amulet */}
        <path d="M48 74 Q62 92 78 73" fill="none" stroke="#facc15" strokeWidth={2.5} />
        <circle cx="62" cy="84" r="5.5" fill="#2dd4bf" strokeWidth={2.5} />
      </g>
      <Eye x={51} y={40} r={8} look={1} />
      <Eye x={76} y={40} r={8} look={1} />
      <path d="M40 27 L56 31 M71 31 L87 26" {...ink} strokeWidth={3} />
    </CharacterSvg>
  );
}

const ART: Record<HeroId, ComponentType<HeroArtProps>> = { pip: Hero, bruna: Bruna, bodo: Bodo, luma: Luma, orin: Orin };

/** The 2D drawing of a hero. `accent` is its scarf or cape colour. */
export function HeroSvg({ id, accent }: { id: HeroId; accent?: string }) {
  const Art = ART[id];
  return <Art accent={accent ?? HEROES[id].color} />;
}

/** A hero: the picture rendered from its 3D model, or its 2D drawing. `twin` is the duel colour for a second copy. */
export function HeroArt({ id, twin = false }: { id: HeroId; twin?: boolean }) {
  const art = renderedArt(`hero/${id}${twin ? "-twin" : ""}`);
  return art ? <Sprite {...art} /> : <HeroSvg id={id} accent={twin ? TWIN_ACCENT : undefined} />;
}
