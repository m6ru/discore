/**
 * Renders the app icon (a small scorecard table on forest; the phone writes
 * discTable under it) to the PNGs browsers and phones ask for, and the share image chat apps show
 * for a link (app/opengraph-image.png). Run after changing the design:
 *
 *   npx tsx scripts/generate-icons.ts
 *
 * Needs the Playwright Chromium (`npx playwright install chromium`) and a
 * network connection for the Space Grotesk font.
 */
import { chromium } from "@playwright/test";

const FOREST = "#1d3a2c";

type IconFile = {
  path: string;
  size: number;
  /** Corner radius as a share of the size; phones round the corners themselves. */
  radius: number;
  /** How big the mark is; maskable icons keep it inside Android's safe circle. */
  markScale: number;
};

const FILES: IconFile[] = [
  { path: "app/icon.png", size: 64, radius: 0.22, markScale: 1 },
  { path: "app/apple-icon.png", size: 180, radius: 0, markScale: 1 },
  { path: "public/icons/icon-192.png", size: 192, radius: 0, markScale: 1 },
  { path: "public/icons/icon-512.png", size: 512, radius: 0, markScale: 1 },
  { path: "public/icons/maskable-512.png", size: 512, radius: 0, markScale: 0.78 },
];

/**
 * Two players × three holes in the scorecard's tall cells: par, birdie, par /
 * par, par, double (owner, 2026-12-08: "2e"). The same table fills in on the splash.
 */
const TABLE_CELLS = ["#fafaf6", "#c9e36a", "#fafaf6", "#fafaf6", "#fafaf6", "#d4b496"];

function iconHtml({ size, radius, markScale }: IconFile): string {
  const u = (size / 120) * markScale; // the canvas design is drawn at 120 px
  return `<!doctype html><html><head>
<style>
html,body{margin:0;background:transparent}
.icon{width:${size}px;height:${size}px;border-radius:${radius * size}px;background:${FOREST};
  display:flex;align-items:center;justify-content:center;overflow:hidden}
.table{display:grid;grid-template-columns:repeat(3,${20 * u}px);gap:${6 * u}px}
.table span{height:${30 * u}px;border-radius:${3 * u}px}
</style></head><body>
<div class="icon"><div class="table">${TABLE_CELLS.map((c) => `<span style="background:${c}"></span>`).join("")}</div></div></body></html>`;
}

/** 1200 × 630: the wordmark and the icon's table, with the tagline. */
function shareImageHtml(): string {
  return `<!doctype html><html><head>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&family=Manrope:wght@500&display=block">
<style>
html,body{margin:0}
.card{width:1200px;height:630px;background:${FOREST};color:#fafaf6;box-sizing:border-box;padding:0 104px;
  display:flex;flex-direction:column;justify-content:center}
.word{font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:132px;letter-spacing:-.03em;line-height:1}
.cells{display:grid;grid-template-columns:repeat(3,40px);gap:12px;margin-top:40px}
.cells span{height:60px;border-radius:6px}
.line{font-family:Manrope,sans-serif;font-weight:500;font-size:44px;line-height:1.3;margin-top:48px;color:rgba(250,250,246,.82)}
</style></head><body>
<div class="card"><div class="word">discTable</div>
<div class="cells">${TABLE_CELLS.map((c) => `<span style="background:${c}"></span>`).join("")}</div>
<div class="line">The disc golf scorecard.</div></div></body></html>`;
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const file of FILES) {
    await page.setViewportSize({ width: file.size, height: file.size });
    await page.setContent(iconHtml(file), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.locator(".icon").screenshot({ path: file.path, omitBackground: true });
    console.log(`wrote ${file.path} (${file.size}px)`);
  }
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(shareImageHtml(), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.locator(".card").screenshot({ path: "app/opengraph-image.png" });
  console.log("wrote app/opengraph-image.png (1200 × 630)");
  await browser.close();
}

void main();
