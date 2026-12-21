// Builds the shared marketing images from the authentic 0.12.2 captures in src/assets/app (no mock-ups, no retouching of the UI):
//   public/og-en.png, public/og-it.png            Open Graph / social preview, 1200 x 630
//   ../docs/assets/readme/*.png                    README banner, overview and platform composites (English only)
//   public/social/*.png                            reusable social cards (English): wide, square, portrait
// Run from website/ after `node scripts/build-app-shots.mjs`:  node scripts/make-og.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const FONT = "Segoe UI Variable Display, Segoe UI, Inter, Arial, sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/'/g, "&#39;");
const app = (lang, n) => `src/assets/app/${lang}/${n}.webp`;
const logo = await sharp("src/assets/logo.png").resize(72).png().toBuffer();

const bg = (W, H, glowX = 0.7) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="a" cx="${glowX}" cy="0" r="0.9"><stop offset="0" stop-color="#1b3556" stop-opacity="0.75"/><stop offset="0.55" stop-color="#0c1220" stop-opacity="0.6"/><stop offset="1" stop-color="#07080b" stop-opacity="0"/></radialGradient>
    <radialGradient id="b" cx="1" cy="1" r="0.7"><stop offset="0" stop-color="#3a2a78" stop-opacity="0.45"/><stop offset="1" stop-color="#07080b" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="#050407"/><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" fill="url(#b)"/></svg>`);

/** Soft shadow under a transparent capture. */
async function withShadow(file, width, { blur = 22, dy = 18, opacity = 0.55 } = {}) {
  const img = await sharp(file).resize({ width, kernel: "lanczos3" }).png().toBuffer();
  const m = await sharp(img).metadata();
  const pad = blur * 3;
  const alpha = await sharp(img).extractChannel(3).toBuffer();
  const shadow = await sharp({ create: { width: m.width, height: m.height, channels: 3, background: "#000" } })
    .joinChannel(alpha).png().toBuffer();
  const sh = await sharp(shadow).extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .blur(blur).ensureAlpha().linear([1, 1, 1, opacity], [0, 0, 0, 0]).png().toBuffer();
  const out = await sharp({ create: { width: m.width + 2 * pad, height: m.height + 2 * pad, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: sh, left: 0, top: dy }, { input: img, left: pad, top: pad }]).png().toBuffer();
  return { buf: out, pad, w: m.width, h: m.height };
}
const text = (W, H, items) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${items.map((t) =>
  `<text x="${t.x}" y="${t.y}" ${t.anchor ? `text-anchor="${t.anchor}"` : ""} font-family="${FONT}" font-size="${t.size}" font-weight="${t.weight ?? 400}" fill="${t.fill ?? "#f3f6fb"}" ${t.spacing ? `letter-spacing="${t.spacing}"` : ""}>${esc(t.text)}</text>`).join("")}</svg>`);
const roundMask = (w, h, r) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" fill="#fff"/></svg>`);
async function rounded(file, width, r = 30) {
  const img = await sharp(file).resize({ width, kernel: "lanczos3" }).ensureAlpha().png().toBuffer();
  const m = await sharp(img).metadata();
  return { buf: await sharp(img).composite([{ input: roundMask(m.width, m.height, r), blend: "dest-in" }]).png().toBuffer(), w: m.width, h: m.height };
}
/** Placed layer, cropped to the canvas (sharp cannot composite outside it). Canvas size defaults to the module-level CANVAS. */
let CANVAS = [1600, 900];
const place = async (base, file, width, x, y, opts) => {
  const s = await withShadow(file, width, opts);
  let left = Math.round(x - s.pad), top = Math.round(y - s.pad);
  const m = await sharp(s.buf).metadata();
  const cx = Math.max(0, -left), cy = Math.max(0, -top);
  const cw = Math.min(m.width - cx, CANVAS[0] - Math.max(left, 0)), ch = Math.min(m.height - cy, CANVAS[1] - Math.max(top, 0));
  const buf = await sharp(s.buf).extract({ left: cx, top: cy, width: cw, height: ch }).png().toBuffer();
  return { input: buf, left: Math.max(left, 0), top: Math.max(top, 0) };
};

mkdirSync("public/social", { recursive: true });
mkdirSync("../docs/assets/readme", { recursive: true });

