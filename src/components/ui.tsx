import { Component, createContext, useContext, type ReactNode } from "react";
import { playSfx } from "../lib/audio";
import { t, type TextKey } from "../lib/i18n";
import type { Settings } from "../lib/save";
import { Icon, type IconName } from "./art/Icons";

interface SoundCtx {
  settings: Settings;
  toggle: (key: keyof Settings) => void;
}

export const SoundContext = createContext<SoundCtx>({
  settings: { sfx: true, music: true },
  toggle: () => {},
});

export function SoundToggles() {
  const { settings, toggle } = useContext(SoundContext);
  return (
    <div className="flex gap-1.5">
      <ToggleButton on={settings.music} icon="music" label="Music" onClick={() => toggle("music")} />
      <ToggleButton on={settings.sfx} icon="sound" label="Sound effects" onClick={() => toggle("sfx")} />
    </div>
  );
}

function ToggleButton({ on, icon, label, onClick }: { on: boolean; icon: IconName; label: TextKey; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={`${t(label)}: ${on ? t("on") : t("off")}`}
      title={`${t(label)}: ${on ? t("on") : t("off")}`}
      className="wb-btn wb-btn-ghost relative !p-2"
    >
      <Icon name={icon} className="h-5 w-5" />
      {!on && <span className="absolute left-1/2 top-1/2 h-[3px] w-7 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded bg-red-400" />}
    </button>
  );
}

export function HpBar({ hp, max, color = "#5bd46b" }: { hp: number; max: number; color?: string }) {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100));
  const fill = pct < 25 ? "#ef4444" : pct < 50 ? "#f59e0b" : color;
  return (
    <div className="wb-hp" role="meter" aria-valuemin={0} aria-valuemax={max} aria-valuenow={hp}>
      <span style={{ width: `${pct}%`, background: fill }} />
    </div>
  );
}

export function Chip({ color, icon, children, title }: { color: string; icon?: IconName; children: ReactNode; title?: string }) {
  return (
    <span
      title={title}
      className="inline-flex items-center gap-1 rounded-full border-2 border-[#2b1d14] px-1.5 py-[1px] text-[0.68rem] font-extrabold leading-tight text-white"
      style={{ background: color }}
    >
      {icon && <Icon name={icon} className="h-3 w-3" />}
      {children}
    </span>
  );
}

/** Text with **bold** parts. */
export function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

/** Dialog. With `onClose` it gets a close (×) button in the top corner and closes on a backdrop tap. */
export function Modal({ children, onClose, wide = false }: { children: ReactNode; onClose?: () => void; wide?: boolean }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal
    >
      <div
        className={`wb-panel wb-pop relative max-h-[88dvh] w-full overflow-y-auto p-5 ${wide ? "max-w-lg" : "max-w-sm"}`}
        onClick={(e) => e.stopPropagation()}
      >
        {onClose && (
          <div className="sticky top-0 z-10 -mb-9 -mr-2 -mt-2 flex justify-end">
            <button
              type="button"
              onClick={() => {
                clickSfx();
                onClose();
              }}
              aria-label={t("Close")}
              title={t("Close")}
              className="grid h-9 w-9 place-items-center rounded-full border-[3px] border-[#2b1d14] bg-[#fff6dc] text-[#2b1d14] shadow-[0_3px_0_#2b1d14] active:translate-y-[2px] active:shadow-[0_1px_0_#2b1d14]"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export function clickSfx() {
  playSfx("click");
}

/**
 * Shows nothing (or `fallback`) when its children throw, e.g. when a lazy 3D scene fails to download after a
 * redeploy or WebGL is missing, so the rest of the screen keeps working.
 */
export class Quiet extends Component<{ children: ReactNode; fallback?: ReactNode; onError?: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
