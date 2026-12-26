import type { StageId } from "./types";

/**
 * Every sound is synthesized with the Web Audio API, so the game ships no audio files.
 *
 * Mobile browsers only let audio start inside a real user gesture (touchend / click /
 * keydown — NOT pointerdown on touch screens), so the context is created and resumed
 * from document-level gesture listeners installed by `installAudioUnlock()`.
 * Nothing creates the context before that; music requested earlier waits for it.
 */

export type SfxName =
  | "select" | "deselect" | "invalid" | "attack" | "hit" | "playerHurt"
  | "heal" | "enemyHeal" | "dodge" | "purify" | "item" | "fire" | "pet" | "scramble"
  | "victory" | "defeat" | "boss" | "click" | "levelUp" | "tick" | "slash" | "shield"
  | "charm" | "pause" | "step" | "encounter" | "poisonTick"
  // Buying in the shop: a pile of coins pouring onto the counter.
  | "coins"
  // The hero's attribute attacks (tiles and charms). "pierce" is a word hitting a shattered target.
  | "crit" | "double" | "poison" | "freeze" | "lifesteal" | "shatter" | "pierce"
  // Enemy moves: each has its own, darker sound.
  | "heavyHit" | "foeDouble" | "foePoison" | "foeFreeze" | "foeLifesteal" | "foeShatter" | "guard" | "stone";

export type TrackName = "title" | StageId;

let ctx: AudioContext | null = null;
let sfxBus: GainNode | null = null;
let musicBus: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let sfxOn = true;
let musicOn = true;
let pageHidden = false;

function createContext(): AudioContext | null {
  if (ctx) return ctx;
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  const master = ctx.createGain();
  master.gain.value = 0.8;
  master.connect(ctx.destination);
  sfxBus = ctx.createGain();
  sfxBus.gain.value = sfxOn ? 0.55 : 0;
  sfxBus.connect(master);
  musicBus = ctx.createGain();
  musicBus.gain.value = musicOn ? 0.22 : 0;
  musicBus.connect(master);
  // Two seconds, so a long burst started at a random offset never runs off the end.
  noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return ctx;
}

/** Returns the context once a gesture has created it; never creates one itself. */
function audio(): AudioContext | null {
  if (ctx && ctx.state !== "running" && !pageHidden) ctx.resume().catch(() => {});
  return ctx;
}

const isIOS = () =>
  typeof navigator !== "undefined" &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

/**
 * iOS routes Web Audio through the "ambient" session, which the ringer/silent switch
 * mutes. Asking for the "playback" session (iOS 16.4+) makes the game audible like a
 * video would be. Older WebKit needs a looping silent <audio> element to do the same.
 */
let silentEl: HTMLAudioElement | null = null;

function silentWavUrl(): string {
  const samples = 800; // 0.1s at 8kHz, 8-bit mono
  const buf = new ArrayBuffer(44 + samples);
  const v = new DataView(buf);
  const str = (o: number, t: string) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  str(0, "RIFF");
  v.setUint32(4, 36 + samples, true);
  str(8, "WAVE");
  str(12, "fmt ");
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);
  v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true);
  v.setUint32(28, 8000, true);
  v.setUint16(32, 1, true);
  v.setUint16(34, 8, true);
  str(36, "data");
  v.setUint32(40, samples, true);
  for (let i = 0; i < samples; i++) v.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
}

function requestIOSPlaybackSession() {
  const session = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
  if (session) {
    try {
      if (session.type !== "playback") session.type = "playback";
      return;
    } catch {
      /* fall through to the silent element */
    }
  }
  if (!isIOS() || pageHidden) return;
  if (!silentEl) {
    silentEl = new Audio(silentWavUrl());
    silentEl.loop = true;
    silentEl.setAttribute("playsinline", "");
    silentEl.setAttribute("x-webkit-airplay", "deny");
  }
  if (silentEl.paused) silentEl.play().catch(() => {});
}

/** Call from inside a user gesture: creates/resumes the context so the browser allows sound. */
export function unlockAudio() {
  if (pageHidden) return;
  const fresh = !ctx;
  const c = createContext();
  if (!c) return;
  if (typeof navigator !== "undefined") requestIOSPlaybackSession();
  if (c.state !== "running") c.resume().catch(() => {});
  if (fresh) {
    // Older iOS only unlocks once a buffer actually starts inside the gesture.
    const src = c.createBufferSource();
    src.buffer = c.createBuffer(1, 1, 22050);
    src.connect(c.destination);
    src.start(0);
  }
  if (current && !timer) startScheduler();
}

