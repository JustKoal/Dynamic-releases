// Copies the Companion captures taken by desktop/scripts/companion-demo.mjs (--commands and --extra, with --promo and --lang) into
// src/assets/shots as p123-<name>-<lang>.webp. Tall page captures are cropped to a phone viewport (390 x 844 css px) from the top.
// Capture with `companion-demo.mjs --png --scale=3` for lossless inputs: this script then writes a lossless WebP at native size plus lossless
// downscales (<name>@<w>.webp) and keeps the PNG master in masters/companion/. WebP inputs (older runs) are accepted but are lossy already.
//   node scripts/build-companion-shots.mjs <folder with en/ and it/ (--commands) and x-en/ and x-it/ (--extra)>
import sharp from "sharp";
import { existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const [root] = process.argv.slice(2);
if (!root) throw new Error("usage: build-companion-shots.mjs <folder>");
const out = "src/assets/shots";
const masters = "masters/companion";
mkdirSync(masters, { recursive: true });
// [name, folder, file (with {l}), crop height in CSS px (phone width 390) or 0]
const map = [
  ["phone-controls", "{l}", "comandi-telefono-{l}-scuro.webp", 0],
  ["phone-dashboard", "{l}", "ricca-telefono-{l}-scuro.webp", 844],
  ["tablet-dashboard", "{l}", "ricca-tablet-{l}-scuro.webp", 0],
  ["tablet-controls", "{l}", "comandi-tablet-{l}-scuro.webp", 0],
  ["gaming", "x-{l}", "c2-gaming-phone.webp", 844],
  ["edit", "x-{l}", "c2-edit-phone.webp", 0],
  ["deck", "x-{l}", "c2-deck-editor.webp", 0],
  ["actions", "x-{l}", "c4-actions-dash.webp", 0],
  ["standby", "x-{l}", "c2-standby-landscape.webp", 0],
  ["productivity-phone", "x-{l}", "c2-productivity-phone.webp", 0],
  ["productivity-tablet", "x-{l}", "c2-productivity-tablet.webp", 0],
];
for (const l of ["en", "it"]) {
  for (const [name, dir, file, crop] of map) {
    const base = join(root, dir.replace("{l}", l), file.replaceAll("{l}", l));
    const input = [base.replace(/\.webp$/, ".png"), base].find(existsSync);
    if (!input) { console.warn(`skip ${name} ${l}`); continue; }
    let img = sharp(input);
    const m = await img.metadata();
    if (crop) { const k = m.width / 390; img = img.extract({ left: 0, top: 0, width: m.width, height: Math.min(Math.round(crop * k), m.height) }); }
    const buf = await img.png({ compressionLevel: 9 }).toBuffer();
    await sharp(buf).toFile(join(masters, `p123-${name}-${l}.png`));
    const meta = await sharp(buf).metadata();
    const target = join(out, `p123-${name}-${l}`);
    await sharp(buf).webp({ lossless: true, effort: 6, exact: true }).toFile(`${target}.webp`);
    const ws = [390, 585, 800, 1200, 1640].filter((w) => w < meta.width - 40);
    for (const w of ws) await sharp(buf).resize({ width: w, kernel: "lanczos3" }).webp({ lossless: true, effort: 6, exact: true }).toFile(`${target}@${w}.webp`);
    console.log(`p123-${name}-${l}.webp ${meta.width}x${meta.height}${ws.length ? ` + ${ws.join("/")}` : ""}`);
  }
}
