import type { StageId } from "../../lib/types";
import { renderedArt } from "./Sprite";
import { AbyssBackground } from "./bg-abyss";
import { CandyBackground } from "./bg-candy";
import { ClockworkBackground } from "./bg-clockwork";
import { FrostBackground } from "./bg-frost";
import { NeonBackground } from "./bg-neon";
import { SkyBackground } from "./bg-sky";
import { VolcanoBackground } from "./bg-volcano";

function Jungle() {
  return (
    <>
      <rect width="400" height="240" fill="#9fdc8f" />
      <rect width="400" height="120" fill="#c5edb0" />
      <circle cx="320" cy="50" r="26" fill="#fff6c2" opacity={0.8} />
      <path d="M0 150 C60 110 120 130 180 115 C240 100 300 125 400 105 L400 240 L0 240 Z" fill="#6fbf5e" />
      <path d="M0 175 C80 150 140 165 220 150 C290 138 340 160 400 145 L400 240 L0 240 Z" fill="#4f9e44" />
      {[30, 110, 260, 370].map((x, i) => (
        <g key={x} transform={`translate(${x} ${118 + (i % 2) * 14})`}>
          <path d="M0 80 C-2 50 2 30 0 0" stroke="#6b4a2a" strokeWidth={7} fill="none" />
          <path d="M0 0 C-22 -8 -34 4 -40 14 C-26 6 -12 6 0 0 Z M0 0 C22 -8 34 4 40 14 C26 6 12 6 0 0 Z M0 0 C-8 -20 -26 -22 -34 -16 C-20 -14 -8 -8 0 0 Z M0 0 C8 -20 26 -22 34 -16 C20 -14 8 -8 0 0 Z" fill="#2f7d32" />
        </g>
      ))}
      {[60, 150, 230, 330].map((x, i) => (
        <path key={x} d={`M${x} 0 C${x + 6} 30 ${x - 6} 50 ${x + 2} ${70 + i * 8}`} stroke="#3d8a37" strokeWidth={4} fill="none" />
      ))}
      <rect y="200" width="400" height="40" fill="#3b7d34" />
      <path d="M0 200 C40 194 80 204 120 198 C170 192 220 206 270 198 C320 192 360 204 400 198 L400 206 L0 206 Z" fill="#4f9e44" />
    </>
  );
}

