import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { playSfx } from "../../lib/audio";
import type { Actor, ActorAnim, EffectKind, FloatTone, FxEvent, Side, SlashStyle } from "../../lib/combat";

/**
 * Everything that moves in a fight, shared by the adventure and PvP: sprites for hits, heals, ice and blood,
 * floating numbers, and `useBattleFx`, which turns a list of `FxEvent`s into animations and sounds.
 */

export interface Floater {
  id: number;
  target: Side;
  text: string;
  tone: FloatTone;
  slot: number;
}

export interface Effect {
  id: number;
  fx: EffectKind;
  target: Side;
  from?: Side;
  slash?: SlashStyle;
}

/** How long an attacker's wind-up and dash take before the hit lands (`wb-dash` in the CSS, HIT in art3d/motion.ts). */
export const LUNGE_MS = 400;
/** The swing is heard this long before it lands. */
const SWISH_MS = 110;
/** Gap between sounds that land in the same moment (e.g. a crit word that also poisons). */
const SFX_GAP_MS = 120;

export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
let fxId = 1;

/** Waits while the attacker winds up and dashes, with the sound of the swing just before it lands. */
export async function windUp(aliveRef: RefObject<boolean>) {
  await sleep(LUNGE_MS - SWISH_MS);
  if (!aliveRef.current) return;
  playSfx("slash");
  await sleep(SWISH_MS);
}

const TONE_COLOR: Record<FloatTone, string> = {
  damage: "#fff",
  crit: "#ffd84a",
  heal: "#7bff9a",
  poison: "#b5f25c",
  freeze: "#8fe3ff",
  info: "#e9d5ff",
  bad: "#ff9a8a",
  charm: "#fde68a",
};

/** Slash sprite: a bright crescent swept across the target. Crits are red; `second` is the return cut of a double. */
export function Slash({ flip, crit = false, second = false }: { flip: boolean; crit?: boolean; second?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" className="wb-slash" data-flip={flip} data-crit={crit} data-second={second} aria-hidden>
      <path d="M8 88 C30 40 62 14 96 6 C70 22 44 48 20 92 Z" fill={crit ? "#fff1f1" : "#fffdf2"} />
      <path d="M22 92 C42 56 66 32 92 18" fill="none" stroke={crit ? "#ef4444" : "#ffd84a"} strokeWidth={crit ? 4 : 2.5} strokeLinecap="round" />
    </svg>
  );
}

/**
 * A word landing, drawn by its power-ups: a plain slash, a red slash and burst for a crit,
 * two crossing cuts for double damage, and a thrust straight through a shattered target.
 */