const GESTURES = ["touchend", "pointerup", "click", "keydown"] as const;

/** Listens for gestures on the whole page (capture phase, before React handlers run). */
export function installAudioUnlock(): () => void {
  if (typeof document === "undefined") return () => {};
  const opts = { capture: true, passive: true };
  GESTURES.forEach((g) => document.addEventListener(g, unlockAudio, opts));
  return () => GESTURES.forEach((g) => document.removeEventListener(g, unlockAudio, opts));
}

export function setSfxEnabled(on: boolean) {
  sfxOn = on;
  if (sfxBus && ctx) sfxBus.gain.setTargetAtTime(on ? 0.55 : 0, ctx.currentTime, 0.02);
}

export function setMusicEnabled(on: boolean) {
  musicOn = on;
  if (musicBus && ctx) musicBus.gain.setTargetAtTime(on ? 0.22 : 0, ctx.currentTime, 0.05);
}

const midi = (n: number) => 440 * 2 ** ((n - 69) / 12);

interface ToneOpts {
  type?: OscillatorType;
  freq: number;
  to?: number;
  start?: number;
  dur: number;
  vol?: number;
  attack?: number;
  bus?: GainNode | null;
}

function tone({ type = "sine", freq, to, start = 0, dur, vol = 0.3, attack = 0.005, bus }: ToneOpts) {
  const c = ctx;
  const out = bus ?? sfxBus;
  if (!c || !out) return;
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(out);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

interface NoiseOpts {
  start?: number;
  dur: number;
  vol?: number;
  freq?: number;
  to?: number;
  q?: number;
  type?: BiquadFilterType;
  bus?: GainNode | null;
}

function noise({ start = 0, dur, vol = 0.3, freq = 1200, to, q = 1, type = "bandpass", bus }: NoiseOpts) {
  const c = ctx;
  const out = bus ?? sfxBus;
  if (!c || !out || !noiseBuffer) return;
  const t = c.currentTime + start;
  const src = c.createBufferSource();
  src.buffer = noiseBuffer;
  const filter = c.createBiquadFilter();
  filter.type = type;
  filter.Q.value = q;
  filter.frequency.setValueAtTime(freq, t);
  if (to) filter.frequency.exponentialRampToValueAtTime(to, t + dur);
  const gain = c.createGain();
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter).connect(gain).connect(out);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.02);
}

/* ------------------------------------------------------- attack sounds */

const rnd = (min: number, max: number) => min + Math.random() * (max - min);

const curves = new Map<number, Float32Array<ArrayBuffer>>();
/** A soft-clipping curve: the higher `drive`, the more the sound breaks up. */
function driveCurve(drive: number) {
  let curve = curves.get(drive);
  if (!curve) {
    curve = new Float32Array(1024);
    for (let i = 0; i < curve.length; i++) {
      const x = (i / (curve.length - 1)) * 2 - 1;
      curve[i] = Math.tanh(x * drive);
    }
    curves.set(drive, curve);
  }
  return curve;
}

