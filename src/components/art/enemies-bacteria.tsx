import { CharacterSvg, Eye, INK, ink } from "./parts";

/** Little hair-like legs around a round body. */
function Cilia({ cx, cy, r, n, color }: { cx: number; cy: number; r: number; n: number; color: string }) {
  return (
    <g stroke={color} strokeWidth={3} strokeLinecap="round" fill="none">
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        const x1 = cx + Math.cos(a) * r;
        const y1 = cy + Math.sin(a) * r;
        const x2 = cx + Math.cos(a + 0.15) * (r + 9);
        const y2 = cy + Math.sin(a + 0.15) * (r + 9);
        return <path key={i} d={`M${x1.toFixed(1)} ${y1.toFixed(1)} Q${(x1 + x2) / 2 + 3} ${(y1 + y2) / 2 - 3} ${x2.toFixed(1)} ${y2.toFixed(1)}`} />;
      })}
    </g>
  );
}

export function Germ() {
  return (
    <CharacterSvg shadow={28}>
      <Cilia cx={60} cy={78} r={28} n={16} color="#3f8a2f" />
      <g {...ink}>
        <path d="M32 80 C30 58 46 48 60 48 C78 48 90 60 88 80 C88 98 76 106 60 106 C42 106 32 96 32 80 Z" fill="#8bd45a" />
        <circle cx="46" cy="92" r="4" fill="#b5e88d" strokeWidth={2} />
        <circle cx="78" cy="70" r="3" fill="#b5e88d" strokeWidth={2} />
        <path d="M50 90 Q60 96 70 90" fill="none" strokeWidth={2.5} />
        <path d="M58 82 C56 86 56 90 58 92 C60 90 60 86 58 82 Z" fill="#c4f0ff" strokeWidth={1.5} />
      </g>
      <Eye x={51} y={74} r={6} />
      <Eye x={69} y={74} r={6} />
    </CharacterSvg>
  );
}

export function Spore() {
  return (
    <CharacterSvg shadow={30}>
      <g {...ink}>
        <path d="M50 112 C50 96 52 88 54 84 L66 84 C68 88 70 96 70 112 Z" fill="#efe2c4" />
        <path d="M24 78 C18 44 44 28 60 28 C78 28 104 44 96 78 C80 88 40 88 24 78 Z" fill="#c26fd1" />
        <circle cx="42" cy="50" r="6" fill="#f0c4f5" strokeWidth={2} />
        <circle cx="74" cy="44" r="4" fill="#f0c4f5" strokeWidth={2} />
        <circle cx="84" cy="64" r="5" fill="#f0c4f5" strokeWidth={2} />
        <path d="M50 74 Q60 80 70 74" fill="none" strokeWidth={2.5} />
      </g>
      {[[18, 30], [30, 16], [96, 22], [106, 40], [12, 54], [62, 12]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2.5 + (i % 2)} fill="#e7b6ef" stroke={INK} strokeWidth={1.2} opacity={0.85} />
      ))}
      <Eye x={51} y={64} r={5} />
      <Eye x={69} y={64} r={5} />
    </CharacterSvg>
  );
}

export function Amoeba() {
  return (
    <CharacterSvg shadow={38}>
      <g {...ink}>
        <path
          d="M20 96 C8 90 12 74 24 74 C22 60 36 52 46 58 C50 44 70 42 76 56 C88 50 104 60 98 74 C112 78 110 96 98 98 C96 110 80 112 72 106 C64 114 44 114 38 106 C28 110 18 106 20 96 Z"
          fill="#7fd6cf"
          fillOpacity={0.85}
        />
        <circle cx="72" cy="88" r="11" fill="#3fa79c" />
        <circle cx="69" cy="85" r="4" fill="#2b7d75" strokeWidth={1.5} />
        <circle cx="36" cy="92" r="4" fill="#bdf2ec" strokeWidth={1.5} />
        <circle cx="88" cy="70" r="3" fill="#bdf2ec" strokeWidth={1.5} />
        <path d="M40 80 Q50 86 60 80" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={44} y={70} r={5} />
      <Eye x={58} y={68} r={5} />
    </CharacterSvg>
  );
}

