// Turns a native-shell capture taken on the magenta control backdrop (desktop/native/tests/smoke.ps1) into a transparent WebP:
// the magenta around the window is removed with alpha un-mixing, so the rounded corners stay smooth on any background.
// The pixels of the application itself are never resampled or retouched (unless --scale is given). Usage:
//   node scripts/keyshot.mjs <input.png> <output.webp> [--scale 1] [--neutral] [--master <file.png>] [--widths 480,800]
// Quality chain (no repeated lossy compression): the cut-out is saved once as a lossless PNG master (--master); every published WebP is
// encoded from that master exactly once, losslessly (UI captures are flat enough that lossless WebP is only tens of KB), with a single Lanczos
// downscale for the smaller responsive variants (<name>@<width>.webp). No lossy WebP means no 4:2:0 chroma blur on coloured text and icons.
// The site serves these files untouched (see Shot.astro).
// Edge: only pixels CONNECTED to the outside backdrop (flood fill over magenta-ish pixels from the image border) are un-mixed for alpha.
// Interior pixels that merely look magenta-ish (a pink/violet album-art glow has red/blue well above green) are never treated as backdrop:
// the previous global rule un-mixed them into a green halo around the player cover and background.
// --neutral: the window material is ~94% opaque (pure black is captured as 15,0,15 = 6% of the 255,0,255 backdrop), so the backdrop leaks a
// violet cast into the interior. The leak is removed with the exact model obs = 0.94*fg + 0.06*backdrop, i.e. fg = (obs - 0.06*backdrop) / 0.94
// on every translucent interior pixel. It is a uniform, hue-preserving correction (no per-pixel hue guessing), so coloured glows keep their colour.
import sharp from "sharp";

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output) throw new Error("usage: keyshot.mjs <input.png> <output.webp>");
const scale = rest.includes("--scale") ? Number(rest[rest.indexOf("--scale") + 1]) : 1;
const neutral = rest.includes("--neutral");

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
const OPACITY = 0.94, LEAK = (1 - OPACITY) * 255;
// Opaque separate windows (the Command Palette, for instance) are not blended with the backdrop: they carry no magenta leak, so they must stay exactly
// as captured. They are recognised as LARGE connected areas of neutral pixels (min(r,b) within 3 levels of g), with their enclosed holes (icons, text),
// dilated by one pixel so that the anti-aliased rim is not "corrected" either. Everything else inside the window is a translucent surface (94 %).
const opaque = new Uint8Array(W * H);
{
  const cand = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) if (!outside[i] && Math.abs(excessAt(i)) <= 3) cand[i] = 1;
  const label = new Int32Array(W * H);
  let next = 0;
  for (let i0 = 0; i0 < W * H; i0++) {
    if (!cand[i0] || label[i0]) continue;
    const id = ++next, comp = [i0]; label[i0] = id;
    for (let k = 0; k < comp.length; k++) {
      const i = comp[k], x = i % W, y = (i / W) | 0;
      for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1]) if (j >= 0 && cand[j] && !label[j]) { label[j] = id; comp.push(j); }
    }
    if (comp.length < 4000) continue;
    let x0 = W, x1 = -1, y0 = H, y1 = -1;
    for (const i of comp) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    // fill holes: flood from the bounding box border over pixels that are not in the component; whatever is not reached is enclosed
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1, reached = new Uint8Array(bw * bh), st = [];
    const push = (x, y) => { const b = (y - y0) * bw + (x - x0); if (!reached[b] && label[y * W + x] !== id) { reached[b] = 1; st.push(x, y); } };
    for (let x = x0; x <= x1; x++) { push(x, y0); push(x, y1); }
    for (let y = y0; y <= y1; y++) { push(x0, y); push(x1, y); }
    while (st.length) { const y = st.pop(), x = st.pop(); if (x > x0) push(x - 1, y); if (x < x1) push(x + 1, y); if (y > y0) push(x, y - 1); if (y < y1) push(x, y + 1); }
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (!reached[(y - y0) * bw + (x - x0)]) opaque[y * W + x] = 1;
  }
  const grown = Uint8Array.from(opaque);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (opaque[y * W + x]) { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < W && yy < H) grown[yy * W + xx] = 1; } }
  opaque.set(grown);
}
let minX = W, minY = H, maxX = -1, maxY = -1;
const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
for (let i = 0; i < W * H; i++) {
  const o = i * 4;
  const r = data[o], g = data[o + 1], b = data[o + 2];
  // Backdrop = (255, 0, 255). A pixel with a large red/blue excess over green is a blend of backdrop and window.
  if (!outside[i]) {
    out[o + 3] = 255;
    if (neutral && !opaque[i]) { out[o] = clamp((r - LEAK) / OPACITY); out[o + 1] = clamp(g / OPACITY); out[o + 2] = clamp((b - LEAK) / OPACITY); }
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