/** An overdriven tone: gritty and harsh, for the power-up hits. */
function harsh({ type = "sawtooth", freq, to, start = 0, dur, vol = 0.2, drive = 6 }: ToneOpts & { drive?: number }) {
  const c = ctx;
  if (!c || !sfxBus) return;
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const shaper = c.createWaveShaper();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  shaper.curve = driveCurve(drive);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(shaper).connect(gain).connect(sfxBus);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

/** A low punch: the body of every hit. `k` shifts the pitch (below 1 = heavier). */
function thud(start = 0, k = 1, vol = 0.5) {
  tone({ type: "sine", freq: 170 * k, to: 50 * k, start, dur: 0.22, vol });
  noise({ start, dur: 0.16, vol: vol * 0.8, freq: 900 * k, type: "lowpass" });
}

/** Bubbles rising through liquid. */
function bubbles(count: number, k: number, spread: number, vol = 0.14) {
  for (let i = 0; i < count; i++) {
    const f = rnd(220, 520) * k;
    tone({ type: "sine", freq: f, to: f * 2.2, start: rnd(0, spread), dur: rnd(0.05, 0.09), vol });
  }
}

/** Tiny glassy pings, as when ice forms or glass breaks. */
function shards(count: number, low: number, high: number, spread: number, vol = 0.07, type: OscillatorType = "triangle") {
  for (let i = 0; i < count; i++) {
    tone({ type, freq: midi(rnd(low, high)), start: rnd(0, spread), dur: rnd(0.05, 0.14), vol });
  }
}

/** Short crackles of filtered noise. */
function crackle(count: number, spread: number, freq: number, vol = 0.2) {
  for (let i = 0; i < count; i++) noise({ start: rnd(0, spread), dur: 0.025, vol, freq, type: "highpass" });
}

/** Two slightly detuned tones: an eerie, wavering sweep. */
function eerie(from: number, to: number, start: number, dur: number, vol: number) {
  tone({ type: "sine", freq: from, to, start, dur, vol, attack: 0.05 });
  tone({ type: "sine", freq: from * 1.025, to: to * 1.025, start, dur, vol, attack: 0.05 });
}

/**
 * One sound per attribute attack, so each special hit is recognisable by ear.
 * The hero's are bright and rising; enemy moves use the same ideas lower and darker.
 */
const ATTACK_SFX: Record<
  "crit" | "double" | "poison" | "freeze" | "lifesteal" | "shatter" | "pierce" | "heavyHit" | "foeDouble"
  | "foePoison" | "foeFreeze" | "foeLifesteal" | "foeShatter" | "guard" | "stone",
  () => void
> = {
  // A brutal, overdriven crack with a metallic scream over it.
  crit: () => {
    thud(0, 1.05, 0.75);
    harsh({ freq: 220, to: 60, dur: 0.32, vol: 0.22, drive: 10 });
    noise({ dur: 0.18, vol: 0.55, freq: 3500, type: "highpass" });
    noise({ start: 0.02, dur: 0.3, vol: 0.3, freq: 1800, to: 600, q: 6 });
    harsh({ type: "square", freq: midi(91), to: midi(84), start: 0.03, dur: 0.45, vol: 0.07, drive: 4 });
    harsh({ type: "square", freq: midi(97), to: midi(90), start: 0.03, dur: 0.4, vol: 0.05, drive: 4 });
  },
  // Two vicious cuts, the second one heavier, over a distorted power chord.
  double: () => {
    noise({ dur: 0.1, vol: 0.5, freq: 3000, to: 8000, q: 3 });
    thud(0.02, 1, 0.55);
    noise({ start: 0.15, dur: 0.12, vol: 0.55, freq: 8000, to: 2500, q: 3 });
    thud(0.16, 0.75, 0.75);
    harsh({ freq: midi(40), start: 0.15, dur: 0.42, vol: 0.18, drive: 8 });
    harsh({ freq: midi(47), start: 0.15, dur: 0.42, vol: 0.14, drive: 8 });
  },
  // A wet, hissing spit, then corrosive bubbling.
  poison: () => {
    noise({ dur: 0.16, vol: 0.45, freq: 2600, to: 900, q: 1.5 });
    noise({ start: 0.08, dur: 0.5, vol: 0.28, freq: 5200, to: 2400, type: "highpass" });
    harsh({ type: "square", freq: 110, to: 70, start: 0.05, dur: 0.3, vol: 0.1, drive: 9 });
    bubbles(12, 0.85, 0.55, 0.16);
    crackle(8, 0.5, 3500, 0.2);
  },
  // An icy blast of breath, then ice cracking shut with a hard clunk.
  freeze: () => {
    noise({ dur: 0.55, vol: 0.35, freq: 900, to: 5000, q: 1.2 });
    noise({ dur: 0.6, vol: 0.2, freq: 7000, type: "highpass" });
    for (let i = 0; i < 6; i++) tone({ type: "triangle", freq: midi(101 - i * 3), start: 0.12 + i * 0.03, dur: 0.2, vol: 0.09 });
    crackle(16, 0.5, 5500, 0.28);
    harsh({ type: "square", freq: 140, to: 80, start: 0.42, dur: 0.2, vol: 0.18, drive: 7 });
    thud(0.42, 0.9, 0.5);
  },
  // Life drawn out of the enemy: a wavering sweep up and a heartbeat.
  lifesteal: () => {
    noise({ dur: 0.5, vol: 0.2, freq: 3000, to: 500, q: 3 });
    eerie(320, 760, 0.05, 0.5, 0.09);
    tone({ type: "sine", freq: 75, dur: 0.12, start: 0.28, vol: 0.45 });
    tone({ type: "sine", freq: 70, dur: 0.14, start: 0.46, vol: 0.4 });
    [84, 88, 91].forEach((n, i) => tone({ type: "triangle", freq: midi(n), start: 0.5 + i * 0.05, dur: 0.18, vol: 0.08 }));
  },
  // Armor breaking like glass: a violent crash and falling shards.
  shatter: () => {
    noise({ dur: 0.4, vol: 0.55, freq: 4500, type: "highpass" });
    noise({ dur: 0.14, vol: 0.45, freq: 400, type: "lowpass" });
    harsh({ type: "square", freq: 900, to: 300, dur: 0.18, vol: 0.08, drive: 8 });
    shards(16, 86, 106, 0.4, 0.07, "square");
  },
  // A spear driven straight through: a sharp, ripping zip and a heavy, gritty impact.
  pierce: () => {
    noise({ dur: 0.12, vol: 0.5, freq: 1500, to: 9000, q: 5 });
    harsh({ freq: 1200, to: 180, dur: 0.16, vol: 0.12, drive: 10 });
    thud(0.08, 0.85, 0.7);
    harsh({ freq: 120, to: 45, start: 0.08, dur: 0.3, vol: 0.18, drive: 12 });
    shards(8, 88, 100, 0.3, 0.06, "square");
  },
  heavyHit: () => {
    thud(0, 0.7, 0.75);
    tone({ type: "sawtooth", freq: 140, to: 55, dur: 0.35, vol: 0.16 });
    noise({ dur: 0.5, vol: 0.4, freq: 250, type: "lowpass" });
    noise({ start: 0.05, dur: 0.4, vol: 0.15, freq: 1200, to: 300, q: 1 });
  },
  foeDouble: () => {
    thud(0, 0.75, 0.5);
    thud(0.15, 0.6, 0.55);
    tone({ type: "sawtooth", freq: 200, to: 90, dur: 0.18, vol: 0.12 });
    tone({ type: "sawtooth", freq: 180, to: 80, start: 0.15, dur: 0.2, vol: 0.12 });
  },
  // A bite (chomp) and a thick, low gurgle.
  foePoison: () => {
    noise({ dur: 0.07, vol: 0.4, freq: 1500, type: "bandpass", q: 2 });
    noise({ start: 0.07, dur: 0.05, vol: 0.3, freq: 900, type: "bandpass", q: 2 });
    noise({ start: 0.1, dur: 0.45, vol: 0.22, freq: 350, type: "lowpass" });
    bubbles(8, 0.55, 0.5, 0.16);
  },
  // A cold gust that locks letters in ice.
  foeFreeze: () => {
    noise({ dur: 0.7, vol: 0.22, freq: 700, to: 3200, q: 1.5 });
    for (let i = 0; i < 5; i++) tone({ type: "sine", freq: midi(88 - i * 3), start: 0.15 + i * 0.06, dur: 0.3, vol: 0.08 });
    crackle(6, 0.6, 4000, 0.15);
  },
  // The reverse of the hero's lifesteal: the sweep falls away from you.
  foeLifesteal: () => {
    noise({ dur: 0.55, vol: 0.2, freq: 600, to: 2500, q: 3 });
    eerie(520, 180, 0.02, 0.6, 0.1);
    tone({ type: "sine", freq: 60, dur: 0.14, start: 0.3, vol: 0.4 });
    tone({ type: "sine", freq: 55, dur: 0.16, start: 0.5, vol: 0.35 });
  },
  // Your armor cracks: a metallic clang and a crunch.
  foeShatter: () => {
    tone({ type: "square", freq: 330, to: 300, dur: 0.3, vol: 0.08 });
    tone({ type: "triangle", freq: 495, to: 470, dur: 0.4, vol: 0.1 });
    noise({ dur: 0.25, vol: 0.4, freq: 2500, type: "highpass" });
    noise({ start: 0.06, dur: 0.2, vol: 0.35, freq: 300, type: "lowpass" });
    shards(6, 70, 84, 0.3, 0.06, "square");
  },
  // Shield raised: a clank and a ring.
  guard: () => {
    tone({ type: "square", freq: 220, dur: 0.06, vol: 0.12 });
    tone({ type: "triangle", freq: 660, start: 0.02, dur: 0.45, vol: 0.12 });
    tone({ type: "triangle", freq: 990, start: 0.02, dur: 0.3, vol: 0.06 });
    noise({ dur: 0.1, vol: 0.25, freq: 2000, q: 3 });
  },
  stone: () => {
    tone({ type: "sine", freq: 90, to: 40, dur: 0.4, vol: 0.6 });
    noise({ dur: 0.35, vol: 0.45, freq: 700, type: "lowpass" });
    noise({ start: 0.08, dur: 0.15, vol: 0.25, freq: 3000, type: "highpass" });
  },
};

let selectStep = 0;

export function playSfx(name: SfxName) {
  if (!sfxOn || !audio()) return;
  switch (name) {
    case "crit":
    case "double":
    case "poison":
    case "freeze":
    case "lifesteal":
    case "shatter":
    case "pierce":
    case "heavyHit":
    case "foeDouble":
    case "foePoison":
    case "foeFreeze":
    case "foeLifesteal":
    case "foeShatter":
    case "guard":
    case "stone":
      ATTACK_SFX[name]();
      break;
    case "poisonTick":
      for (let i = 0; i < 3; i++) tone({ type: "sine", freq: 240 + i * 70, to: 480 + i * 90, start: i * 0.06, dur: 0.07, vol: 0.12 });
      break;
    case "step":
      tone({ type: "sine", freq: 110, to: 70, dur: 0.08, vol: 0.22 });
      noise({ dur: 0.06, vol: 0.1, freq: 900, type: "lowpass" });
      break;
    case "encounter":
      tone({ type: "square", freq: midi(81), dur: 0.08, vol: 0.12 });
      tone({ type: "square", freq: midi(88), start: 0.08, dur: 0.18, vol: 0.12 });
      noise({ dur: 0.2, vol: 0.12, freq: 3000, to: 800, q: 2 });
      break;
    case "shield":
      [76, 83, 88].forEach((n, i) => tone({ type: "sine", freq: midi(n), start: i * 0.05, dur: 0.5, vol: 0.12, attack: 0.03 }));
      noise({ dur: 0.4, vol: 0.12, freq: 5000, type: "highpass" });
      break;
    case "charm":
      tone({ type: "triangle", freq: midi(91), dur: 0.1, vol: 0.12 });
      tone({ type: "triangle", freq: midi(98), start: 0.06, dur: 0.16, vol: 0.1 });
      break;
    case "pause":
      tone({ type: "sine", freq: 520, to: 260, dur: 0.18, vol: 0.18 });
      break;
    case "tick":
      tone({ type: "square", freq: 1400, dur: 0.04, vol: 0.08 });
      break;
    case "slash":
      noise({ dur: 0.18, vol: 0.4, freq: 2500, to: 7000, q: 4 });
      tone({ type: "sawtooth", freq: 900, to: 300, dur: 0.12, vol: 0.06 });
      break;
    case "click":
      tone({ type: "triangle", freq: 660, dur: 0.06, vol: 0.2 });
      break;
    case "select": {
      const steps = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
      tone({ type: "triangle", freq: midi(72 + steps[selectStep % steps.length]), dur: 0.12, vol: 0.25 });
      selectStep++;
      break;
    }
    case "deselect":
      selectStep = Math.max(0, selectStep - 1);
      tone({ type: "triangle", freq: 520, to: 380, dur: 0.1, vol: 0.2 });
      break;
    case "invalid":
      tone({ type: "square", freq: 180, dur: 0.12, vol: 0.12 });
      tone({ type: "square", freq: 140, start: 0.12, dur: 0.18, vol: 0.12 });
      break;
    case "attack":
      selectStep = 0;
      noise({ dur: 0.35, vol: 0.35, freq: 600, to: 3500, q: 2 });
      tone({ type: "sine", freq: 300, to: 900, dur: 0.3, vol: 0.15 });
      break;
    case "hit":
      noise({ dur: 0.18, vol: 0.5, freq: 900, type: "lowpass" });
      tone({ type: "sine", freq: 160, to: 60, dur: 0.2, vol: 0.5 });
      break;
    case "playerHurt":
      tone({ type: "sawtooth", freq: 220, to: 90, dur: 0.22, vol: 0.2 });
      noise({ dur: 0.15, vol: 0.35, freq: 500, type: "lowpass" });
      break;
    case "heal":
      [72, 76, 79, 84].forEach((n, i) =>
        tone({ type: "triangle", freq: midi(n), start: i * 0.07, dur: 0.25, vol: 0.2 }),
      );
      break;
    case "enemyHeal":
      [60, 63, 67].forEach((n, i) =>
        tone({ type: "triangle", freq: midi(n), start: i * 0.08, dur: 0.25, vol: 0.18 }),
      );
      break;
    case "dodge":
      noise({ dur: 0.22, vol: 0.3, freq: 2000, to: 6000, q: 3 });
      break;
    case "purify":
      [79, 84, 88, 91, 96].forEach((n, i) =>
        tone({ type: "sine", freq: midi(n), start: i * 0.05, dur: 0.35, vol: 0.15 }),
      );
      break;
    case "coins": {
      // A bright "cha-ching", then a few dozen coins tumbling down, fast at first and settling at the end.
      tone({ type: "square", freq: midi(91), dur: 0.06, vol: 0.09 });
      tone({ type: "square", freq: midi(96), start: 0.06, dur: 0.2, vol: 0.09 });
      let at = 0.08;
      for (let i = 0; i < 22; i++) {
        const f = 2200 + Math.random() * 2600;
        const v = 0.11 * (1 - i / 30);
        tone({ type: "sine", freq: f, start: at, dur: 0.09, vol: v });
        tone({ type: "triangle", freq: f * 1.51, start: at, dur: 0.06, vol: v * 0.6 });
        noise({ start: at, dur: 0.03, vol: v * 0.8, freq: 6000, q: 2 });
        at += 0.018 + (i / 22) ** 2 * 0.07 + Math.random() * 0.02;
      }
      // The pile landing.
      noise({ start: 0.1, dur: 0.35, vol: 0.12, freq: 900, type: "lowpass" });
      break;
    }
    case "item":
      tone({ type: "square", freq: midi(83), dur: 0.08, vol: 0.12 });
      tone({ type: "square", freq: midi(88), start: 0.08, dur: 0.22, vol: 0.12 });
      break;
    case "fire":
      noise({ dur: 0.6, vol: 0.45, freq: 300, to: 1500, type: "lowpass" });
      tone({ type: "sawtooth", freq: 90, to: 200, dur: 0.5, vol: 0.12 });
      break;
    case "pet":
      tone({ type: "sine", freq: 900, to: 1400, dur: 0.1, vol: 0.2 });
      tone({ type: "sine", freq: 1100, to: 1700, start: 0.1, dur: 0.12, vol: 0.2 });
      break;
    case "scramble":
      for (let i = 0; i < 8; i++) tone({ type: "triangle", freq: midi(70 + ((i * 5) % 14)), start: i * 0.035, dur: 0.06, vol: 0.14 });
      break;
    case "victory":
      [[67, 0], [72, 0.12], [76, 0.24], [79, 0.36], [76, 0.5], [79, 0.6]].forEach(([n, s]) =>
        tone({ type: "square", freq: midi(n), start: s, dur: n === 79 && s > 0.5 ? 0.6 : 0.14, vol: 0.12 }),
      );
      break;
    case "levelUp":
      [60, 64, 67, 72, 76, 79, 84].forEach((n, i) =>
        tone({ type: "square", freq: midi(n), start: i * 0.06, dur: 0.18, vol: 0.1 }),
      );
      break;
    case "defeat":
      [[67, 0], [63, 0.25], [60, 0.5], [55, 0.75]].forEach(([n, s]) =>
        tone({ type: "triangle", freq: midi(n), start: s, dur: 0.4, vol: 0.22 }),
      );
      break;
    case "boss":
      tone({ type: "sawtooth", freq: midi(36), dur: 1.2, vol: 0.25, attack: 0.2 });
      tone({ type: "sawtooth", freq: midi(37), dur: 1.2, vol: 0.2, attack: 0.2 });
      noise({ dur: 1, vol: 0.2, freq: 200, type: "lowpass" });
      break;
  }
}

/* ------------------------------------------------------------------ music */

interface TrackDef {
  bpm: number;
  root: number;
  scale: number[];
  /** Chord roots as scale degrees, one per bar. */
  chords: number[];
  lead: OscillatorType;
  bass: OscillatorType;
  swing?: boolean;
  drums: "light" | "march" | "none" | "shuffle";
  seed: number;
}

const TRACKS: Record<TrackName, TrackDef> = {
  title: { bpm: 104, root: 67, scale: [0, 2, 4, 5, 7, 9, 11], chords: [0, 3, 4, 0], lead: "triangle", bass: "triangle", drums: "light", seed: 7 },
  jungle: { bpm: 112, root: 62, scale: [0, 2, 4, 7, 9], chords: [0, 3, 1, 4], lead: "sine", bass: "triangle", drums: "light", seed: 11 },
  graveyard: { bpm: 84, root: 57, scale: [0, 2, 3, 5, 7, 8, 11], chords: [0, 5, 3, 4], lead: "triangle", bass: "sine", drums: "none", seed: 23 },
  pirates: { bpm: 128, root: 62, scale: [0, 2, 3, 5, 7, 9, 10], chords: [0, 6, 3, 4], lead: "square", bass: "triangle", swing: true, drums: "shuffle", seed: 31 },
  desert: { bpm: 96, root: 64, scale: [0, 1, 4, 5, 7, 8, 10], chords: [0, 1, 0, 6], lead: "sawtooth", bass: "triangle", drums: "light", seed: 43 },
  greek: { bpm: 92, root: 62, scale: [0, 2, 4, 5, 7, 9, 10], chords: [0, 4, 3, 6], lead: "triangle", bass: "sine", drums: "light", seed: 67 },
  bacteria: { bpm: 118, root: 58, scale: [0, 2, 3, 6, 7, 9, 10], chords: [0, 3, 0, 5], lead: "sine", bass: "square", swing: true, drums: "shuffle", seed: 79 },
  castle: { bpm: 100, root: 60, scale: [0, 2, 3, 5, 7, 8, 10], chords: [0, 5, 6, 4], lead: "square", bass: "triangle", drums: "march", seed: 59 },
  frost: { bpm: 96, root: 64, scale: [0, 2, 4, 7, 9], chords: [0, 2, 3, 1], lead: "sine", bass: "triangle", drums: "light", seed: 103 },
  candy: { bpm: 124, root: 65, scale: [0, 2, 4, 5, 7, 9, 11], chords: [0, 3, 4, 5], lead: "square", bass: "triangle", swing: true, drums: "light", seed: 109 },
  volcano: { bpm: 132, root: 52, scale: [0, 1, 3, 5, 7, 8, 10], chords: [0, 1, 5, 6], lead: "sawtooth", bass: "square", drums: "march", seed: 113 },
  abyss: { bpm: 76, root: 53, scale: [0, 2, 3, 5, 7, 8, 10], chords: [0, 5, 2, 6], lead: "sine", bass: "sine", drums: "none", seed: 127 },
  clockwork: { bpm: 120, root: 60, scale: [0, 2, 4, 5, 7, 9, 10], chords: [0, 4, 0, 3], lead: "triangle", bass: "square", drums: "march", seed: 131 },
  neon: { bpm: 136, root: 57, scale: [0, 2, 3, 5, 7, 8, 10], chords: [0, 5, 6, 4], lead: "square", bass: "sawtooth", drums: "march", seed: 137 },
  sky: { bpm: 108, root: 62, scale: [0, 2, 4, 6, 7, 9, 11], chords: [0, 1, 4, 3], lead: "triangle", bass: "triangle", swing: true, drums: "shuffle", seed: 149 },
  gotham: { bpm: 88, root: 55, scale: [0, 2, 3, 5, 7, 8, 11], chords: [0, 5, 3, 4], lead: "sawtooth", bass: "triangle", swing: true, drums: "shuffle", seed: 97 },
};

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

interface Pattern {
  melody: (number | null)[][];
}

function buildPattern(def: TrackDef): Pattern {
  const rand = seeded(def.seed);
  const melody: (number | null)[][] = [];
  let degree = 0;
  for (let bar = 0; bar < def.chords.length; bar++) {
    const notes: (number | null)[] = [];
    for (let step = 0; step < 8; step++) {
      if (step > 0 && rand() < 0.28) {
        notes.push(null);
        continue;
      }
      if (step === 0) degree = def.chords[bar] + (rand() < 0.5 ? 0 : 2);
      else degree += Math.round((rand() - 0.5) * 4);
      degree = Math.max(-2, Math.min(def.scale.length + 4, degree));
      notes.push(degree);
    }
    melody.push(notes);
  }
  return { melody };
}

function degreeToMidi(def: TrackDef, degree: number) {
  const len = def.scale.length;
  const octave = Math.floor(degree / len);
  const idx = ((degree % len) + len) % len;
  return def.root + octave * 12 + def.scale[idx];
}

let current: { name: TrackName; intense: boolean } | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
let nextTime = 0;
let stepIndex = 0;
let pattern: Pattern | null = null;

function scheduleStep(def: TrackDef, intense: boolean, time: number) {
  if (!ctx || !musicBus) return;
  const bars = def.chords.length;
  const bar = Math.floor(stepIndex / 8) % bars;
  const step = stepIndex % 8;
  const startOffset = time - ctx.currentTime;
  const stepDur = 60 / (def.bpm * (intense ? 1.15 : 1)) / 2;

  const note = pattern?.melody[bar][step];
  if (note !== null && note !== undefined) {
    tone({ type: def.lead, freq: midi(degreeToMidi(def, note)), start: startOffset, dur: stepDur * 0.9, vol: def.lead === "square" || def.lead === "sawtooth" ? 0.08 : 0.16, bus: musicBus });
  }
  const chordRoot = degreeToMidi(def, def.chords[bar]) - 24;
  if (step % 2 === 0) {
    const bassNote = step === 4 ? chordRoot + 7 : chordRoot;
    tone({ type: def.bass, freq: midi(bassNote), start: startOffset, dur: stepDur * 1.8, vol: 0.28, bus: musicBus });
  }
  if (step === 0 || step === 4) {
    [0, 2, 4].forEach((d) =>
      tone({ type: "sine", freq: midi(degreeToMidi(def, def.chords[bar] + d) - 12), start: startOffset, dur: stepDur * 3.5, vol: 0.05, attack: 0.05, bus: musicBus }),
    );
  }

  const drums = intense && def.drums === "none" ? "light" : def.drums;
  if (drums !== "none") {
    if (step === 0 || (drums === "march" && step === 4) || (intense && step === 4)) {
      tone({ type: "sine", freq: 110, to: 45, start: startOffset, dur: 0.18, vol: 0.4, bus: musicBus });
    }
    if (drums === "shuffle" ? step % 3 === 2 : step % 2 === 1) {
      noise({ start: startOffset, dur: 0.05, vol: intense ? 0.12 : 0.07, freq: 8000, type: "highpass", bus: musicBus });
    }
    if ((drums === "march" || intense) && (step === 2 || step === 6)) {
      noise({ start: startOffset, dur: 0.1, vol: 0.12, freq: 1800, bus: musicBus });
    }
  }
}

function tick() {
  if (!ctx || !current) return;
  const def = TRACKS[current.name];
  const stepDur = 60 / (def.bpm * (current.intense ? 1.15 : 1)) / 2;
  const swingDur = (i: number) => (def.swing ? stepDur * (i % 2 === 0 ? 1.25 : 0.75) : stepDur);
  // After a stall (interruption, throttled timer) skip ahead instead of bursting old notes.
  if (nextTime < ctx.currentTime - 0.1) nextTime = ctx.currentTime + 0.05;
  while (nextTime < ctx.currentTime + 0.2) {
    scheduleStep(def, current.intense, nextTime);
    nextTime += swingDur(stepIndex);
    stepIndex++;
  }
}

function startScheduler() {
  const c = audio();
  if (!c || !current) return;
  pattern = buildPattern(TRACKS[current.name]);
  stepIndex = 0;
  nextTime = c.currentTime + 0.1;
  timer = setInterval(tick, 50);
}

/** Before the first gesture this only remembers the track; `unlockAudio` starts it. */
export function playMusic(name: TrackName, intense = false) {
  if (current?.name === name && current.intense === intense && (timer || !ctx)) return;
  stopMusic();
  current = { name, intense };
  startScheduler();
}

export function stopMusic() {
  if (timer) clearInterval(timer);
  timer = null;
  current = null;
}

/** Pause audio while the tab is hidden; the next gesture resumes it if the browser refuses. */
export function setAudioSuspended(suspended: boolean) {
  pageHidden = suspended;
  if (suspended) silentEl?.pause();
  if (!ctx) return;
  if (suspended) ctx.suspend().catch(() => {});
  else {
    ctx.resume().catch(() => {});
    nextTime = ctx.currentTime + 0.05;
  }
}
