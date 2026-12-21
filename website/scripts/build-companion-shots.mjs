// Copies the Companion captures taken by desktop/scripts/companion-demo.mjs (--commands and --extra, with --promo and --lang) into
// src/assets/shots as p123-<name>-<lang>.webp. Tall page captures are cropped to a phone viewport (390 x 844 css px, 2x) from the top.
//   node scripts/build-companion-shots.mjs <folder with en/ and it/ (--commands) and x-en/ and x-it/ (--extra)>
import sharp from "sharp";
import { existsSync } from "node:fs";
import { join } from "node:path";

const [root] = process.argv.slice(2);
if (!root) throw new Error("usage: build-companion-shots.mjs <folder>");
const out = "src/assets/shots";
// [name, folder, file (with {l}), crop height in px or 0]
const map = [
  ["phone-controls", "{l}", "comandi-telefono-{l}-scuro.webp", 0],
  ["phone-dashboard", "{l}", "ricca-telefono-{l}-scuro.webp", 1688],
  ["tablet-dashboard", "{l}", "ricca-tablet-{l}-scuro.webp", 0],
  ["tablet-controls", "{l}", "comandi-tablet-{l}-scuro.webp", 0],
  ["gaming", "x-{l}", "c2-gaming-phone.webp", 1688],
  ["edit", "x-{l}", "c2-edit-phone.webp", 0],
  ["deck", "x-{l}", "c2-deck-editor.webp", 0],
  ["actions", "x-{l}", "c4-actions-dash.webp", 0],
  ["standby", "x-{l}", "c2-standby-landscape.webp", 0],
  ["productivity-phone", "x-{l}", "c2-productivity-phone.webp", 0],
  ["productivity-tablet", "x-{l}", "c2-productivity-tablet.webp", 0],
];
for (const l of ["en", "it"]) {
  for (const [name, dir, file, crop] of map) {
    const input = join(root, dir.replace("{l}", l), file.replaceAll("{l}", l));
    if (!existsSync(input)) { console.warn(`skip ${name} ${l}`); continue; }
    let img = sharp(input);
    if (crop) { const m = await img.metadata(); img = img.extract({ left: 0, top: 0, width: m.width, height: Math.min(crop, m.height) }); }
    await img.webp({ quality: 90, effort: 5 }).toFile(join(out, `p123-${name}-${l}.webp`));
    console.log(`p123-${name}-${l}.webp`);
  }
}
