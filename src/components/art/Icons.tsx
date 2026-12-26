import type { ReactNode } from "react";
import type { Attribute } from "../../lib/types";

export type IconName =
  | Attribute
  | "potion"
  | "crystal"
  | "heart"
  | "shield"
  | "music"
  | "sound"
  | "map"
  | "skull"
  | "crown"
  | "lock"
  | "check"
  | "paw"
  | "swap"
  | "stone"
  | "timer"
  | "quill"
  | "thorn"
  | "sun"
  | "bell"
  | "bag"
  | "pause"
  | "play"
  | "close"
  | "star"
  | "globe"
  | "hammer"
  | "point";

const PATHS: Record<IconName, ReactNode> = {
  crit: <path d="M12 2 L14.6 8.6 L21.5 9 L16.2 13.4 L18 20.2 L12 16.4 L6 20.2 L7.8 13.4 L2.5 9 L9.4 8.6 Z" fill="currentColor" />,
  double: (
    <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="900" fill="currentColor" fontFamily="Arial, sans-serif">
      ×2
    </text>
  ),
  freeze: (
    <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none">
      <path d="M12 2 V22 M3.3 7 L20.7 17 M3.3 17 L20.7 7" />
      <path d="M9 4 L12 6.5 L15 4 M9 20 L12 17.5 L15 20" />
    </g>
  ),
  poison: <path d="M12 2.5 C12 2.5 5 10.5 5 15 A7 7 0 0 0 19 15 C19 10.5 12 2.5 12 2.5 Z M9 15 a1.6 1.6 0 1 0 0.01 0 Z" fill="currentColor" fillRule="evenodd" />,
  lifesteal: <path d="M12 21 C5 15.5 2 12.5 2 8.5 A4.8 4.8 0 0 1 12 6 A4.8 4.8 0 0 1 22 8.5 C22 12.5 19 15.5 12 21 Z M10 9 L11 13 L12 10 L13 13 L14 9" fill="currentColor" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />,
  dodge: (
    <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none">
      <path d="M3 8 H14 A3 3 0 1 0 11 5" />
      <path d="M3 13 H18 A3 3 0 1 1 15 16" />
      <path d="M5 18 H10" />
    </g>
  ),
  shatter: (
    <g fill="currentColor">
      <path d="M12 2 L20 5 V11 C20 16 16.5 20 12 22 C7.5 20 4 16 4 11 V5 Z" opacity="0.35" />
      <path d="M12 2 L20 5 V11 C20 16 16.5 20 12 22 C7.5 20 4 16 4 11 V5 Z M12 4.2 L6 6.4 V11 C6 14.8 8.5 18 12 19.8 C15.5 18 18 14.8 18 11 V6.4 Z" fillRule="evenodd" />
      <path d="M13 3 L10 10 L14 12 L11 21" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
    </g>
  ),
  potion: (
    <g>
      <path d="M9 2 H15 V7 L19.5 15 A5 5 0 0 1 15 22 H9 A5 5 0 0 1 4.5 15 L9 7 Z" fill="#fff" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6.6 13 H17.4 L19.2 16.2 A4 4 0 0 1 15 20.4 H9 A4 4 0 0 1 4.8 16.2 Z" fill="#ef4444" />
      <path d="M8 2 H16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  ),
  crystal: (
    <g strokeLinejoin="round">
      <path d="M12 2 L19 9 L12 22 L5 9 Z" fill="#a5f3fc" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 9 H19 M12 2 L9.5 9 L12 22 L14.5 9 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </g>
  ),
  heart: <path d="M12 21 C5 15.5 2 12.5 2 8.5 A4.8 4.8 0 0 1 12 6 A4.8 4.8 0 0 1 22 8.5 C22 12.5 19 15.5 12 21 Z" fill="currentColor" />,
  shield: <path d="M12 2 L20 5 V11 C20 16 16.5 20 12 22 C7.5 20 4 16 4 11 V5 Z" fill="currentColor" />,
  music: <path d="M9 18 V5 L20 3 V16 M9 18 A3 3 0 1 1 6 15 A3 3 0 0 1 9 18 Z M20 16 A3 3 0 1 1 17 13 A3 3 0 0 1 20 16 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  sound: <path d="M4 9 H8 L13 5 V19 L8 15 H4 Z M16 9 C17.5 10.5 17.5 13.5 16 15 M18.5 6.5 C21.5 9.5 21.5 14.5 18.5 17.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />,
  map: <path d="M3 6 L9 3 L15 6 L21 3 V18 L15 21 L9 18 L3 21 Z M9 3 V18 M15 6 V21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  skull: <path d="M12 2 C6.5 2 3 6 3 10.5 C3 13.5 4.6 15.6 7 16.6 V20 H17 V16.6 C19.4 15.6 21 13.5 21 10.5 C21 6 17.5 2 12 2 Z M8.5 9 A2 2 0 1 0 8.51 9 Z M15.5 9 A2 2 0 1 0 15.51 9 Z" fill="currentColor" fillRule="evenodd" />,
  crown: <path d="M3 18 L2 7 L7.5 11 L12 4 L16.5 11 L22 7 L21 18 Z M3 20 H21" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />,
  lock: <path d="M6 10 V7 A6 6 0 0 1 18 7 V10 M4 10 H20 V21 H4 Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />,
  check: <path d="M4 12.5 L9.5 18 L20 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />,
  swap: (
    <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 8 H18 L14.5 4.5 M20 16 H6 L9.5 19.5" />
      <rect x="2.5" y="10.5" width="5" height="3" rx="0.8" fill="currentColor" stroke="none" opacity="0.5" />
    </g>
  ),
  stone: (
    <g>
      <path d="M5 9 L9 4 H16 L20 9 L19 17 L13 21 H8 L4 16 Z" fill="currentColor" />
      <path d="M9 4 L11 10 L8 14 M11 10 L16 12 L19 17" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.4" strokeLinejoin="round" />
    </g>
  ),
  timer: (
    <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="12" cy="13.5" r="7.5" />
      <path d="M12 13.5 V9 M9.5 2.5 H14.5 M18.5 6.5 L20 5" />
    </g>
  ),
  quill: (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M20 3 C11 4 6 10 5 19 L7 17 C9 15 13 14 15 11 L12 11 L16 9 C18 7 19.5 5 20 3 Z" fill="currentColor" />
      <path d="M4 21 L10 13" fill="none" stroke="currentColor" strokeWidth="2" />
    </g>
  ),
  thorn: (
    <g fill="currentColor">
      <path d="M12 5 A7 7 0 1 1 11.99 5 Z M12 8 A4 4 0 1 0 12.01 8 Z" fillRule="evenodd" />
      <path d="M12 1 L13.5 5.5 L10.5 5.5 Z M23 12 L18.5 13.5 L18.5 10.5 Z M12 23 L10.5 18.5 L13.5 18.5 Z M1 12 L5.5 10.5 L5.5 13.5 Z M19.8 4.2 L17.3 8.3 L15.7 6.7 Z M4.2 19.8 L6.7 15.7 L8.3 17.3 Z" />
    </g>
  ),
  sun: (
    <g fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="4.5" stroke="none" />
      <path d="M12 2 V4.5 M12 19.5 V22 M2 12 H4.5 M19.5 12 H22 M4.9 4.9 L6.7 6.7 M17.3 17.3 L19.1 19.1 M4.9 19.1 L6.7 17.3 M17.3 6.7 L19.1 4.9" fill="none" />
    </g>
  ),
  bell: (
    <g fill="currentColor">
      <path d="M12 3 C8 3 6 6 6 10 V14 L4 17 H20 L18 14 V10 C18 6 16 3 12 3 Z" />
      <path d="M9.5 19 A2.5 2.5 0 0 0 14.5 19 Z" />
    </g>
  ),
  bag: (
    <g strokeLinejoin="round">
      <path d="M8 7 C8 3 16 3 16 7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M5 8 C5 7 6 6.5 7 6.5 H17 C18 6.5 19 7 19 8 L20.5 19 C20.6 20.5 19.6 21.5 18 21.5 H6 C4.4 21.5 3.4 20.5 3.5 19 Z" fill="currentColor" />
      <path d="M9 11 H15" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  pause: <path d="M6 4 H10 V20 H6 Z M14 4 H18 V20 H14 Z" fill="currentColor" />,
  play: <path d="M7 4 L20 12 L7 20 Z" fill="currentColor" />,
  close: <path d="M5 5 L19 19 M19 5 L5 19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />,
  star: <path d="M12 2 L14.6 8.6 L21.5 9 L16.2 13.4 L18 20.2 L12 16.4 L6 20.2 L7.8 13.4 L2.5 9 L9.4 8.6 Z" fill="currentColor" />,
  globe: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12 H21.5 M12 2.5 C8 7 8 17 12 21.5 C16 17 16 7 12 2.5" />
    </g>
  ),
  hammer: (
    // A claw hammer tilted 45°: flat striking face on one side of the head, curved claw on the other, long handle.
    <g transform="rotate(45 12 12)">
      <rect x="10" y="7.5" width="3.4" height="15.5" rx="1.7" fill="currentColor" />
      <rect x="9.6" y="16" width="4.2" height="7" rx="1.6" fill="currentColor" opacity="0.65" />
      <path d="M3.5 3 H8.5 V4.6 H14 C17.2 4.6 19.8 6 21.3 9.4 C19 8.3 16.6 8.4 14 8.8 H8.5 V10.4 H3.5 Z" fill="currentColor" strokeLinejoin="round" />
      <path d="M5 4.8 V8.6" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </g>
  ),
  point: (
    <g>
      <path d="M12 3 L20 12 H15.5 V20 H8.5 V12 H4 Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  ),
  paw: <path d="M12 12 C15.5 12 18 15.5 18 18 C18 20 16.5 21 15 21 C13.5 21 13 20 12 20 C11 20 10.5 21 9 21 C7.5 21 6 20 6 18 C6 15.5 8.5 12 12 12 Z M5 8.5 A2 2.5 0 1 0 5.01 8.5 Z M9.5 5 A2 2.5 0 1 0 9.51 5 Z M14.5 5 A2 2.5 0 1 0 14.51 5 Z M19 8.5 A2 2.5 0 1 0 19.01 8.5 Z" fill="currentColor" />,
};

export function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {PATHS[name]}
    </svg>
  );
}
