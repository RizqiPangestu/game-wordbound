import { Suspense, lazy, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { t } from "../lib/i18n";
import { ROUTES } from "../lib/stages";
import type { StageId } from "../lib/types";
import { layoutWorld, project, seededRandom, type GeoPoint } from "../lib/worldmap";
import { EnemyPortrait } from "./art/Enemy";
import { Icon } from "./art/Icons";
import { Quiet } from "./ui";

/** The 3D planet comes with three.js, so it loads only when the map is opened. */
const GlobeScene = lazy(() => import("./globe/GlobeScene"));

/** current = open and not cleared yet. */
export type LandState = "cleared" | "current" | "locked";

export interface GlobeLand {
  id: StageId;
  name: string;
  state: LandState;
  /** Art shown on the land's marker (its boss). */
  art: string;
  /** The hero has beaten at least one enemy here. */
  started: boolean;
}

const SIZE = 200;
const R = 88;
const C = SIZE / 2;

const toXY = (p: GeoPoint, view: GeoPoint) => {
  const q = project(p, view);
  return { x: C + q.x * R, y: C + q.y * R, depth: q.depth };
};

const clampLat = (lat: number) => Math.max(-65, Math.min(65, lat));
const wrapLon = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;

/** Where to look so a land sits a little above the centre of the globe. */
const focus = (p: GeoPoint): GeoPoint => ({ lat: clampLat(p.lat * 0.85), lon: p.lon });

export function Globe({
  lands,
  seed,
  selected,
  onSelect,
}: {
  lands: GlobeLand[];
  seed: number;
  selected: number;
  onSelect: (index: number) => void;
}) {
  const landIds = lands.map((l) => l.id).join();
  const world = useMemo(() => layoutWorld(landIds.split(",").map((id) => ROUTES[id as StageId].step), seed), [landIds, seed]);
  /** Roads between lands, as [from, to] indexes. */
  const roads = useMemo(() => {
    const ids = landIds.split(",") as StageId[];
    return ids.flatMap((id, to) => {
      const from = ROUTES[id].from;
      return from && ids.includes(from) ? [[ids.indexOf(from), to] as const] : [];
    });
  }, [landIds]);
  const stars = useMemo(() => {
    const rand = seededRandom(seed ^ 0x5bd1e995);
    return Array.from({ length: 40 }, () => ({ x: rand() * 100, y: rand() * 100, r: 0.5 + rand() * 1.2, o: 0.3 + rand() * 0.6 }));
  }, [seed]);
  const [view, setView] = useState<GeoPoint>(() => focus(world.lands[selected]?.center ?? { lat: 0, lon: 0 }));
  const viewRef = useRef(view);
  const drag = useRef<{ x: number; y: number; start: GeoPoint; moved: boolean; id: number } | null>(null);
  const suppressClick = useRef(false);

  const setViewBoth = (v: GeoPoint) => {
    viewRef.current = v;
    setView(v);
  };

  // Spin to the selected land.
  useEffect(() => {
    const target = focus(world.lands[selected]?.center ?? { lat: 0, lon: 0 });
    const from = viewRef.current;
    const dLon = wrapLon(target.lon - from.lon);
    const dLat = target.lat - from.lat;
    if (Math.abs(dLon) < 0.5 && Math.abs(dLat) < 0.5) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduce ? 0 : 700;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = duration ? Math.min(1, (now - t0) / duration) : 1;
      const e = 1 - (1 - t) ** 3;
      setViewBoth({ lat: from.lat + dLat * e, lon: wrapLon(from.lon + dLon * e) });
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [selected, world]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, y: e.clientY, start: viewRef.current, moved: false, id: e.pointerId };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    if (!d.moved) {
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const width = e.currentTarget.getBoundingClientRect().width || 300;
    const degPerPx = 180 / (width * 0.88);
    setViewBoth({ lat: clampLat(d.start.lat + dy * degPerPx), lon: wrapLon(d.start.lon - dx * degPerPx) });
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current?.moved) {
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 0);
    }
    if (drag.current?.id === e.pointerId) drag.current = null;
  };

  const markers = world.lands
    .map((island, i) => ({ i, p: toXY(island.center, view) }))
    .filter((m) => m.p.depth > 0.15)
    .sort((a, b) => a.p.depth - b.p.depth);

  return (
    <div
      className="wb-globe mx-auto aspect-square w-full max-w-[22rem]"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* starfield */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden>
        {stars.map((s, i) => (
          <span key={i} className="absolute rounded-full bg-white" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r * 2, height: s.r * 2, opacity: s.o * 0.5 }} />
        ))}
      </div>
      {/* the planet; until three.js has loaded (or if it cannot), a plain ocean disc */}
      <div className="wb-globe-sea pointer-events-none absolute rounded-full" aria-hidden />
      <div className="absolute inset-0" role="img" aria-label={t("World map")}>
        <Quiet>
          <Suspense fallback={null}>
            <GlobeScene world={world} lands={lands} roads={roads} view={view} />
          </Suspense>
        </Quiet>
      </div>
      <div className="wb-globe-shade pointer-events-none absolute rounded-full" aria-hidden />

      {markers.map(({ i, p }) => {
        const land = lands[i];
        return (
          <button
            key={land.id}
            type="button"
            className="wb-globe-marker"
            data-state={land.state}
            data-selected={i === selected}
            style={{
              left: `${(p.x / SIZE) * 100}%`,
              top: `${(p.y / SIZE) * 100}%`,
              zIndex: Math.round(p.depth * 10) + (i === selected ? 10 : 0),
              ["--s" as string]: (0.55 + 0.45 * p.depth).toFixed(2),
            }}
            onClick={() => {
              if (!suppressClick.current) onSelect(i);
            }}
            aria-label={`${i + 1}. ${land.name}: ${land.state === "locked" ? t("Locked") : land.state === "cleared" ? t("Cleared") : t("Open")}`}
            aria-pressed={i === selected}
          >
            <span className="wb-globe-art">
              {land.state === "locked" ? (
                <span className="grid h-full w-full place-items-center text-white">
                  <Icon name="lock" className="h-5 w-5" />
                </span>
              ) : (
                <EnemyPortrait art={land.art} />
              )}
            </span>
            <span className="wb-globe-flag">{land.state === "cleared" ? <Icon name="check" className="h-3 w-3" /> : i + 1}</span>
          </button>
        );
      })}
    </div>
  );
}
