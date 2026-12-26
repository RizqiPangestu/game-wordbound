import { isHeroId } from "../heroes";
import type { HeroId } from "../types";
import { MAX_NICKNAME, cleanCode } from "./protocol";

const PROFILE_KEY = "wordbound.pvp.profile.v1";
const SEAT_KEY = "wordbound.pvp.seat.v1";

export interface Profile {
  nickname: string;
  hero: HeroId;
}

/** Nickname and character from last time, so they don't have to be picked again. */
export function loadProfile(): Profile {
  try {
    const raw = JSON.parse(localStorage.getItem(PROFILE_KEY) ?? "{}") as Partial<Profile>;
    return {
      nickname: typeof raw.nickname === "string" ? raw.nickname.slice(0, MAX_NICKNAME) : "",
      hero: isHeroId(raw.hero) ? raw.hero : "pip",
    };
  } catch {
    return { nickname: "", hero: "pip" };
  }
}

export function saveProfile(profile: Profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Private mode or storage disabled: it just won't be remembered.
  }
}

/** The room this tab is playing in. The token proves who we are when we come back. */
export interface SavedSeat {
  code: string;
  token: string;
}

/** Kept per tab, so a reload returns to the match while a second tab can be another player. */
export function loadSeat(): SavedSeat | null {
  try {
    const raw = JSON.parse(sessionStorage.getItem(SEAT_KEY) ?? "null") as SavedSeat | null;
    return raw && typeof raw.code === "string" && typeof raw.token === "string" ? raw : null;
  } catch {
    return null;
  }
}

export function saveSeat(seat: SavedSeat | null) {
  try {
    if (seat) sessionStorage.setItem(SEAT_KEY, JSON.stringify(seat));
    else sessionStorage.removeItem(SEAT_KEY);
  } catch {
    // Without storage a reload leaves the match.
  }
}

/** Room code from an invite link (`/wordbound?room=BCDFG`). */
export function invitedRoom(): string {
  return cleanCode(new URLSearchParams(window.location.search).get("room"));
}

export function inviteLink(code: string) {
  return `${window.location.origin}${window.location.pathname}?room=${code}`;
}

export function forgetInvite() {
  if (window.location.search) window.history.replaceState(null, "", window.location.pathname);
}