// ---------- Open Graph, both languages (the panel is the page language's capture) ----------
const og = {
  en: { l1: "A Dynamic Island", l2: "for Windows 11.", sub: "Voice, music, files, agents and monitoring. Free." },
  it: { l1: "Una Dynamic Island", l2: "per Windows 11.", sub: "Voce, musica, file, agenti e monitoraggio. Gratis." },
};
for (const [lang, c] of Object.entries(og)) {
  const W = 1200, H = 630; CANVAS = [W, H];
  const panel = await place(null, app(lang, "homeTall"), 560, 590, 0);
  await sharp(bg(W, H, 0.78)).composite([
    { input: logo, left: 72, top: 70 },
    panel,
    { input: text(W, H, [
      { x: 160, y: 118, size: 38, weight: 700, text: "Dynamic" },
      { x: 72, y: 300, size: 66, weight: 760, text: c.l1, spacing: -2 },
      { x: 72, y: 376, size: 66, weight: 760, text: c.l2, fill: "#7cc8ff", spacing: -2 },
      { x: 72, y: 450, size: 25, text: c.sub, fill: "#9aa5b5" },
      { x: 72, y: 560, size: 20, weight: 600, text: "justkoal.github.io/Dynamic-releases", fill: "#6b7686" },
    ]) },
  ]).png({ compressionLevel: 9 }).toFile(`public/og-${lang}.png`);
  console.log(`public/og-${lang}.png`);
}

// ---------- README banner (English), 1600 x 640 ----------
{
  const W = 1600, H = 640; CANVAS = [W, H];
  const panel = await place(null, app("en", "homeTall"), 690, 780, 0, { blur: 28, dy: 26, opacity: 0.6 });
  const pill = await withShadow(app("en", "compact"), 192, { blur: 10, dy: 8 });
  await sharp(bg(W, H, 0.72)).composite([
    { input: logo, left: 96, top: 92 },
    panel,
    { input: text(W, H, [
      { x: 188, y: 142, size: 40, weight: 700, text: "Dynamic" },
      { x: 96, y: 300, size: 78, weight: 780, text: "A Dynamic Island", spacing: -2.5 },
      { x: 96, y: 386, size: 78, weight: 780, text: "for Windows 11.", fill: "#7cc8ff", spacing: -2.5 },
      { x: 96, y: 460, size: 28, text: "Voice, music, files, coding agents and PC monitoring", fill: "#9aa5b5" },
      { x: 96, y: 498, size: 28, text: "in one small island. Free. Companion for Android.", fill: "#9aa5b5" },
    ]) },
  ]).png({ compressionLevel: 9 }).toFile("../docs/assets/readme/banner.png");
  void pill;
  console.log("../docs/assets/readme/banner.png");
}

// ---------- Overview collage (English), 1600 x 820 ----------
{
  const W = 1600, H = 820; CANVAS = [W, H];
  const items = [["wide_home", "Home"], ["pcSummary", "Monitor"], ["audioCenter", "Music and audio"], ["agentsSessions", "Coding agents"], ["messagesTg", "Messages"], ["tempoMany", "Timers and calendar"]];
  const pw = 480, gx = 40, x0 = (W - (3 * pw + 2 * gx)) / 2, ph = Math.round(pw * 460 / 824), pitch = ph + 92;
  const layers = [];
  for (let i = 0; i < items.length; i++) {
    const col = i % 3, row = (i / 3) | 0;
    layers.push(await place(null, app("en", items[i][0]), pw, x0 + col * (pw + gx), 120 + row * pitch, { blur: 16, dy: 12, opacity: 0.55 }));
  }
  const labels = items.map((it, i) => ({ x: x0 + (i % 3) * (pw + gx) + pw / 2, y: 120 + ((i / 3) | 0) * pitch + ph + 42, anchor: "middle", size: 22, weight: 600, text: it[1], fill: "#b8c0cd" }));
  await sharp(bg(W, H, 0.5)).composite([
    ...layers,
    { input: text(W, H, [{ x: W / 2, y: 68, anchor: "middle", size: 34, weight: 700, text: "The real Dynamic 0.12.2 interface, in the OLED theme", spacing: -0.5 }, ...labels]) },
  ]).png({ compressionLevel: 9 }).toFile("../docs/assets/readme/overview.png");
  console.log("../docs/assets/readme/overview.png");
}

