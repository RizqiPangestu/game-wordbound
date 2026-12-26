/** A file in `public/`, under the base path the site is built for ("/" unless BASE_PATH is set). */
export function publicAsset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

/**
 * The game server (accounts and duels), e.g. "https://game-room-server.onrender.com", without a trailing slash.
 * Set with GAME_SERVER_URL when building. In development it defaults to port 8787 on this computer, which is where
 * `go run ./cmd/server` listens in the game-room-server repo. Null: no server, so no accounts and no duels.
 */
export function gameServer(): string | null {
  const url = __GAME_SERVER_URL__.replace(/\/$/, "");
  if (url) return url;
  return import.meta.env.DEV ? `http://${window.location.hostname}:8787` : null;
}