export function SlashFx({ flip, style = {} }: { flip: boolean; style?: SlashStyle }) {
  return (
    <>
      {style.crit && <span className="wb-crit-burst" aria-hidden />}
      <Slash flip={flip} crit={style.crit} />
      {style.double && <Slash flip={flip} crit={style.crit} second />}
      {style.pierce && (
        <span className="wb-pierce" data-flip={flip} aria-hidden>
          <span className="wb-pierce-beam" />
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
    </>
  );
}

export function HealEffect() {
  return (
    <div className="wb-heal-fx" aria-hidden>
      <span className="wb-heal-ring" />
      <span className="wb-heal-beam" />
      <i>+</i>
      <i>+</i>
      <i>+</i>
    </div>
  );
}

export function Bleeding() {
  return (
    <div className="wb-bleed" aria-hidden>
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}

/** A frozen enemy is sealed in a block of ice. */
export function IceBlock() {
  return (
    <div className="wb-ice" aria-hidden>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M10 18 L30 6 L72 4 L92 16 L96 60 L90 94 L54 98 L12 94 L4 58 Z" fill="#bae6fd" fillOpacity={0.5} stroke="#e0f2fe" strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M10 18 L30 6 L72 4 L92 16 L70 22 L28 22 Z" fill="#f0f9ff" fillOpacity={0.55} />
        <path d="M92 16 L96 60 L90 94 L76 84 L80 26 Z" fill="#7dd3fc" fillOpacity={0.35} />
        <path d="M30 34 L42 48 L36 62 M64 40 L58 56 L70 70" fill="none" stroke="#f0f9ff" strokeWidth={1.6} strokeOpacity={0.8} />
        <path className="wb-ice-shine" d="M18 30 L26 26 L22 66 L16 70 Z" fill="#fff" />
        <path d="M14 94 L22 86 L30 96 L40 88 L50 98 L62 88 L72 97 L82 87 L90 94" fill="#e0f2fe" stroke="#bae6fd" strokeWidth={1.5} strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/** Where effects that travel between the two fighters start and end, in % of the scene. */
export type Point = { x: number; y: number };

/**
 * Effects that travel between the two fighters: lifesteal orbs flowing to the drainer, and a cone of venom
 * or cold breath.
 */
export function TravelEffects({ effects, hero, enemy }: { effects: Effect[]; hero: Point; enemy: Point }) {
  return effects
    .filter((e) => e.fx === "drain" || e.fx === "venom" || e.fx === "frost")
    .flatMap((e) => {
      const from = e.from === "hero" ? hero : enemy;
      const to = e.target === "hero" ? hero : enemy;
      const vars = (x0: number, y0: number, x1: number, y1: number, arc: number, delay: number) =>
        ({ "--x0": `${x0}%`, "--y0": `${y0}%`, "--x1": `${x1}%`, "--y1": `${y1}%`, "--arc": `${arc}%`, animationDelay: `${delay}ms` }) as CSSProperties;
      if (e.fx === "drain") {
        return [0, 1, 2, 3, 4, 5].map((i) => (
          <span key={`${e.id}-${i}`} className="wb-drain-orb" style={vars(from.x + (i % 3) * 3 - 3, from.y + (i % 2) * 6 - 3, to.x, to.y, 18 + (i % 3) * 8, i * 70)} />
        ));
      }
      // Spewed from the mouth, a little above the body's centre.
      const mouthY = from.y - 8;
      // Venom and frost are both breathed out in a widening cone: green puffs with venom drops, or icy mist with snowflakes.
      const venom = e.fx === "venom";
      return [
        ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <span key={`${e.id}-${i}`} className={venom ? "wb-venom-puff" : "wb-frost-puff"} style={vars(from.x, mouthY, to.x, to.y + ((i % 5) - 2) * 5, 2 + (i % 3) * 2, i * 35)} />
        )),
        ...[0, 1, 2, 3, 4].map((i) =>
          venom ? (
            <span key={`${e.id}-d${i}`} className="wb-venom-drop" style={vars(from.x, mouthY, to.x, to.y + (i - 2) * 7, 4, 60 + i * 70)} />
          ) : (
            <span key={`${e.id}-f${i}`} className="wb-frost-flake" style={vars(from.x, mouthY, to.x, to.y + (i - 2) * 7, 4, 60 + i * 70)}>❄</span>
          ),
        ),
      ];
    });
}

export function Floaters({ floaters }: { floaters: Floater[] }) {
  return floaters.map((f) => (
    <div
      key={f.id}
      className="wb-float z-20"
      style={{
        left: f.target === "hero" ? "22%" : "76%",
        top: `${38 + f.slot * 11}%`,
        color: TONE_COLOR[f.tone],
        fontSize: f.tone === "crit" ? "2rem" : /^[-+]?\d+!?$/.test(f.text) ? "1.6rem" : "0.95rem",
        animationDelay: `${f.slot * 110}ms`,
      }}
    >
      {f.text}
    </div>
  ));
}

/** Slashes and heals on one side. */
export function SideEffects({ effects, side }: { effects: Effect[]; side: Side }) {
  return effects
    .filter((e) => e.target === side && (e.fx === "slash" || e.fx === "heal"))
    .map((e) => (e.fx === "slash" ? <SlashFx key={e.id} flip={side === "hero"} style={e.slash} /> : <HealEffect key={e.id} />));
}

export function useBattleFx(sceneRef: RefObject<HTMLDivElement | null>, setLog: (text: string) => void) {
  const [anims, setAnims] = useState<Record<Actor, { name: ActorAnim | "die" | "enter" | null; id: number }>>({
    hero: { name: null, id: 0 },
    enemy: { name: "enter", id: 0 },
    pet: { name: null, id: 0 },
  });
  const [floaters, setFloaters] = useState<Floater[]>([]);
  const [effects, setEffects] = useState<Effect[]>([]);
  const aliveRef = useRef(true);

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
    };
  }, []);

  const animate = useCallback(
    (actor: Actor, name: ActorAnim | "die") => setAnims((prev) => ({ ...prev, [actor]: { name, id: prev[actor].id + 1 } })),
    [],
  );

  const shakeScene = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sceneRef.current?.animate(
      [
        { transform: "none" },
        { transform: "translate(-6px, 3px)" },
        { transform: "translate(5px, -4px)" },
        { transform: "translate(-3px, 2px)" },
        { transform: "none" },
      ],
      { duration: 360, easing: "ease-out" },
    );
  }, [sceneRef]);

  const playEvents = useCallback((events: FxEvent[]) => {
    const slots = { hero: 0, enemy: 0 };
    let sounds = 0;
    const fresh: Floater[] = [];
    const fxs: Effect[] = [];
    for (const ev of events) {
      if (ev.type === "float") {
        fresh.push({ id: fxId++, target: ev.target, text: ev.text, tone: ev.tone, slot: slots[ev.target]++ });
      } else if (ev.type === "anim") {
        animate(ev.actor, ev.anim);
      } else if (ev.type === "fx") {
        if (ev.fx === "stone") shakeScene();
        else fxs.push({ id: fxId++, fx: ev.fx, target: ev.target, from: ev.from, slash: ev.slash });
      } else if (ev.type === "sfx") {
        // Sounds from one moment play in turn, so a crit that also freezes is heard as both.
        const name = ev.name;
        const delay = sounds++ * SFX_GAP_MS;
        if (delay) setTimeout(() => aliveRef.current && playSfx(name), delay);
        else playSfx(name);
        if (name === "crit" || name === "double" || name === "pierce" || name === "heavyHit" || name === "fire") shakeScene();
      } else if (ev.type === "log") {
        setLog(ev.text);
      }
    }
    if (fresh.length) {
      setFloaters((prev) => [...prev, ...fresh]);
      const ids = new Set(fresh.map((f) => f.id));
      setTimeout(() => {
        if (aliveRef.current) setFloaters((prev) => prev.filter((f) => !ids.has(f.id)));
      }, 1500);
    }
    if (fxs.length) {
      setEffects((prev) => [...prev, ...fxs]);
      const ids = new Set(fxs.map((f) => f.id));
      setTimeout(() => {
        if (aliveRef.current) setEffects((prev) => prev.filter((f) => !ids.has(f.id)));
      }, 1100);
    }
  }, [animate, setLog, shakeScene]);

  return { anims, floaters, effects, animate, playEvents, aliveRef };
}
