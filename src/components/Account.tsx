import { useState, type FormEvent } from "react";
import { USERNAME_RULE, login, passwordProblem, register, type AccountError, type Session } from "../lib/account";
import { HEROES } from "../lib/heroes";
import { LANGS, setLang, t, type TextKey } from "../lib/i18n";
import { newRun } from "../lib/save";
import type { HeroId, Lang, RunState } from "../lib/types";
import { HeroPicker } from "./HeroPicker";
import { Modal, SoundToggles, clickSfx } from "./ui";

/** Log in and sign up. The adventure is saved in the account, so a player needs one before playing. */

const ERROR_TEXT: Record<AccountError, TextKey> = {
  invalid: "That username or password isn't allowed.",
  taken: "That username is taken. Try another one.",
  badLogin: "Wrong username or password.",
  badSession: "Your login has expired. Please log in again.",
  unavailable: "Accounts aren't available right now. Try again later.",
  network: "Couldn't reach the server. Check your connection and try again.",
};

export function accountErrorText(error: AccountError) {
  return t(ERROR_TEXT[error]);
}

const inputClass =
  "w-full rounded-xl border-[3px] border-[#2b1d14] bg-white px-3 py-2 text-base font-bold text-[#2b1d14] placeholder:font-normal placeholder:opacity-50";

/** A labelled input. The hint sits outside the label, so screen readers read it as a description, not as the name. */
function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex flex-col gap-1 text-sm font-black">
        {label}
        {children}
      </label>
      {hint && <span className="text-xs font-bold opacity-60" aria-live="polite">{hint}</span>}
    </div>
  );
}

export function LoginModal({ onDone, onClose }: { onDone: (session: Session, run: RunState) => void; onClose: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AccountError | null>(null);
  const [forgot, setForgot] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || !username.trim() || !password) return;
    clickSfx();
    setBusy(true);
    setError(null);
    const result = await login(username, password);
    setBusy(false);
    if (result.ok) onDone(result.session, result.run);
    else setError(result.error);
  };

  return (
    <Modal onClose={onClose}>
      <h2 className="pr-10 text-2xl font-black">{t("Log in")}</h2>
      <form className="mt-3 flex flex-col gap-3" onSubmit={submit}>
        <Field label={t("Username")}>
          <input className={inputClass} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" autoCapitalize="none" spellCheck={false} required />
        </Field>
        <Field label={t("Password")}>
          <input className={inputClass} type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        </Field>
        {error && <p role="alert" className="rounded-lg bg-red-100 p-2 text-sm font-bold text-red-800">{accountErrorText(error)}</p>}
        <button type="submit" className="wb-btn wb-btn-primary py-3 text-lg" disabled={busy || !username.trim() || !password}>
          {busy ? t("Logging in…") : t("Log in")}
        </button>
        <button type="button" className="text-sm font-bold underline opacity-80" onClick={() => { clickSfx(); setForgot(true); }}>
          {t("Forgot password?")}
        </button>
      </form>
      {forgot && (
        <Modal onClose={() => setForgot(false)}>
          <h2 className="pr-10 text-xl font-black">{t("Forgot password?")}</h2>
          <p className="mt-2 text-sm">{t("Contact developer to get password")}</p>
          <button type="button" className="wb-btn wb-btn-primary mt-4 w-full" onClick={() => { clickSfx(); setForgot(false); }}>{t("Got it")}</button>
        </Modal>
      )}
    </Modal>
  );
}

/**
 * A new account: name, password, then the language and character of its adventure. Both stay for good.
 */
export function SignupScreen({
  deviceLang,
  onDone,
  onBack,
}: {
  deviceLang: Lang;
  onDone: (session: Session, run: RunState) => void;
  onBack: () => void;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [lang, pickLang] = useState<Lang>(deviceLang);
  const [hero, setHero] = useState<HeroId>("pip");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<AccountError | null>(null);

  const name = username.trim().toLowerCase();
  const nameOk = USERNAME_RULE.test(name);
  const problem = password ? passwordProblem(password) : null;
  const ready = nameOk && password && !problem && password === confirm && !busy;

  /** The form switches to the language picked, so the player can read what comes next. */
  const chooseLang = (next: Lang) => {
    clickSfx();
    setLang(next);
    pickLang(next);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    clickSfx();
    setBusy(true);
    setError(null);
    const run = newRun(lang, hero);
    const result = await register(name, password, run);
    setBusy(false);
    if (result.ok) onDone(result.session, run);
    else setError(result.error);
  };

  return (
    <form className="mx-auto flex w-full max-w-xl flex-col gap-3 px-3 pb-8 pt-3" onSubmit={submit}>
      <div className="flex items-center justify-between">
        <button type="button" className="wb-btn wb-btn-ghost !px-3 !py-2 text-sm" onClick={() => { clickSfx(); onBack(); }}>{t("Back")}</button>
        <SoundToggles />
      </div>
      <h2 className="wb-display text-center text-3xl text-amber-300">{t("Create your account")}</h2>
      <p className="text-center text-sm opacity-85">{t("Your adventure is saved to your account, so you can carry on from any device.")}</p>

      <div className="wb-panel flex flex-col gap-3 p-3">
        <Field label={t("Username")} hint={t("3–16 letters, numbers or _, starting with a letter.")}>
          <input className={inputClass} value={username} onChange={(e) => setUsername(e.target.value)} maxLength={16} autoComplete="username" autoCapitalize="none" spellCheck={false} />
        </Field>
        <Field label={t("Password")} hint={problem === "start" ? t("A password can't start with = + - or @.") : t("At least 4 characters.")}>
          <input className={inputClass} type="password" value={password} onChange={(e) => setPassword(e.target.value)} maxLength={64} autoComplete="new-password" />
        </Field>
        <Field label={t("Repeat password")} hint={confirm && confirm !== password ? t("The passwords don't match.") : undefined}>
          <input className={inputClass} type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} maxLength={64} autoComplete="new-password" />
        </Field>
        <p className="rounded-lg bg-amber-100 p-2 text-xs font-bold text-amber-900">
          {t("Passwords are kept as plain text, and the developer can read them. Don't use a password you use anywhere else.")}
        </p>
      </div>

      <div className="wb-panel p-3">
        <h3 className="font-black">Language / Bahasa</h3>
        <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Language / Bahasa">
          {LANGS.map((l) => (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={lang === l.id}
              lang={l.id}
              className={`rounded-xl border-[3px] p-2 text-left ${lang === l.id ? "border-[#2b1d14] bg-amber-200" : "border-[#2b1d14]/25 bg-black/5"}`}
              onClick={() => chooseLang(l.id)}
            >
              <span className="block text-sm font-black">{l.name}</span>
              <span className="block text-[0.7rem] opacity-70">{l.note}</span>
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs opacity-70">{t("The language and character stay with this account for the whole adventure.")}</p>
      </div>
      <HeroPicker picked={hero} onPick={setHero} />

      {error && <p role="alert" className="rounded-xl bg-red-100 p-3 text-center text-sm font-bold text-red-800">{accountErrorText(error)}</p>}
      <button type="submit" className="wb-btn wb-btn-primary py-3 text-lg" disabled={!ready}>
        {busy ? t("Creating account…") : t("Create account and play as {name}", { name: HEROES[hero].name })}
      </button>
    </form>
  );
}
