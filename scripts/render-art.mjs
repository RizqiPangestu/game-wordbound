// Renders the 3D models (src/art3d) to the pictures the game shows: public/art/<file>.webp, and lists them in
// src/components/art/rendered.json.
//
//   npm run art                 every model
//   npm run art -- hero enemy/  only the files starting with these
//
// Needs Google Chrome installed (or set ART_BROWSER=chromium after `npx playwright-core install chromium`).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { createServer } from "vite";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const only = process.argv.slice(2);
const PAGES = 4;
/** Portraits are only shown small, so they are saved at half size. */
const PORTRAIT_SIZE = 256;
const manifestPath = join(root, "src/components/art/rendered.json");

// Its own dependency cache, so a running `npm run dev` keeps working while pictures render.
const server = await createServer({ root, cacheDir: "node_modules/.vite-art", logLevel: "error", server: { port: 0, host: "127.0.0.1" } });
await server.listen();
const base = server.resolvedUrls.local[0];
const channel = process.env.ART_BROWSER === "chromium" ? undefined : "chrome";
// SwiftShader draws the same way on every computer, with or without a graphics card.
const browser = await chromium.launch({ channel, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });

try {
  const newPage = async () => {
    const page = await browser.newPage({ deviceScaleFactor: 1, viewport: { width: 1300, height: 800 } });
    page.on("pageerror", (e) => console.error("  page error:", e.message));
    return page;
  };
  const page = await newPage();
  await page.goto(`${base}art.html?capture=list`);
  await page.waitForFunction(() => Array.isArray(window.__artList));
  const list = (await page.evaluate(() => window.__artList)).filter((m) => !only.length || only.some((o) => m.file.startsWith(o)));
  const manifest = JSON.parse(await readFile(manifestPath, "utf8").catch(() => "{}"));
  const queue = [...list];
  const render = async (page) => {
    for (let m = queue.shift(); m; m = queue.shift()) {
      await page.goto(`${base}art.html?capture=${encodeURIComponent(m.file)}`);
      await page.waitForFunction(() => window.__artReady === true, null, { timeout: 60_000 });
      const data = await page.evaluate((size) => {
        const drawn = document.querySelector("canvas");
        if (!size) return drawn.toDataURL("image/webp", 0.92);
        const small = Object.assign(document.createElement("canvas"), { width: size, height: size });
        const ctx = small.getContext("2d");
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(drawn, 0, 0, size, size);
        return small.toDataURL("image/webp", 0.92);
      }, m.kind === "portrait" ? PORTRAIT_SIZE : 0);
      const out = join(root, "public/art", `${m.file}.webp`);
      await mkdir(dirname(out), { recursive: true });
      await writeFile(out, Buffer.from(data.split(",")[1], "base64"));
      manifest[m.file] = { shadow: m.shadow, floating: m.floating };
      console.log(`  ${m.file}.webp`);
    }
  };
  // A few pages side by side: drawing is slow without a graphics card.
  await Promise.all([page, ...(await Promise.all(Array.from({ length: Math.min(PAGES, list.length) - 1 }, newPage)))].map(render));
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  await writeFile(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
  console.log(`${list.length} picture(s) rendered.`);
} finally {
  await browser.close();
  await server.close();
}