export function Bacillus() {
  return (
    <CharacterSvg shadow={30} floating>
      <g fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round">
        <path d="M92 66 C100 56 104 76 112 64 C116 58 118 64 118 60" />
        <path d="M90 76 C100 76 102 90 112 84" />
      </g>
      <g fill="none" stroke="#e48a3a" strokeWidth={1.4} strokeLinecap="round">
        <path d="M92 66 C100 56 104 76 112 64 C116 58 118 64 118 60" />
        <path d="M90 76 C100 76 102 90 112 84" />
      </g>
      <g {...ink}>
        <path d="M22 70 C22 56 34 52 46 52 L76 52 C90 52 96 60 96 70 C96 82 88 88 76 88 L46 88 C32 88 22 84 22 70 Z" fill="#f2a65a" />
        <path d="M34 60 L80 60" fill="none" stroke="#ffd09b" strokeWidth={4} />
        <path d="M36 80 Q44 84 52 80" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={36} y={68} r={5} angry />
      <Eye x={50} y={68} r={5} angry />
      <path d="M2 64 L14 64 M4 74 L16 74 M8 84 L16 82" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.7} />
    </CharacterSvg>
  );
}

export function Virus() {
  const spikes = Array.from({ length: 10 }).map((_, i) => (i / 10) * Math.PI * 2);
  return (
    <CharacterSvg shadow={30} floating>
      <g {...ink}>
        {spikes.map((a, i) => {
          const x1 = 60 + Math.cos(a) * 24;
          const y1 = 62 + Math.sin(a) * 24;
          const x2 = 60 + Math.cos(a) * 38;
          const y2 = 62 + Math.sin(a) * 38;
          return (
            <g key={i}>
              <path d={`M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`} strokeWidth={4} />
              <circle cx={x2} cy={y2} r={5} fill="#ff6b8a" strokeWidth={2.5} />
            </g>
          );
        })}
        <path d="M60 34 L84 48 L84 76 L60 90 L36 76 L36 48 Z" fill="#c94d6e" />
        <path d="M60 34 L60 62 L84 76 M60 62 L36 76" fill="none" strokeWidth={1.5} />
        <path d="M50 76 Q60 70 70 76" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={52} y={58} r={5} angry glow="#ffd84a" />
      <Eye x={68} y={58} r={5} angry look={1} glow="#ffd84a" />
    </CharacterSvg>
  );
}

export function Colony() {
  const cells: [number, number, number, string][] = [
    [34, 82, 18, "#9be36a"],
    [86, 84, 17, "#e86fa8"],
    [60, 92, 20, "#7fd6cf"],
    [44, 56, 16, "#f2a65a"],
    [76, 54, 17, "#c26fd1"],
    [60, 34, 15, "#8bd45a"],
  ];
  return (
    <CharacterSvg shadow={46}>
      <g {...ink}>
        <path d="M16 96 C6 70 22 40 48 26 C70 14 100 30 108 58 C116 84 104 108 80 112 L40 112 C26 110 18 104 16 96 Z" fill="#5b3f7a" fillOpacity={0.55} />
        {cells.map(([x, y, r, c]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={r} fill={c} />
            <circle cx={x + r * 0.3} cy={y + r * 0.3} r={r * 0.32} fill="#000" fillOpacity={0.2} strokeWidth={1.5} />
          </g>
        ))}
        {/* crown */}
        <path d="M46 22 L44 8 L52 14 L60 4 L68 14 L76 8 L74 22 Z" fill="#ffd84a" />
        <circle cx="60" cy="14" r="2.5" fill="#e86fa8" strokeWidth={1.5} />
        <path d="M50 104 Q60 110 70 104" fill="none" strokeWidth={2.5} />
      </g>
      <Eye x={34} y={80} r={4} angry />
      <Eye x={86} y={82} r={4} angry look={1} />
      <Eye x={54} y={90} r={5} angry />
      <Eye x={66} y={90} r={5} angry look={1} />
      <Eye x={44} y={55} r={3.5} />
      <Eye x={76} y={53} r={3.5} look={1} />
      <Eye x={60} y={34} r={4} glow="#ff5a3c" />
    </CharacterSvg>
  );
}