function Graveyard() {
  return (
    <>
      <rect width="400" height="240" fill="#2a2140" />
      <rect y="110" width="400" height="130" fill="#3b2f5a" />
      <circle cx="310" cy="56" r="30" fill="#f3efd2" />
      <circle cx="298" cy="50" r="6" fill="#ddd7b4" />
      <circle cx="320" cy="66" r="4" fill="#ddd7b4" />
      {[[40, 30], [120, 60], [200, 20], [360, 110], [250, 90]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r={1.6} fill="#fff" opacity={0.8} />
      ))}
      <path d="M0 170 C80 145 160 160 240 148 C300 140 350 152 400 146 L400 240 L0 240 Z" fill="#2f2648" />
      <path d="M70 175 L70 110 M70 130 L50 110 M70 122 L92 98 M92 98 L104 100 M50 110 L40 98" stroke="#1b1530" strokeWidth={6} strokeLinecap="round" fill="none" />
      {[[150, 168], [210, 172], [300, 166], [350, 176], [20, 180]].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x - 12} ${y + 10} L${x - 12} ${y - 10} C${x - 12} ${y - 24} ${x + 12} ${y - 24} ${x + 12} ${y - 10} L${x + 12} ${y + 10} Z`} fill="#6b6582" stroke="#1b1530" strokeWidth={2.5} />
          <path d={`M${x - 5} ${y - 8} L${x + 5} ${y - 8} M${x} ${y - 13} L${x} ${y}`} stroke="#4a4560" strokeWidth={2} />
        </g>
      ))}
      <rect y="200" width="400" height="40" fill="#241c38" />
      <path d="M0 196 C60 190 120 204 200 196 C280 188 340 202 400 194 L400 210 L0 210 Z" fill="#c9c2e8" opacity={0.15} />
    </>
  );
}

function Pirates() {
  return (
    <>
      <rect width="400" height="240" fill="#ffb978" />
      <rect y="60" width="400" height="80" fill="#ffd08a" />
      <circle cx="200" cy="128" r="34" fill="#ffe27a" />
      <rect y="128" width="400" height="80" fill="#3a8fc4" />
      <path d="M0 140 Q20 134 40 140 T80 140 T120 140 T160 140 T200 140 T240 140 T280 140 T320 140 T360 140 T400 140" stroke="#7cc6ec" strokeWidth={3} fill="none" />
      <path d="M0 160 Q25 154 50 160 T100 160 T150 160 T200 160 T250 160 T300 160 T350 160 T400 160" stroke="#62b2de" strokeWidth={3} fill="none" />
      <path d="M330 128 L370 128 L364 138 L336 138 Z M350 128 L350 100 M350 102 L366 118 L350 118" stroke="#5a3a2a" strokeWidth={2} fill="#5a3a2a" />
      <path d="M30 0 L30 200" stroke="#6b4423" strokeWidth={10} />
      <path d="M30 20 C70 30 74 80 30 96 Z" fill="#f4ecd4" stroke="#6b4423" strokeWidth={3} />
      <rect y="176" width="400" height="64" fill="#a0693a" />
      {[0, 60, 120, 180, 240, 300, 360].map((x) => (
        <path key={x} d={`M${x} 176 L${x} 240`} stroke="#7d4f2a" strokeWidth={2} />
      ))}
      <path d="M0 176 L400 176" stroke="#5a3a20" strokeWidth={5} />
      <path d="M0 196 L400 196 M0 218 L400 218" stroke="#8f5c30" strokeWidth={2} />
    </>
  );
}

function Desert() {
  return (
    <>
      <rect width="400" height="240" fill="#ffcf7a" />
      <rect width="400" height="90" fill="#ffe2a3" />
      <circle cx="80" cy="56" r="28" fill="#fff3c4" />
      <path d="M210 150 L270 70 L330 150 Z" fill="#e0a050" stroke="#b5762f" strokeWidth={2} />
      <path d="M270 70 L330 150 L290 150 Z" fill="#c98a3e" />
      <path d="M310 150 L345 105 L380 150 Z" fill="#e0a050" stroke="#b5762f" strokeWidth={2} />
      <path d="M0 160 C60 130 130 150 200 140 C270 130 330 150 400 136 L400 240 L0 240 Z" fill="#f0b968" />
      <path d="M0 190 C80 170 160 186 240 176 C310 168 360 182 400 176 L400 240 L0 240 Z" fill="#e5a656" />
      <g transform="translate(150 152)" stroke="#2f6b2f" strokeWidth={2}>
        <path d="M0 30 L0 0 C0 -8 10 -8 10 0 L10 30 Z" fill="#4c9a4c" />
        <path d="M0 14 L-6 14 C-10 14 -10 10 -10 6 L-10 2 C-10 -1 -5 -1 -5 2 L-5 9 L0 9 Z" fill="#4c9a4c" />
      </g>
      <rect y="205" width="400" height="35" fill="#d8954a" />
    </>
  );
}

function Castle() {
  return (
    <>
      <rect width="400" height="240" fill="#6b6478" />
      {Array.from({ length: 8 }).map((_, row) => (
        <g key={row}>
          {Array.from({ length: 9 }).map((__, col) => (
            <rect
              key={col}
              x={col * 50 - (row % 2) * 25}
              y={row * 26}
              width={48}
              height={24}
              fill={(row + col) % 3 === 0 ? "#766f84" : "#716a7f"}
              stroke="#5a5466"
              strokeWidth={2}
            />
          ))}
        </g>
      ))}
      {[90, 310].map((x) => (
        <g key={x}>
          <path d={`M${x - 22} 120 L${x - 22} 50 C${x - 22} 20 ${x + 22} 20 ${x + 22} 50 L${x + 22} 120 Z`} fill="#2a3560" stroke="#3d3548" strokeWidth={5} />
          <path d={`M${x} 24 L${x} 120 M${x - 22} 72 L${x + 22} 72`} stroke="#3d3548" strokeWidth={3} />
          <circle cx={x + 10} cy={46} r={2} fill="#fff" opacity={0.8} />
        </g>
      ))}
      {[200].map((x) => (
        <g key={x}>
          <path d={`M${x - 24} 0 L${x + 24} 0 L${x + 24} 120 L${x} 104 L${x - 24} 120 Z`} fill="#a3283b" stroke="#5e1420" strokeWidth={3} />
          <path d={`M${x} 30 L${x + 10} 48 L${x} 66 L${x - 10} 48 Z`} fill="#e6b33a" />
        </g>
      ))}
      <rect y="186" width="400" height="54" fill="#4e4759" />
      <path d="M110 240 L150 186 L250 186 L290 240 Z" fill="#a3283b" />
      <path d="M118 240 L154 190 L246 190 L282 240" stroke="#e6b33a" strokeWidth={3} fill="none" />
      <path d="M0 186 L400 186" stroke="#3d3548" strokeWidth={4} />
    </>
  );
}

function Greek() {
  return (
    <>
      <rect width="400" height="240" fill="#8fd0f2" />
      <rect y="70" width="400" height="80" fill="#b6e2f7" />
      <circle cx="330" cy="48" r="24" fill="#fff6c2" />
      {[[60, 40], [150, 26], [250, 52]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y} c8 -10 22 -10 28 0 c10 -4 18 4 14 10 l-50 0 c-6 -4 0 -12 8 -10 z`} fill="#fff" opacity={0.85} />
      ))}
      <path d="M0 150 C70 120 140 135 210 122 C280 110 340 130 400 118 L400 240 L0 240 Z" fill="#9cbf6a" />
      <path d="M0 178 C80 160 160 172 240 162 C310 154 360 168 400 160 L400 240 L0 240 Z" fill="#7fa653" />
      {/* temple */}
      <g transform="translate(250 92)" stroke="#8a8270" strokeWidth={2}>
        <path d="M-8 22 L58 0 L124 22 Z" fill="#f3efe2" />
        <rect x="-4" y="22" width="124" height="8" fill="#e8e2cf" />
        {[0, 22, 44, 66, 88, 110].map((x) => (
          <rect key={x} x={x} y={30} width={9} height={44} fill="#f3efe2" />
        ))}
        <rect x="-8" y="74" width="132" height="8" fill="#e8e2cf" />
      </g>
      {/* broken columns */}
      {[[40, 160, 36], [96, 170, 22]].map(([x, y, h]) => (
        <g key={x} stroke="#8a8270" strokeWidth={2}>
          <rect x={x} y={y - h} width={14} height={h} fill="#f3efe2" />
          <path d={`M${x} ${y - h} L${x + 5} ${y - h - 6} L${x + 9} ${y - h - 2} L${x + 14} ${y - h - 7} L${x + 14} ${y - h}`} fill="#f3efe2" />
          <rect x={x - 3} y={y} width={20} height={6} fill="#e8e2cf" />
        </g>
      ))}
      {/* olive tree */}
      <g transform="translate(190 150)">
        <path d="M0 44 C2 26 -6 16 2 0" stroke="#6b4a2a" strokeWidth={6} fill="none" />
        <ellipse cx="-6" cy="-2" rx="22" ry="12" fill="#6f8f4a" />
        <ellipse cx="12" cy="-8" rx="18" ry="10" fill="#7fa653" />
      </g>
      <rect y="204" width="400" height="36" fill="#d9cfb2" />
      {[0, 50, 100, 150, 200, 250, 300, 350].map((x) => (
        <path key={x} d={`M${x} 204 L${x} 240`} stroke="#bfb393" strokeWidth={2} />
      ))}
      <path d="M0 204 L400 204" stroke="#a89c7c" strokeWidth={4} />
    </>
  );
}

