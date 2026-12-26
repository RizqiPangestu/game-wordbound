import { gameServer } from "../config";

/** WebSocket address of the PvP server (the game server), or null if none is set. */
export function findPvpServer(): Promise<string | null> {
  const url = gameServer();
  return Promise.resolve(url ? url.replace(/^http/, "ws") : null);
}
