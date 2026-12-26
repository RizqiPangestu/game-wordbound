import { gameServer } from "./config";
import { parseRun } from "./save";
import type { RunState } from "./types";

/**
 * The browser side of accounts. The adventure lives in the account (a Google Sheet behind the game server's
 * `/wordbound/account`); this device only keeps the username and a login token.
 */

const SESSION_KEY = "wordbound.account.v1";
/** Changes are sent this long after the last one, so a burst of changes is one save. */
const SAVE_DELAY_MS = 1200;
const RETRY_MS = 8000;

export interface Session {
  username: string;
  token: string;
}

/** Server errors, plus "network" when the server can't be reached at all (or no server is set). */
export type AccountError = "invalid" | "taken" | "badLogin" | "badSession" | "unavailable" | "network";

export type Result<T> = ({ ok: true } & T) | { ok: false; error: AccountError };

export const USERNAME_RULE = /^[a-z][a-z0-9_]{2,15}$/;

/** Mirrors the game server's rules, to explain a problem before sending. */
export function passwordProblem(password: string): "length" | "start" | null {
  if (password.length < 4 || password.length > 64) return "length";
  if (/^[=+\-@]/.test(password)) return "start";
  return null;
}

export function loadSession(): Session | null {
  try {
    const raw = JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null") as Partial<Session> | null;
    return raw && typeof raw.username === "string" && typeof raw.token === "string" ? { username: raw.username, token: raw.token } : null;
  } catch {
    return null;
  }
}

export function storeSession(session: Session | null) {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch {
    // Private mode: the login lasts until the tab closes.
  }
}

async function call<T>(body: Record<string, unknown>, keepalive = false): Promise<Result<T>> {
  const server = gameServer();
  if (!server) return { ok: false, error: "network" };
  try {
    const res = await fetch(`${server}/wordbound/account`, {
      method: "POST",
      // The server is on another address. As text/plain the browser sends it straight away, without asking the
      // server first (a CORS preflight), which also lets the last save go out as the page closes.
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(body),
      keepalive,
    });
    const json = (await res.json().catch(() => null)) as (T & { error?: AccountError }) | null;
    if (!json) return { ok: false, error: "network" };
    if (!res.ok || json.error) return { ok: false, error: json.error ?? "unavailable" };
    return { ok: true, ...json };
  } catch {
    return { ok: false, error: "network" };
  }
}

/** A run from the account, checked (every account is on save version 7). */
function withRun<T extends { data: unknown }>(result: Result<T>): Result<{ session?: Session; run: RunState }> {
  if (!result.ok) return result;
  const run = parseRun(result.data);
  return run ? { ok: true, run } : { ok: false, error: "unavailable" };
}

/** Whether accounts work here: false on a copy of the site without the server, or before the sheet is set up. */
export async function accountsAvailable(): Promise<boolean> {
  return (await call({ action: "status" })).ok;
}

export async function register(username: string, password: string, run: RunState): Promise<Result<{ session: Session }>> {
  const result = await call<Session>({ action: "register", username, password, data: run });
  return result.ok ? { ok: true, session: { username: result.username, token: result.token } } : result;
}

export async function login(username: string, password: string): Promise<Result<{ session: Session; run: RunState }>> {
  const result = await call<Session & { data: unknown }>({ action: "login", username: username.trim().toLowerCase(), password });
  const checked = withRun(result);
  if (!checked.ok || !result.ok) return checked as Result<never>;
  return { ok: true, run: checked.run, session: { username: result.username, token: result.token } };
}

export async function loadAccount(session: Session): Promise<Result<{ run: RunState }>> {
  return withRun(await call<{ data: unknown }>({ action: "load", ...session }));
}

export type SaveStatus = "saved" | "saving" | "error";

/**
 * Sends the adventure to the account a moment after it changes. One save at a time, always the newest run.
 * A failed save is tried again by itself.
 */
export function createSaver(session: Session, onStatus: (status: SaveStatus, error?: AccountError) => void) {
  let pending: RunState | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let running: Promise<void> | null = null;

  const send = async () => {
    timer = null;
    if (running || !pending) return;
    const run = pending;
    pending = null;
    onStatus("saving");
    running = call({ action: "save", ...session, data: run }).then((result) => {
      running = null;
      if (result.ok) {
        if (pending) void send();
        else onStatus("saved");
      } else {
        // Keep the newest run and try again.
        pending = pending ?? run;
        onStatus("error", result.error);
        if (result.error !== "badSession") timer = setTimeout(send, RETRY_MS);
      }
    });
  };

  return {
    queue(run: RunState) {
      pending = run;
      onStatus("saving");
      if (timer) clearTimeout(timer);
      timer = setTimeout(send, SAVE_DELAY_MS);
    },
    /** Saves now and waits for it, e.g. before PvP reads the account. */
    async flush() {
      if (timer) clearTimeout(timer);
      if (running) await running;
      if (pending) await send();
      if (running) await running;
    },
    /** The page is closing: send what's left in a request that outlives the page. */
    flushOnExit() {
      if (!pending) return;
      if (timer) clearTimeout(timer);
      void call({ action: "save", ...session, data: pending }, true);
      pending = null;
    },
    get dirty() {
      return !!pending || !!running;
    },
    stop() {
      if (timer) clearTimeout(timer);
      pending = null;
    },
  };
}

export type Saver = ReturnType<typeof createSaver>;