function Bacteria() {
  return (
    <>
      <rect width="400" height="240" fill="#f3c7dd" />
      <circle cx="200" cy="120" r="230" fill="#ecb1d0" />
      <circle cx="200" cy="120" r="160" fill="#e7a2c8" />
      {[[50, 50, 22, "#c9f0a8"], [330, 70, 30, "#bde8f2"], [120, 110, 14, "#f8e19a"], [280, 150, 18, "#c9f0a8"], [30, 160, 16, "#d9c2f5"], [370, 180, 20, "#f8e19a"]].map(([x, y, r, c]) => (
        <g key={`${x}`} opacity={0.75}>
          <circle cx={x} cy={y} r={r} fill={c as string} stroke="#b0608c" strokeWidth={2} />
          <circle cx={(x as number) + (r as number) * 0.3} cy={(y as number) - (r as number) * 0.2} r={(r as number) * 0.35} fill="#b0608c" opacity={0.4} />
        </g>
      ))}
      {[[90, 30], [160, 70], [240, 40], [300, 110], [210, 150], [60, 120], [350, 30]].map(([x, y]) => (
        <circle key={`b${x}`} cx={x} cy={y} r={4} fill="none" stroke="#fff" strokeWidth={2} opacity={0.7} />
      ))}
      <path d="M0 190 C70 176 130 196 200 186 C270 176 330 194 400 184 L400 240 L0 240 Z" fill="#c97ba6" />
      <path d="M0 206 C80 198 160 212 240 204 C310 198 360 210 400 204 L400 240 L0 240 Z" fill="#b0608c" />
      <path d="M0 0 L0 240 M400 0 L400 240" stroke="#fff" strokeWidth={14} opacity={0.25} />
    </>
  );
}

