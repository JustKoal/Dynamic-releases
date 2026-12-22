// Compares every processed app capture (masters/<lang>/<name>.png) with the ORIGINAL smoke capture it was cut from, on the window interior
// (8 px inside the window edge). INDEPENDENT of the segmentation used by keyshot.mjs: every interior pixel must be in exactly one of two states.
//   (a) unchanged (an opaque separate window such as the Command Palette: no backdrop leak, so no correction), or
//   (b) corrected by exactly the physical leak model, fg = (obs - 15.3) / 0.94 on red and blue and g / 0.94 on green (the window is 94 % opaque).
// Any other difference (a hue shift, the green halo of the old global un-mixing rule, a cast on an opaque window) is an alteration (> 3 levels in a
// channel against BOTH states). Also reports how much of the window each state covers. Exit code 1 if any pixel is altered.
//   node scripts/verify-shots.mjs <smoke-folder-en> <smoke-folder-it> [masters-root=masters]
import sharp from "sharp";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
const [srcEn, srcIt, root = "masters"] = process.argv.slice(2);
if (!srcEn || !srcIt) throw new Error("usage: verify-shots.mjs <en-folder> <it-folder> [masters]");
const LEAK = 0.06 * 255, A = 0.94, clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
let bad = 0, total = 0;
for (const [lang, src] of [["en", srcEn], ["it", srcIt]]) {
  for (const f of readdirSync(join(root, lang)).filter((x) => x.endsWith(".png"))) {
    const o = await sharp(join(src, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const m = await sharp(join(root, lang, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const [W, H] = [o.info.width, o.info.height], [w, h] = [m.info.width, m.info.height];
    // locate the crop: first/last non-backdrop row & column of the original, then try a few pixels of slack
    const isBd = (i) => o.data[i * 4] === 255 && o.data[i * 4 + 1] === 0 && o.data[i * 4 + 2] === 255;
    let x0 = W, y0 = H;
    for (let i = 0; i < W * H; i++) if (!isBd(i)) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (y < y0) y0 = y; }
    let best = null;
    for (let dx = 0; dx <= 3; dx++) for (let dy = 0; dy <= 3; dy++) {
      let d = 0, n = 0;
      for (let t = 0; t < 1500; t++) { const x = 20 + ((t * 7919) % (w - 40)), y = 20 + ((t * 104729) % (h - 40)); const oi = ((y0 + dy + y) * W + x0 + dx + x) * 4, mi = (y * w + x) * 4; if (oi + 3 >= o.data.length) continue; if (m.data[mi + 3] < 255) continue; d += Math.min(Math.abs(clamp((o.data[oi] - LEAK) / A) - m.data[mi]) + Math.abs(clamp((o.data[oi + 2] - LEAK) / A) - m.data[mi + 2]), Math.abs(o.data[oi] - m.data[mi]) + Math.abs(o.data[oi + 2] - m.data[mi + 2])); n++; }
      if (!best || d / n < best.d) best = { d: d / n, dx: x0 + dx, dy: y0 + dy };
    }
    let diff = 0, pix = 0, maxd = 0, same = 0;
    for (let y = 8; y < h - 8; y++) for (let x = 8; x < w - 8; x++) {
      const mi = (y * w + x) * 4, oi = ((best.dy + y) * W + best.dx + x) * 4;
      if (m.data[mi + 3] < 255) continue;
      pix++;
      const e = [clamp((o.data[oi] - LEAK) / A), clamp(o.data[oi + 1] / A), clamp((o.data[oi + 2] - LEAK) / A)];
      const dModel = Math.max(Math.abs(e[0] - m.data[mi]), Math.abs(e[1] - m.data[mi + 1]), Math.abs(e[2] - m.data[mi + 2]));
      const dSame = Math.max(Math.abs(o.data[oi] - m.data[mi]), Math.abs(o.data[oi + 1] - m.data[mi + 1]), Math.abs(o.data[oi + 2] - m.data[mi + 2]));
      if (dSame <= 3 && dModel > 3) same++;
      const d = Math.min(dModel, dSame);
      if (d > maxd) maxd = d; if (d > 3) diff++;
    }
    total++;
    const flag = diff > 0 ? "ALTERED" : "ok";
    if (diff > 0) bad++;
    console.log(`${flag}\t${lang}/${f}\tinterior ${pix}px\topaque-unchanged ${(100 * same / pix).toFixed(1)}%\taltered: ${diff}\tmax ${maxd}\t(crop offset ${best.dx},${best.dy} fit ${best.d.toFixed(2)})`);
  }
}
console.log(`${total - bad}/${total} ok, ${bad} altered`);
process.exit(bad ? 1 : 0);
