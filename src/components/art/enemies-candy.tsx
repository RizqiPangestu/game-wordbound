import { CharacterSvg, Eye, INK, ink } from "./parts";

/** A lollipop swirl centred on 0,0 that fits inside a disc of radius ~16. */
const SWIRL = "M0 0 a3.5 3.5 0 0 1 7 0 a7 7 0 0 1 -14 0 a10.5 10.5 0 0 1 21 0 a14 14 0 0 1 -28 0";

/** Frosting edge from x0 to x1 at height y, with `n` drips hanging below. */
function drips(x0: number, x1: number, y: number, n: number, depth = 7) {
  const w = (x1 - x0) / n;
  let d = `M${x0} ${y - 4} L${x1} ${y - 4} L${x1} ${y}`;
  for (let i = n - 1; i >= 0; i--) {
    const a = x0 + i * w;
    const deep = depth * (i % 2 ? 1 : 0.6);
    d += ` C${a + w * 0.8} ${y} ${a + w * 0.8} ${y + deep} ${a + w / 2} ${y + deep} C${a + w * 0.2} ${y + deep} ${a + w * 0.2} ${y} ${a} ${y}`;
  }
  return `${d} Z`;
}

export function GummyBear() {
  return (
    <CharacterSvg shadow={30}>
      <g {...ink}>
        <ellipse cx="47" cy="107" rx="11" ry="6.5" fill="#c4303a" />
        <ellipse cx="73" cy="107" rx="11" ry="6.5" fill="#c4303a" />
        <path d="M38 104 C30 84 40 64 60 64 C80 64 90 84 82 104 C74 111 46 111 38 104 Z" fill="#e5484d" />
        <ellipse cx="58" cy="88" rx="12" ry="13" fill="#f06a70" strokeWidth={2} />
        <ellipse cx="35" cy="82" rx="7" ry="11" fill="#e5484d" transform="rotate(25 35 82)" />
        <ellipse cx="85" cy="82" rx="7" ry="11" fill="#e5484d" transform="rotate(-25 85 82)" />
        <circle cx="42" cy="28" r="8.5" fill="#e5484d" />
        <circle cx="78" cy="28" r="8.5" fill="#e5484d" />
        <circle cx="42" cy="28" r="3.5" fill="#c4303a" strokeWidth={0} />
        <circle cx="60" cy="46" r="22" fill="#e5484d" />
        <ellipse cx="45" cy="55" rx="11" ry="8" fill="#f06a70" />
        <ellipse cx="38" cy="52" rx="4" ry="3" fill={INK} />
        <path d="M40 62 Q46 58 52 62" fill="none" strokeWidth={2.5} />
      </g>
      <ellipse cx="70" cy="34" rx="6" ry="3.5" fill="#fff" opacity={0.55} transform="rotate(-30 70 34)" />
      <ellipse cx="72" cy="78" rx="4" ry="7" fill="#fff" opacity={0.4} />
      <circle cx="78" cy="96" r="2.5" fill="#fff" opacity={0.4} />
      <Eye x={50} y={41} r={4.5} angry />
      <Eye x={65} y={41} r={4.5} angry />
    </CharacterSvg>
  );
}

export function LollyKnight() {
  const lance = "M8 74 L82 74 C96 74 98 56 86 56";
  return (
    <CharacterSvg shadow={34}>
      <g {...ink}>
        <path d="M48 98 L46 112 L58 112 L58 98 Z M64 98 L64 112 L76 112 L74 98 Z" fill="#9aa5b1" />
        <path d="M42 100 L42 70 C42 62 80 62 80 70 L80 100 Z" fill="#b8c2cc" />
        <path d="M50 66 L72 66 L72 100 L50 100 Z" fill="#ff7fb6" strokeWidth={2.5} />
        <path d="M61 72 L61 94 M54 82 L68 82" fill="none" stroke="#fff" strokeWidth={3} />
        <path d="M88 40 L100 14" fill="none" strokeWidth={6} />
        <path d="M88 40 L100 14" fill="none" stroke="#fff6e8" strokeWidth={2} />
      </g>
      <path d={lance} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d={lance} fill="none" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" />
      <path d={lance} fill="none" stroke="#e5484d" strokeWidth={4.5} strokeDasharray="5 5" />
      <g {...ink}>
        <circle cx="46" cy="74" r="6" fill="#b8c2cc" />
        <circle cx="62" cy="40" r="24" fill="#ff8fc8" />
      </g>
      <path d={SWIRL} transform="translate(64 38) scale(1.35)" fill="none" stroke="#fff" strokeWidth={2.6} />
      <g {...ink}>
        <circle cx="62" cy="40" r="24" fill="none" />
        <path d="M38 44 L60 44 C62 52 58 58 50 58 L40 58 C38 54 37 48 38 44 Z" fill="#1d1d26" strokeWidth={2.5} />
      </g>
      <circle cx="45" cy="50" r="2.8" fill="#7af0ff" />
      <circle cx="54" cy="50" r="2.8" fill="#7af0ff" />
    </CharacterSvg>
  );
}