/** Tower: [x, width, roof y]. */
const FAR_TOWERS = [[0, 34, 104], [36, 26, 84], [66, 34, 112], [104, 24, 92], [132, 34, 118], [222, 28, 108], [254, 34, 88], [292, 26, 114], [322, 32, 96], [358, 42, 106]];
const NEAR_TOWERS = [[0, 48, 136], [52, 40, 118], [98, 46, 146], [246, 44, 140], [296, 42, 120], [344, 56, 138]];

/** Night city: gothic towers, a searchlight with a "W" (the same when mirrored, see `Panes` in BattleScreen), wet street. */
function Gotham() {
  return (
    <>
      <rect width="400" height="240" fill="#11162b" />
      <rect y="70" width="400" height="80" fill="#1b2342" />
      <rect y="120" width="400" height="80" fill="#2a3158" />
      {[[24, 40], [90, 26], [140, 58], [250, 30], [330, 62], [380, 34]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={1.4} fill="#fff" opacity={0.7} />
      ))}
      {/* searchlight on the clouds */}
      <path d="M186 200 L158 78 L242 78 L206 200 Z" fill="#ffe99a" opacity={0.16} />
      <path d="M96 84 c10 -16 34 -18 44 -6 c14 -16 44 -16 58 -2 c14 -14 44 -12 54 4 c18 -6 36 2 38 14 l-200 2 c-8 -2 -6 -12 6 -12 z" fill="#39426e" opacity={0.75} />
      <ellipse cx="200" cy="80" rx="42" ry="24" fill="#ffe99a" opacity={0.85} />
      <path d="M176 68 L188 94 L200 74 L212 94 L224 68" fill="none" stroke="#1b2342" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      {FAR_TOWERS.map(([x, w, y], i) => (
        <g key={x} fill="#1a2040">
          <rect x={x} y={y} width={w} height={200 - y} />
          {i % 2 === 1 && <path d={`M${x} ${y} L${x + w / 2} ${y - 24} L${x + w} ${y} Z`} />}
        </g>
      ))}
      {NEAR_TOWERS.map(([x, w, y], i) => (
        <g key={x}>
          <rect x={x} y={y} width={w} height={204 - y} fill="#0d1124" />
          <path
            d={
              i % 2 === 1
                ? `M${x - 2} ${y} L${x + w / 2} ${y - 30} L${x + w + 2} ${y} Z M${x + w / 2} ${y - 46} L${x + w / 2} ${y - 26}`
                : `M${x} ${y} l0 -7 l7 0 l0 7 M${x + w - 7} ${y} l0 -7 l7 0 l0 7`
            }
            fill="#0d1124"
            stroke="#0d1124"
            strokeWidth={2.5}
          />
          {[0, 1, 2, 3].flatMap((row) =>
            [0, 1, 2].map((col) => {
              const lit = (i * 5 + row * 3 + col * 7) % 4;
              const wy = y + 10 + row * 14;
              return lit < 2 && wy < 190 ? (
                <rect key={`${row}${col}`} x={x + 7 + col * ((w - 14) / 2.6)} y={wy} width={5} height={8} fill={lit ? "#ffd76a" : "#8a7a4a"} />
              ) : null;
            }),
          )}
        </g>
      ))}
      {/* street lamp */}
      <circle cx="170" cy="142" r="20" fill="#ffd76a" opacity={0.18} />
      <path d="M170 204 L170 146 M164 204 L176 204" stroke="#05070f" strokeWidth={4} strokeLinecap="round" />
      <path d="M163 146 L166 134 L174 134 L177 146 Z" fill="#ffe99a" stroke="#05070f" strokeWidth={2.5} />
      {/* kerb and wet street */}
      <rect y="200" width="400" height="40" fill="#252b45" />
      <rect y="200" width="400" height="6" fill="#4a5378" />
      {[[20, 216, 70], [140, 212, 60], [250, 222, 80], [350, 214, 50]].map(([x, y, w]) => (
        <path key={x} d={`M${x} ${y} l${w} 0`} stroke="#ffd76a" strokeWidth={3} strokeLinecap="round" opacity={0.25} />
      ))}
      {/* rain */}
      <path
        d={Array.from({ length: 34 }, (_, i) => `M${(i * 71) % 400} ${(i * 47) % 190} l0 11`).join(" ")}
        stroke="#b9c6f2"
        strokeWidth={1.2}
        opacity={0.28}
      />
    </>
  );
}

