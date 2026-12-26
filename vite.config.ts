import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

/**
 * Build settings, read from the environment or a .env / .env.local file:
 * - GAME_SERVER_URL: the game server for accounts and duels, e.g. https://game-room-server.onrender.com.
 *   Only this value reaches the browser; nothing else from the environment does.
 * - BASE_PATH: the path the site is served under, e.g. /wordbound/ (default /).
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    base: env.BASE_PATH || "/",
    plugins: [react(), tailwindcss()],
    define: {
      __GAME_SERVER_URL__: JSON.stringify(env.GAME_SERVER_URL?.trim() ?? ""),
    },
    server: { host: true, port: 5173 },
  };
});