// ---------- Three ways in (English), 1600 x 800 ----------
{
  const W = 1600, H = 800; CANVAS = [W, H];
  const win = await place(null, app("en", "pcSummary"), 800, 60, 150, { blur: 20, dy: 16 });
  const a = await rounded("src/assets/shots/v112-android-en-dark.webp", 230, 28);
  // Companion Web: the PC status and gauges area of the dashboard (English content only), cropped from the real capture.
  const webFile = "src/assets/shots/v112-companion-gaming-en.webp";
  const wm = await sharp(webFile).metadata();
  const crop = await sharp(webFile).extract({ left: 0, top: Math.round(wm.height * 0.07), width: wm.width, height: Math.round(wm.height * 0.292) }).resize({ width: 300, kernel: "lanczos3" }).ensureAlpha().png().toBuffer();
  const wcm = await sharp(crop).metadata();
  const webCard = await sharp(crop).composite([{ input: roundMask(wcm.width, wcm.height, 20), blend: "dest-in" }]).png().toBuffer();
  const ly = 712;
  await sharp(bg(W, H, 0.4)).composite([
    win,
    { input: a.buf, left: 930, top: 140 },
    { input: webCard, left: 1240, top: 200 },
    { input: text(W, H, [
      { x: 60, y: 78, size: 34, weight: 700, text: "One product, three ways to use it", spacing: -0.5 },
      { x: 460, y: ly, anchor: "middle", size: 26, weight: 700, text: "Windows app" },
      { x: 460, y: ly + 34, anchor: "middle", size: 20, text: "The complete product · Windows 11 x64", fill: "#9aa5b5" },
      { x: 1045, y: ly, anchor: "middle", size: 26, weight: 700, text: "Companion for Android" },
      { x: 1045, y: ly + 34, anchor: "middle", size: 20, text: "Free APK · Android 10+", fill: "#9aa5b5" },
      { x: 1390, y: ly, anchor: "middle", size: 26, weight: 700, text: "Companion Web" },
      { x: 1390, y: ly + 34, anchor: "middle", size: 20, text: "No install · any browser", fill: "#9aa5b5" },
    ]) },
  ]).png({ compressionLevel: 9 }).toFile("../docs/assets/readme/platforms.png");
  console.log("../docs/assets/readme/platforms.png");
}

// ---------- Reusable social cards (English) ----------
{
  // wide 1600 x 900, square 1080 x 1080, portrait 1080 x 1350
  const specs = [
    ["social-wide", 1600, 900, 760, 0.7, [{ x: 100, y: 430, size: 84, weight: 780, text: "A Dynamic Island", spacing: -2.5 }, { x: 100, y: 524, size: 84, weight: 780, text: "for Windows 11.", fill: "#7cc8ff", spacing: -2.5 }, { x: 100, y: 610, size: 30, text: "Free · Companion for Android and the web", fill: "#9aa5b5" }], 880],
    ["social-square", 1080, 1080, 760, 0.5, [{ x: 540, y: 150, anchor: "middle", size: 68, weight: 780, text: "A Dynamic Island", spacing: -2 }, { x: 540, y: 230, anchor: "middle", size: 68, weight: 780, text: "for Windows 11.", fill: "#7cc8ff", spacing: -2 }], 300],
    ["social-portrait", 1080, 1350, 820, 0.5, [{ x: 540, y: 170, anchor: "middle", size: 74, weight: 780, text: "A Dynamic Island", spacing: -2 }, { x: 540, y: 256, anchor: "middle", size: 74, weight: 780, text: "for Windows 11.", fill: "#7cc8ff", spacing: -2 }, { x: 540, y: 1250, anchor: "middle", size: 30, text: "Free · justkoal.github.io/Dynamic-releases", fill: "#9aa5b5" }], 340],
  ];
  for (const [name, W, H, pw, gx, items, py] of specs) {
    CANVAS = [W, H];
    const panel = await place(null, app("en", name === "social-wide" ? "homeTall" : "wide_home"), pw, name === "social-wide" ? 740 : (W - pw) / 2, name === "social-wide" ? 0 : py, { blur: 26, dy: 22, opacity: 0.6 });
    await sharp(bg(W, H, gx)).composite([panel, { input: text(W, H, items) }]).png({ compressionLevel: 9 }).toFile(`public/social/${name}.png`);
    console.log(`public/social/${name}.png`);
  }
}
