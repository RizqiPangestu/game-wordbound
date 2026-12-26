// Serves the built game (dist/) on Render, or anywhere else that runs Node: npm run build && npm start
// It only hands out files; accounts and duels are on the game server (GAME_SERVER_URL).
import { readFile, readdir } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const port = Number(process.env.PORT) || 10000;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
};

/** Built files have a hash in their name and never change; pictures and word lists may, so browsers ask again after a day. */
const cacheFor = (url) => (url.startsWith("/assets/") ? "public, max-age=31536000, immutable" : url.endsWith(".html") ? "no-cache" : "public, max-age=86400");

// The whole game is a few megabytes: keep it in memory, already compressed. Only these files can ever be asked for.
const files = new Map();
const entries = await readdir(root, { recursive: true, withFileTypes: true }).catch(() => {
  console.error("No dist folder: run `npm run build` first.");
  process.exit(1);
});
for (const entry of entries) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  const url = `/${relative(root, path).split(sep).join("/")}`;
  const type = TYPES[extname(path)] ?? "application/octet-stream";
  const body = await readFile(path);
  files.set(url, {
    body,
    gzip: type.startsWith("text/") ? gzipSync(body) : null,
    headers: { "content-type": type, "cache-control": cacheFor(url), "x-content-type-options": "nosniff", vary: "accept-encoding" },
  });
}

const server = createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { allow: "GET, HEAD" }).end();
    return;
  }
  const path = req.url.split("?")[0];
  const file = files.get(path === "/" ? "/index.html" : path);
  if (!file) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Not found");
    return;
  }
  const zip = file.gzip && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "");
  const body = zip ? file.gzip : file.body;
  res.writeHead(200, { ...file.headers, "content-length": body.length, ...(zip && { "content-encoding": "gzip" }) });
  res.end(req.method === "HEAD" ? undefined : body);
});
server.listen(port, "0.0.0.0", () => console.log(`Wordbound on port ${port}, ${files.size} files`));
// Render sends SIGTERM when a new version takes over.
process.on("SIGTERM", () => {
  server.close(() => process.exit(0));
  server.closeIdleConnections();
});