export function Cupcake() {
  const sprinkles = [
    [36, 46, 30, "#7fd0ff"],
    [52, 40, -20, "#ffe14d"],
    [72, 42, 40, "#8ee08a"],
    [84, 54, -30, "#7fd0ff"],
    [30, 58, 10, "#ffe14d"],
    [66, 32, -50, "#fff"],
  ] as const;
  return (
    <CharacterSvg shadow={34}>
      <g {...ink}>
        <path d="M30 74 L90 74 L82 112 L38 112 Z" fill="#6fc1ec" />
        <path d="M44 76 L48 112 M58 76 L60 112 M72 76 L71 112" fill="none" stroke="#3f8fbf" strokeWidth={2.5} />
        <path d="M24 66 C34 94 86 94 96 66 Z" fill="#4a1424" />
        <path d="M30 67 L34 75 L38 67 Z M42 67 L46 77 L50 67 Z M56 67 L60 78 L64 67 Z M70 67 L74 77 L78 67 Z M82 67 L86 75 L90 67 Z" fill="#fff" strokeWidth={2} />
        <path d="M44 86 L48 79 L52 87 Z M58 88 L62 80 L66 88 Z M70 85 L74 79 L76 85 Z" fill="#fff" strokeWidth={2} />
        <path d="M22 68 C10 66 12 50 26 50 C22 36 38 28 48 36 C50 22 72 20 76 34 C88 28 102 40 94 52 C108 54 106 68 96 68 C80 72 40 72 22 68 Z" fill="#ff9ccc" />
        <path d="M28 52 C36 48 44 50 48 54 M54 38 C62 34 70 36 74 42" fill="none" stroke="#ffd0e6" strokeWidth={3} />
        <path d="M62 18 C62 10 68 6 74 6" fill="none" strokeWidth={2.5} />
        <circle cx="62" cy="24" r="7" fill="#e5484d" />
      </g>
      {sprinkles.map(([x, y, a, c]) => (
        <rect key={`${x}-${y}`} x={x - 3.5} y={y - 1.3} width={7} height={2.6} rx={1.3} fill={c} transform={`rotate(${a} ${x} ${y})`} />
      ))}
      <circle cx="59" cy="21" r="2" fill="#fff" opacity={0.7} />
      <Eye x={42} y={58} r={6} angry />
      <Eye x={62} y={56} r={6} angry />
    </CharacterSvg>
  );
}

export function Gingerbread() {
  const limbs = ["M52 90 L42 108", "M68 90 L80 108", "M70 64 L88 50", "M48 66 L26 64"];
  const body = "#c8793a";
  return (
    <CharacterSvg shadow={34}>
      {limbs.map((d) => (
        <path key={d} d={d} fill="none" stroke={INK} strokeWidth={19} strokeLinecap="round" />
      ))}
      {limbs.map((d) => (
        <path key={`${d}f`} d={d} fill="none" stroke={body} strokeWidth={13} strokeLinecap="round" />
      ))}
      <g {...ink}>
        <ellipse cx="60" cy="76" rx="19" ry="21" fill={body} />
        <circle cx="90" cy="48" r="9" fill="#b66a2e" />
        <circle cx="22" cy="64" r="10" fill="#b66a2e" />
        <circle cx="58" cy="38" r="20" fill={body} />
      </g>
      <g fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 58 L33 62 L30 66 L33 70" />
        <path d="M82 48 L85 52 L82 56" />
        <path d="M36 104 L40 107 L44 104 L48 107" />
        <path d="M76 106 L80 103 L84 106 L88 103" />
        <path d="M45 48 Q53 52 62 47" />
        <path d="M44 28 Q48 24 52 27" />
      </g>
      <g {...ink} strokeWidth={2}>
        <circle cx="58" cy="68" r="4" fill="#e5484d" />
        <circle cx="58" cy="80" r="4" fill="#4caf50" />
        <circle cx="58" cy="92" r="3.5" fill="#ffd84a" />
      </g>
      <circle cx="71" cy="40" r="3" fill="#ff9c8a" opacity={0.8} />
      <Eye x={48} y={37} r={4.2} angry />
      <Eye x={62} y={36} r={4.2} angry />
    </CharacterSvg>
  );
}