/**
 * The land behind a fight: the picture rendered from its 3D scene, or the 2D drawing. Either way an SVG that
 * covers the box from the bottom, like the drawings always did.
 */
export function StageBackground({ stage }: { stage: StageId }) {
  const art = renderedArt(`land/${stage}`);
  if (art) {
    return (
      <svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <image href={art.src} x={0} y={0} width={400} height={240} preserveAspectRatio="xMidYMax slice" />
      </svg>
    );
  }
  return <StageBackgroundSvg stage={stage} />;
}

/** The 2D drawing of a land. */
export function StageBackgroundSvg({ stage }: { stage: StageId }) {
  return (
    <svg
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      {stage === "jungle" && <Jungle />}
      {stage === "graveyard" && <Graveyard />}
      {stage === "pirates" && <Pirates />}
      {stage === "desert" && <Desert />}
      {stage === "greek" && <Greek />}
      {stage === "bacteria" && <Bacteria />}
      {stage === "castle" && <Castle />}
      {stage === "frost" && <FrostBackground />}
      {stage === "candy" && <CandyBackground />}
      {stage === "volcano" && <VolcanoBackground />}
      {stage === "abyss" && <AbyssBackground />}
      {stage === "clockwork" && <ClockworkBackground />}
      {stage === "neon" && <NeonBackground />}
      {stage === "sky" && <SkyBackground />}
      {stage === "gotham" && <Gotham />}
    </svg>
  );
}

/** Per-land colors: page background, highlight, text, and the land's color on the world map. */
export const STAGE_ACCENT: Record<StageId, { bg: string; accent: string; text: string; land: string }> = {
  jungle: { bg: "#1f3d24", accent: "#6fbf5e", text: "#e6f7df", land: "#4f9e44" },
  graveyard: { bg: "#1c1530", accent: "#a58ad8", text: "#ece6ff", land: "#6b5a8e" },
  pirates: { bg: "#13314a", accent: "#ffb978", text: "#fff1e0", land: "#e8b96a" },
  desert: { bg: "#4a2e12", accent: "#ffcf7a", text: "#fff4dc", land: "#e0a050" },
  greek: { bg: "#1d3b52", accent: "#8fd0f2", text: "#eef8ff", land: "#e8e2cf" },
  bacteria: { bg: "#4a1e3a", accent: "#f39ac6", text: "#ffeef7", land: "#e77fb4" },
  castle: { bg: "#2a2232", accent: "#e6b33a", text: "#f6ecff", land: "#8a8496" },
  frost: { bg: "#142a4a", accent: "#7fd3ff", text: "#e8f6ff", land: "#cfe6f7" },
  candy: { bg: "#3d1630", accent: "#ff8fc8", text: "#ffeef7", land: "#f7a3c8" },
  volcano: { bg: "#3a1410", accent: "#ff7a2e", text: "#fff0e4", land: "#c2452a" },
  abyss: { bg: "#0a1c33", accent: "#5ee6d8", text: "#e2f7ff", land: "#2a9d8f" },
  clockwork: { bg: "#2e1c10", accent: "#f0b443", text: "#fff2dc", land: "#c98a3e" },
  neon: { bg: "#1a0b33", accent: "#3df5ff", text: "#f0e6ff", land: "#7a5cff" },
  sky: { bg: "#1e2440", accent: "#ffe14d", text: "#eef2ff", land: "#b9c3e6" },
  gotham: { bg: "#151b36", accent: "#ffd76a", text: "#eef1ff", land: "#3d4a80" },
};
