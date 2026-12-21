// Turns a native-shell capture taken on the magenta control backdrop (desktop/native/tests/smoke.ps1) into a transparent WebP:
// the magenta around the window is removed with alpha un-mixing, so the rounded corners stay smooth on any background.
// The pixels of the application itself are never resampled or retouched (unless --scale is given). Usage:
//   node scripts/keyshot.mjs <input.png> <output.webp> [--scale 1] [--neutral] [--master <file.png>] [--widths 480,800]
// Quality chain (no repeated lossy compression): the cut-out is saved once as a lossless PNG master (--master); every published WebP is
// encoded from that master exactly once, losslessly (UI captures are flat enough that lossless WebP is only tens of KB), with a single Lanczos
// downscale for the smaller responsive variants (<name>@<width>.webp). No lossy WebP means no 4:2:0 chroma blur on coloured text and icons.
// The site serves these files untouched (see Shot.astro).
// --neutral: the window material is ~94% opaque, so the magenta backdrop leaks a violet cast (about 15,0,15 on pure black) into the dark
// interior. This removes that backdrop leak from dark interior pixels (red/blue excess over green), giving the neutral blacks the app has
// over a dark wallpaper. Edge pixels, bright UI colours and the geometry are untouched.
import sharp from "sharp";

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output) throw new Error("usage: keyshot.mjs <input.png> <output.webp>");
const scale = rest.includes("--scale") ? Number(rest[rest.indexOf("--scale") + 1]) : 1;
const neutral = rest.includes("--neutral");

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const out = Buffer.from(data);
let minX = W, minY = H, maxX = -1, maxY = -1;
const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
for (let i = 0; i < W * H; i++) {
  const o = i * 4;
  const r = data[o], g = data[o + 1], b = data[o + 2];
  // Backdrop = (255, 0, 255). A pixel with a large red/blue excess over green is a blend of backdrop and window.
  const excess = Math.min(r, b) - g;
  if (excess < 24) {
    out[o + 3] = 255;
    if (neutral && excess > 0 && Math.max(r, b) < 120) { out[o] = r - excess; out[o + 2] = b - excess; }
  } else {
    // The window is dark (red/blue about 28 at the edge): solve c = a*fg + (1-a)*backdrop for the coverage a.
    const a = Math.max(0, Math.min(1, 1 - (Math.min(r, b) - 28) / (255 - 28)));
    if (a < 0.04) { out[o] = out[o + 1] = out[o + 2] = out[o + 3] = 0; continue; }
    out[o] = clamp((r - (1 - a) * 255) / a);
    out[o + 1] = clamp(g / a);
    out[o + 2] = clamp((b - (1 - a) * 255) / a);
    out[o + 3] = Math.round(a * 255);
  }
  const x = i % W, y = (i / W) | 0;
  if (out[o + 3] > 8) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
}
if (maxX < 0) throw new Error("no window found (no non-magenta pixels)");
let img = sharp(out, { raw: { width: W, height: H, channels: 4 } }).extract({ left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 });
if (scale !== 1) img = img.resize({ width: Math.round((maxX - minX + 1) * scale), kernel: "lanczos3" });
const master = await img.png({ compressionLevel: 9 }).toBuffer();
const arg = (name) => (rest.includes(name) ? rest[rest.indexOf(name) + 1] : undefined);
if (arg("--master")) await sharp(master).toFile(arg("--master"));
const full = sharp(master);
const meta = await full.metadata();
await full.webp({ lossless: true, effort: 6, exact: true }).toFile(output);
const widths = (arg("--widths") ?? "").split(",").map(Number).filter((w) => w > 0 && w < meta.width - 40);
for (const w of widths) {
  await sharp(master).resize({ width: w, kernel: "lanczos3" }).webp({ lossless: true, effort: 6, exact: true }).toFile(output.replace(/\.webp$/, `@${w}.webp`));
}
console.log(`${output}: ${meta.width}x${meta.height}${widths.length ? ` + ${widths.join("/")}` : ""}`);
