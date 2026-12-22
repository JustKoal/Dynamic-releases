// Before/after fidelity sheet for the app cut-outs. For each name it writes one PNG with three columns (original capture on the magenta backdrop |
// previous master | new master, both flattened over the same backdrop) and three rows: normal, brightness-lifted (gamma 0.45, makes halos and
// clipped dark gradients visible), and the absolute difference to the ORIGINAL capture amplified x8 (black = identical).
//   node scripts/compare-shots.mjs <smoke-folder> <before-masters-dir> <after-masters-dir> <out-dir> <name>...
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
const [src, beforeDir, afterDir, outDir, ...names] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const raw = async (f) => sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const flat = (m) => { const d = Buffer.alloc(m.info.width * m.info.height * 4); for (let i = 0; i < d.length; i += 4) { const a = m.data[i + 3] / 255; d[i] = m.data[i] * a + 255 * (1 - a); d[i + 1] = m.data[i + 1] * a; d[i + 2] = m.data[i + 2] * a + 255 * (1 - a); d[i + 3] = 255; } return d; };
for (const name of names) {
  const o = await raw(join(src, `${name}.png`)), b = await raw(join(beforeDir, `${name}.png`)), a = await raw(join(afterDir, `${name}.png`));
  const [W, w, h] = [o.info.width, a.info.width, a.info.height];
  // offset of master m inside the original: matched on horizontal edges of the green channel (gradients), so that a previous master whose COLOURS were altered still aligns
  const loc = (m, near) => {
    const mw = m.info.width, mh = m.info.height, gm = (x, y) => m.data[(y * mw + x) * 4 + 1] - m.data[(y * mw + x + 1) * 4 + 1];
    const go = (x, y) => o.data[(y * W + x) * 4 + 1] - o.data[(y * W + x + 1) * 4 + 1];
    const pts = [];
    for (let t = 0; pts.length < 60 && t < 400000; t++) { const x = 10 + ((t * 7919) % (mw - 20)), y = 10 + ((t * 104729) % (mh - 20)); if (m.data[(y * mw + x) * 4 + 3] === 255 && Math.abs(gm(x, y)) >= 40) pts.push([x, y, gm(x, y)]); }
    let best = null;
    for (let dy = Math.max(0, near ? near.dy - 16 : 0); dy <= Math.min(o.info.height - mh, near ? near.dy + 16 : 1e9); dy++) for (let dx = Math.max(0, near ? near.dx - 16 : 0); dx <= Math.min(W - mw, near ? near.dx + 16 : 1e9); dx++) {
      let d = 0; for (const [x, y, g] of pts) d += Math.abs(go(dx + x, dy + y) - g);
      if (!best || d < best.d) best = { d, dx, dy };
    } return best;
  };
  const la = loc(a), lb = loc(b, la);
  const crop = (off) => { const d = Buffer.alloc(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const oi = ((off.dy + y) * W + off.dx + x) * 4; o.data.copy(d, (y * w + x) * 4, oi, oi + 4); } return d; };
  const orig = crop(la), origB = orig, before0 = flat(b), after = flat(a);
  const bw = b.info.width, bh = b.info.height;
  // the previous master may be cropped differently (its rim was cut at another place): re-seat it on a canvas of the new size, same capture coordinates
  const seat = (d, off) => { const r = Buffer.alloc(w * h * 4); for (let i = 0; i < r.length; i += 4) { r[i] = 255; r[i + 2] = 255; r[i + 3] = 255; } for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) { const X = x + off.dx - la.dx, Y = y + off.dy - la.dy; if (X >= 0 && Y >= 0 && X < w && Y < h) d.copy(r, (Y * w + X) * 4, (y * bw + x) * 4, (y * bw + x) * 4 + 4); } return r; };
  const before = seat(before0, lb);
  const lift = (d) => { const r = Buffer.from(d); for (let i = 0; i < r.length; i += 4) for (let c = 0; c < 3; c++) r[i + c] = Math.round(255 * Math.pow(r[i + c] / 255, 0.45)); return r; };
  const diff = (d, ref) => { const r = Buffer.alloc(d.length); for (let i = 0; i < d.length; i += 4) { for (let c = 0; c < 3; c++) r[i + c] = Math.min(255, Math.abs(d[i + c] - ref[i + c]) * 8); r[i + 3] = 255; } return r; };
  const cols = [orig, before, after], rows = [(d) => d, lift, (d, k) => (k === 0 ? Buffer.alloc(d.length, 0).map((_, i) => (i % 4 === 3 ? 255 : 0)) : diff(d, k === 1 ? origB : orig))];
  const gap = 12, sheet = sharp({ create: { width: 3 * w + 4 * gap, height: 3 * h + 4 * gap, channels: 3, background: "#ffffff" } });
  const comp = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) comp.push({ input: await sharp(rows[r](cols[c], c), { raw: { width: w, height: h, channels: 4 } }).png().toBuffer(), left: gap + c * (w + gap), top: gap + r * (h + gap) });
  await sheet.composite(comp).png({ compressionLevel: 9 }).toFile(join(outDir, `${name}_before-after.png`));
  console.log(name, "offsets", la.dx, la.dy, "/", lb.dx, lb.dy);
}
