import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { StrictMode, useCallback, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { EnemySvg } from "../components/art/EnemySvg";
import { HeroSvg } from "../components/art/heroes";
import { PetSvg } from "../components/art/Pets";
import { StageBackgroundSvg } from "../components/art/Backgrounds";
import { Sprite, renderedArt } from "../components/art/Sprite";
import { TWIN_ACCENT } from "../lib/heroes";
import type { HeroId, PetId, StageId } from "../lib/types";
import "../index.css";
import { MODELS, modelFor, type ArtModel } from "./registry";
import { ArtStage, PICTURE } from "./Stage";

/**
 * The art studio, for development only (npm run dev, then /art.html):
 * - /art.html — every model: the old 2D drawing, the rendered picture, and a live 3D view to turn around.
 * - /art.html?capture=hero/pip — one model alone, for `npm run art` to save as a picture.
 */

declare global {
  interface Window {
    __artReady?: boolean;
    __artList?: { file: string; kind: string; floating: boolean; shadow: number }[];
  }
}

const params = new URLSearchParams(window.location.search);

/** One model, at picture size, on a clear background. */
function Capture({ model }: { model: ArtModel }) {
  const [w, h] = PICTURE[model.kind];
  const ready = useCallback(() => (window.__artReady = true), []);
  return (
    <div style={{ width: w, height: h }}>
      <Canvas flat dpr={1} gl={{ preserveDrawingBuffer: true, alpha: true, antialias: true }} camera={{ fov: 24 }} style={{ width: w, height: h }} onCreated={(st) => ((window as unknown as { __scene: unknown }).__scene = st.scene)}>
        <ArtStage kind={model.kind} floating={model.floating} turn={model.turn} onReady={ready}>
          {model.model()}
        </ArtStage>
      </Canvas>
    </div>
  );
}

/** The 2D drawing the model replaces. */
function OldArt({ model }: { model: ArtModel }) {
  const [kind, rest] = model.file.split("/");
  const id = rest.replace(/-twin$/, "");
  if (kind === "hero") return <HeroSvg id={id as HeroId} accent={rest.endsWith("-twin") ? TWIN_ACCENT : undefined} />;
  if (kind === "pet") return <PetSvg id={id as PetId} />;
  if (kind === "enemy" || kind === "portrait") return <EnemySvg art={id} />;
  return <StageBackgroundSvg stage={id as StageId} />;
}

function Cell({ label, children, wide }: { label: string; children: ReactNode; wide: boolean }) {
  return (
    <figure className="m-0 flex flex-col items-center gap-1">
      <div className={`relative ${wide ? "aspect-[5/3] w-72" : "aspect-square w-40"} overflow-hidden rounded-xl bg-[#3b7d34]/30`}>{children}</div>
      <figcaption className="text-xs opacity-70">{label}</figcaption>
    </figure>
  );
}

function Gallery() {
  const [live, setLive] = useState<ArtModel | null>(null);
  return (
    <div className="min-h-dvh bg-[#1b1622] p-4 text-[#fdf6e3]">
      <h1 className="text-2xl font-black">Wordbound art studio</h1>
      <p className="text-sm opacity-75">Old drawing · rendered picture (public/art) · live model. Render again with <code>npm run art</code>.</p>
      <div className="mt-4 flex flex-col gap-4">
        {MODELS.map((m) => {
          const art = renderedArt(m.file);
          const wide = m.kind === "land";
          return (
            <section key={m.file} className="flex flex-wrap items-end gap-4 rounded-2xl bg-white/5 p-3">
              <h2 className="w-40 text-sm font-black">{m.file}</h2>
              <Cell label="2D drawing" wide={wide}><OldArt model={m} /></Cell>
              <Cell label={art ? "rendered" : "not rendered yet"} wide={wide}>
                {art && (wide ? <img src={art.src} className="h-full w-full object-cover" alt="" /> : <Sprite {...art} />)}
              </Cell>
              <button type="button" className="rounded-lg bg-amber-300 px-3 py-2 text-sm font-black text-[#2b1d14]" onClick={() => setLive(m)}>
                Turn around in 3D
              </button>
            </section>
          );
        })}
      </div>
      {live && (
        <div className="fixed inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-black/80" onClick={() => setLive(null)}>
          <div className="h-[70vmin] w-[70vmin] rounded-2xl bg-[#3b7d34]/40" onClick={(e) => e.stopPropagation()}>
            <Canvas flat camera={{ fov: 24 }} gl={{ antialias: true }}>
              <ArtStage kind={live.kind} floating={live.floating} turn={live.turn}>{live.model()}</ArtStage>
              <OrbitControls target={[0, 0.95, 0]} />
            </Canvas>
          </div>
          <p className="text-sm">{live.file} — drag to turn, click outside to close</p>
        </div>
      )}
    </div>
  );
}

const capture = params.get("capture");
window.__artList = MODELS.map((m) => ({ file: m.file, kind: m.kind, floating: !!m.floating, shadow: m.shadow ?? 34 }));
const model = capture ? modelFor(capture) : null;

createRoot(document.getElementById("root")!).render(
  <StrictMode>{model ? <Capture model={model} /> : capture ? <p>No model {capture}</p> : <Gallery />}</StrictMode>,
);
