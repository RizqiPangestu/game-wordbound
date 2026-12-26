# Wordbound

A turn-based spelling RPG in the browser. Spell words from a letter board to fight across 15 lands; the longer the
word, the bigger the hit. Play the adventure with an account, or duel a friend online.

Built with Vite, React, TypeScript and Tailwind. The art is 3D made in code with React Three Fiber: the globe and
the title scene are live, and so are the fighters that have a 3D model; battle backgrounds, and characters everywhere
else, are pictures rendered from the same models.

Accounts and duels go through the game server, [game-room-server](https://github.com/RizqiPangestu/game-room-server)
(Go). The fights themselves run in the browser.

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
```

For accounts and duels, also run the game server (in game-room-server, `go run ./cmd/server`). In development the
game finds it on port 8787 of the same host by itself, so a phone on the same network works too. Without it the title
screen says accounts aren't available.

## Settings

Read at build time from the environment, or from a `.env` / `.env.local` file (both git-ignored):

| Variable | Default | What |
| -------- | ------- | ---- |
| `GAME_SERVER_URL` | dev: `http://<host>:8787`; build: none | The game server, e.g. `https://game-room-server.onrender.com`. Fixed into the build. It is only an address: no secrets go in the game. |
| `BASE_PATH` | `/` | The path the site is served under, e.g. `/wordbound/`. |

## Scripts

| Command | What |
| ------- | ---- |
| `npm run dev` | Development server |
| `npm run build` | Type check, then build into `dist/` |
| `npm run preview` | Serve the built `dist/` |
| `npm run typecheck` / `npm run lint` | Checks; run both before committing |
| `npm run art` | Render the 3D models to pictures (needs Google Chrome). See [3D art](docs/wordbound-3d-art.md). |

The art studio, http://localhost:5173/art.html while `npm run dev` runs, shows every model next to its old drawing
and lets you turn it around.

## Deploy on Render

1. Push this repository to GitHub.
2. In the Render dashboard, choose **New → Blueprint** and pick the repository. `render.yaml` creates a free static
   site.
3. Fill in `GAME_SERVER_URL` with the game server's address.
4. On the game server, add this site's address (e.g. `https://wordbound.onrender.com`) to `ALLOWED_ORIGINS`.

The game server sleeps on Render's free plan after 15 quiet minutes, so the first visit after that waits up to a
minute before accounts and duels are ready. The static site itself doesn't sleep.

## Docs

Start with [docs/wordbound-game.md](docs/wordbound-game.md): how the game works, where the code is, and a guide for
each kind of change (difficulty, enemies, letters, pets, progression, art, languages, duels, accounts).

## Licenses

The English word list is ENABLE (public domain). The Indonesian word list is LGPL-3.0; see
`public/words-id.LICENSE.txt`.
