import type { PetId } from "../../lib/types";
import { CharacterSvg, Eye, INK, ink } from "./parts";
import { Sprite, renderedArt } from "./Sprite";

function Sparky() {
  return (
    <CharacterSvg shadow={30} floating>
      <g {...ink}>
        <path d="M30 86 C14 90 8 76 14 66 C16 74 22 78 32 76 Z" fill="#d9412b" />
        <path d="M10 64 C6 56 12 50 16 56 C20 50 24 58 18 64 Z" fill="#ffb02e" />
        <path d="M52 62 C40 38 16 32 6 44 C16 46 18 54 16 62 C28 58 40 62 46 72 Z" fill="#8a4fd0" />
        <path d="M34 98 C26 78 34 56 58 56 C80 56 88 78 80 98 Z" fill="#e5533a" />
        <ellipse cx="58" cy="84" rx="14" ry="13" fill="#ffd27a" />
        <path d="M48 76 L68 76 M47 84 L69 84 M49 92 L67 92" fill="none" stroke="#e0a64c" strokeWidth={2} />
        <ellipse cx="44" cy="100" rx="8" ry="5" fill="#b83420" />
        <ellipse cx="70" cy="100" rx="8" ry="5" fill="#b83420" />
        <path d="M42 34 L36 16 L52 28 Z M68 30 L76 14 L78 32 Z" fill="#ffd27a" />
        <path d="M30 44 C30 28 46 22 60 24 C80 26 92 36 96 48 C96 58 84 62 70 62 C52 64 32 60 30 44 Z" fill="#e5533a" />
        <circle cx="88" cy="50" r="2" fill={INK} />
      </g>
      <Eye x={58} y={42} r={7} look={1} />
      <Eye x={74} y={41} r={7} look={1} />
      <path d="M78 56 Q84 59 90 55" {...ink} fill="none" strokeWidth={2.5} />
    </CharacterSvg>
  );
}

function Pocket() {
  return (
    <CharacterSvg shadow={30}>
      <g {...ink}>
        <path d="M40 96 C16 100 6 82 10 66 C14 56 24 60 24 70 C24 80 32 86 44 86 Z" fill="#8d8a93" />
        <path d="M12 64 L22 68 M10 74 L24 78 M14 84 L28 86" fill="none" stroke="#3d3a42" strokeWidth={4} />
        <path d="M38 104 C34 82 42 66 60 66 C78 66 86 82 82 104 Z" fill="#9b98a3" />
        <ellipse cx="60" cy="90" rx="12" ry="12" fill="#e9e5ee" />
        <path d="M66 70 L82 96" fill="none" stroke="#7a4a24" strokeWidth={4} />
        <path d="M74 92 L90 92 L90 106 L74 106 Z" fill="#c07a3e" />
        <path d="M74 92 L90 92 L90 97 L74 97 Z" fill="#9a5f2c" />
        <ellipse cx="50" cy="108" rx="8" ry="5" fill="#3d3a42" />
        <ellipse cx="70" cy="108" rx="8" ry="5" fill="#3d3a42" />
        <circle cx="40" cy="30" r="9" fill="#9b98a3" />
        <circle cx="80" cy="30" r="9" fill="#9b98a3" />
        <path d="M34 50 C32 32 46 24 60 24 C74 24 88 32 86 50 C84 64 72 68 60 68 C48 68 36 64 34 50 Z" fill="#b2afba" />
        <path d="M36 46 C44 38 54 40 60 46 C66 40 76 38 84 46 C80 54 70 56 60 52 C50 56 40 54 36 46 Z" fill="#2f2c35" />
        <path d="M50 58 C54 64 66 64 70 58 C66 66 54 66 50 58 Z" fill="#e9e5ee" />
        <circle cx="60" cy="58" r="3" fill={INK} />
      </g>
      <Eye x={50} y={46} r={5.5} look={1} />
      <Eye x={70} y={46} r={5.5} look={1} />
    </CharacterSvg>
  );
}

function Bloom() {
  return (
    <CharacterSvg shadow={34}>
      <g {...ink}>
        <ellipse cx="36" cy="104" rx="9" ry="6" fill="#7cc576" />
        <ellipse cx="78" cy="104" rx="9" ry="6" fill="#7cc576" />
        <path d="M96 84 C110 82 112 64 102 62 C94 62 92 72 90 80 Z" fill="#8fd488" />
        <path d="M18 100 C14 72 32 52 58 52 C84 52 102 72 98 100 Z" fill="#4f9d5a" />
        <path d="M38 70 L58 62 L78 70 L76 90 L58 98 L40 90 Z" fill="#6cbf6f" strokeWidth={2.5} />
        <path d="M18 100 L98 100" fill="none" />
        <path d="M58 50 C52 40 58 32 64 38 C70 32 76 40 68 48 C76 50 74 60 66 56 C64 64 54 62 56 54 C48 56 48 46 58 50 Z" fill="#ff8fb8" strokeWidth={2.5} />
        <circle cx="62" cy="47" r="3.5" fill="#ffd84a" strokeWidth={2} />
        <path d="M80 62 C80 48 112 46 112 66 C112 80 96 84 88 82 C82 80 80 72 80 62 Z" fill="#8fd488" transform="translate(-6 0)" />
      </g>
      <Eye x={88} y={62} r={5.5} look={1} />
      <path d="M94 74 Q99 77 103 73" {...ink} fill="none" strokeWidth={2.5} />
      <circle cx="102" cy="68" r="3" fill="#ff9fb0" opacity={0.7} />
    </CharacterSvg>
  );
}

/** The 2D drawing of a pet. */
export function PetSvg({ id }: { id: PetId }) {
  if (id === "sparky") return <Sparky />;
  if (id === "pocket") return <Pocket />;
  return <Bloom />;
}

/** A pet: the picture rendered from its 3D model, or its 2D drawing. */
export function PetArt({ id }: { id: PetId }) {
  const art = renderedArt(`pet/${id}`);
  return art ? <Sprite {...art} /> : <PetSvg id={id} />;
}