export function CottonCloud() {
  return (
    <CharacterSvg shadow={30} floating>
      <g {...ink}>
        <path d="M52 78 L60 98 L68 78 Z" fill="#f4e2b8" />
        <path d="M55 84 L65 84 M57 90 L63 90" fill="none" stroke="#d6b97a" strokeWidth={2} />
        <path d="M26 78 C12 78 12 60 26 58 C22 42 40 34 50 42 C54 28 76 28 80 42 C92 34 108 46 100 60 C112 64 108 82 94 78 C80 84 40 84 26 78 Z" fill="#ffaed6" />
      </g>
      <path d="M34 56 C34 48 44 44 50 50 M62 40 C68 36 76 38 78 44 M84 56 C90 54 96 58 96 62" fill="none" stroke="#ffd6ec" strokeWidth={4} strokeLinecap="round" />
      <path d="M40 70 Q50 64 60 70" fill="#4a1424" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M44 68 L46 72 L48 67 Z M53 67 L55 71 L57 68 Z" fill="#fff" />
      <circle cx="32" cy="68" r="4" fill="#ff7fb6" opacity={0.7} />
      <circle cx="70" cy="66" r="4" fill="#ff7fb6" opacity={0.7} />
      <circle cx="18" cy="92" r="1.6" fill="#ff8fc8" />
      <circle cx="96" cy="94" r="1.6" fill="#ff8fc8" />
      <circle cx="30" cy="102" r="1.2" fill="#ff8fc8" />
      <Eye x={42} y={58} r={5.5} angry />
      <Eye x={58} y={56} r={5.5} angry />
    </CharacterSvg>
  );
}

export function SugarQueen() {
  const scepter = "M16 112 L26 30";
  return (
    <CharacterSvg shadow={52}>
      <circle cx="60" cy="60" r="57" fill="#ff5fa2" opacity={0.12} />
      <path d={scepter} stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d={scepter} stroke="#fff" strokeWidth={4.5} strokeLinecap="round" />
      <path d={scepter} stroke="#e5484d" strokeWidth={4.5} strokeDasharray="5 5" />
      <g {...ink}>
        <circle cx="27" cy="20" r="13" fill="#9b5de5" />
      </g>
      <path d={SWIRL} transform="translate(28 19) scale(0.75)" fill="none" stroke="#e8d6ff" strokeWidth={3.2} />
      <g {...ink}>
        <path d="M8 113 L12 88 L108 88 L112 113 Z" fill="#7a3f24" />
        <path d={drips(10, 110, 90, 8, 8)} fill="#fff2f8" strokeWidth={2.5} />
        <path d="M22 66 L98 66 L100 88 L20 88 Z" fill="#ff7fb6" />
        <path d={drips(20, 100, 68, 6, 7)} fill="#ffd0e6" strokeWidth={2.5} />
        <path d="M38 48 L82 48 L84 66 L36 66 Z" fill="#ffe7f1" />
        <path d={drips(36, 84, 50, 4, 5)} fill="#ff7fb6" strokeWidth={2.5} />
        <path d="M42 56 Q30 62 26 54" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M42 56 Q30 62 26 54" fill="none" stroke="#ffd9c7" strokeWidth={5} />
        <circle cx="25" cy="52" r="6" fill="#ffd9c7" />
        <path d="M78 56 Q92 60 96 72" fill="none" stroke={INK} strokeWidth={10} />
        <path d="M78 56 Q92 60 96 72" fill="none" stroke="#ffd9c7" strokeWidth={5} />
        <circle cx="45" cy="30" r="9" fill="#fff6fb" />
        <circle cx="75" cy="30" r="9" fill="#fff6fb" />
        <circle cx="60" cy="33" r="14" fill="#ffd9c7" />
        <path d="M42 20 L40 3 L49 12 L55 0 L60 11 L65 0 L71 12 L80 3 L78 20 Z" fill="#ffd84a" />
        <circle cx="60" cy="14" r="3.2" fill="#e5484d" strokeWidth={1.5} />
        <circle cx="48" cy="15" r="2.4" fill="#4caf50" strokeWidth={1.5} />
        <circle cx="72" cy="15" r="2.4" fill="#7fd0ff" strokeWidth={1.5} />
        <path d="M51 43 Q57 39 64 43" fill="none" strokeWidth={2.5} />
      </g>
      {[24, 44, 64, 84, 100].map((x, i) => (
        <circle key={x} cx={x} cy={104} r={3.6} fill={i % 2 ? "#ffd84a" : "#e5484d"} stroke={INK} strokeWidth={2} />
      ))}
      {[34, 54, 74, 90].map((x) => (
        <circle key={x} cx={x} cy={80} r={2.2} fill="#fff" />
      ))}
      <Eye x={53} y={32} r={4} glow="#ff2f7d" angry />
      <Eye x={66} y={32} r={4} glow="#ff2f7d" angry />
    </CharacterSvg>
  );
}
