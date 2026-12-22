// Turns a native-shell capture taken on the magenta control backdrop (desktop/native/tests/smoke.ps1) into a transparent WebP:
// the magenta around the window is removed with alpha un-mixing, so the rounded corners stay smooth on any background.
// The pixels of the application itself are never resampled or retouched (unless --scale is given). Usage:
//   node scripts/keyshot.mjs <input.png> <output.webp> [--scale 1] [--master <file.png>] [--widths 480,800]
// Quality chain (no repeated lossy compression): the cut-out is saved once as a lossless PNG master (--master); every published WebP is
// encoded from that master exactly once, losslessly (UI captures are flat enough that lossless WebP is only tens of KB), with a single Lanczos
// downscale for the smaller responsive variants (<name>@<width>.webp). No lossy WebP means no 4:2:0 chroma blur on coloured text and icons.
// The site serves these files untouched (see Shot.astro).
// Edge: only pixels CONNECTED to the outside backdrop (flood fill over magenta-ish pixels from the image border) are un-mixed for alpha.
// Interior pixels that merely look magenta-ish (a pink/violet album-art glow has red/blue well above green) are never treated as backdrop:
// the previous global rule un-mixed them into a green halo around the player cover and background.
// Interior: NEVER modified. Every pixel that is not connected to the outside backdrop keeps the exact bytes of the capture (alpha 255).
// The former --neutral option (fg = (obs - 15) / 0.94 on every "translucent" pixel) was removed: it assumed one uniform 94 % opacity, which is false
// for acrylic/blurred surfaces, so it clipped dark channels to 0 (hard-edged ovals and rings in smooth gradients) and shifted hues. The only
// remaining side effect of the capture backdrop is the ~6 % violet of the window material, which is part of what the application rendered.
// Cut-outs are verified by scripts/verify-shots.mjs (interior byte-exact; rim: master composited over the backdrop must give back the capture).
import sharp from "sharp";

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output) throw new Error("usage: keyshot.mjs <input.png> <output.webp>");
const scale = rest.includes("--scale") ? Number(rest[rest.indexOf("--scale") + 1]) : 1;
if (rest.includes("--neutral")) throw new Error("--neutral was removed: interior pixels are never retouched (see header)");

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const out = Buffer.from(data);
// Backdrop-connected region (4-connected flood fill from the border over pixels with a large red/blue excess over green).
const excessAt = (i) => Math.min(data[i * 4], data[i * 4 + 2]) - data[i * 4 + 1];
const outside = new Uint8Array(W * H);
const stack = [];
const visit = (i) => { if (!outside[i] && excessAt(i) >= 24) { outside[i] = 1; stack.push(i); } };
for (let x = 0; x < W; x++) { visit(x); visit((H - 1) * W + x); }
for (let y = 0; y < H; y++) { visit(y * W); visit(y * W + W - 1); }
while (stack.length) {
  const i = stack.pop(), x = i % W, y = (i / W) | 0;
  if (x > 0) visit(i - 1);
  if (x < W - 1) visit(i + 1);
  if (y > 0) visit(i - W);
  if (y < H - 1) visit(i + W);
}
// Rim coverage: p = a*fg + (1-a)*backdrop. The window colour fg is not assumed (a light theme is not dark): it is taken from the nearest INTERIOR pixel
// (multi-source BFS from the interior over the backdrop-connected region), then a is the least-squares coverage along the line backdrop -> fg.
const nearest = new Int32Array(W * H).fill(-1), dist = new Uint8Array(W * H);
{
  const q = [];
  for (let i = 0; i < W * H; i++) if (!outside[i]) { nearest[i] = i; q.push(i); }
  for (let k = 0; k < q.length; k++) {
    const i = q[k], x = i % W, y = (i / W) | 0;
    if (dist[i] >= 6) continue;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) if (j >= 0 && nearest[j] < 0) { nearest[j] = nearest[i]; dist[j] = dist[i] + 1; q.push(j); }
  }
}
let minX = W, minY = H, maxX = -1, maxY = -1;
const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
for (let i = 0; i < W * H; i++) {
  const o = i * 4;
  const r = data[o], g = data[o + 1], b = data[o + 2];
  // Backdrop = (255, 0, 255). A pixel with a large red/blue excess over green is a blend of backdrop and window.
  if (!outside[i]) {
    out[o + 3] = 255;
  } else {
    const n = nearest[i];
    let a = 0;
    if (n >= 0) {
      const fr = data[n * 4] - 255, fg2 = data[n * 4 + 1], fb = data[n * 4 + 2] - 255; // fg - backdrop
      const den = fr * fr + fg2 * fg2 + fb * fb;
      if (den > 900) a = Math.max(0, Math.min(1, ((r - 255) * fr + g * fg2 + (b - 255) * fb) / den));
    }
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
