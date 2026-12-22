// Independent check that no cut-out alters the application: compares every transparent master (masters/<lang>/<name>.png) with the ORIGINAL
// smoke capture on the magenta backdrop it was cut from. Unlike the former model-based check, it assumes NO colour model:
//   1. every pixel with alpha 255 (the whole window interior) must be BYTE-IDENTICAL to the capture (tolerance 0);
//   2. every partially transparent pixel (the anti-aliased rim) composited over the backdrop (255,0,255) must give back the capture (<= 3 levels);
//   3. every fully transparent pixel must have been backdrop in the capture (red and blue far above green, within 12 levels of 255/0/255).
// Reports counts and the largest deviation; exit code 1 if any check fails.
//   node scripts/verify-shots.mjs <smoke-folder-en> <smoke-folder-it> [masters-root=masters]
import sharp from "sharp";
import { readdirSync } from "node:fs";
import { join } from "node:path";
const [srcEn, srcIt, root = "masters"] = process.argv.slice(2);
if (!srcEn || !srcIt) throw new Error("usage: verify-shots.mjs <en-folder> <it-folder> [masters]");
let bad = 0, total = 0;
for (const [lang, src] of [["en", srcEn], ["it", srcIt]]) {
  for (const f of readdirSync(join(root, lang)).filter((x) => x.endsWith(".png"))) {
    const o = await sharp(join(src, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const m = await sharp(join(root, lang, f)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const [W, H] = [o.info.width, o.info.height], [w, h] = [m.info.width, m.info.height];
    // locate the crop by exact match of interior pixels: try every offset where the master fits, scoring a sparse sample
    const samples = [];
    for (let t = 0; samples.length < 400 && t < 20000; t++) { const x = (t * 7919) % w, y = (t * 104729) % h; if (m.data[(y * w + x) * 4 + 3] === 255) samples.push([x, y]); }
    let best = null;
    for (let dy = 0; dy <= H - h; dy++) for (let dx = 0; dx <= W - w; dx++) {
      let d = 0;
      for (let k = 0; k < 24; k++) { const [x, y] = samples[(k * 16) % samples.length], oi = ((dy + y) * W + dx + x) * 4, mi = (y * w + x) * 4; d += Math.abs(o.data[oi] - m.data[mi]) + Math.abs(o.data[oi + 1] - m.data[mi + 1]) + Math.abs(o.data[oi + 2] - m.data[mi + 2]); if (best && d >= best.d) break; }
      if (!best || d < best.d) best = { d, dx, dy };
    }
    let interior = 0, interiorBad = 0, rim = 0, rimBad = 0, rimMax = 0, clear = 0, clearBad = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const mi = (y * w + x) * 4, oi = ((best.dy + y) * W + best.dx + x) * 4, a = m.data[mi + 3];
      if (a === 255) { interior++; if (o.data[oi] !== m.data[mi] || o.data[oi + 1] !== m.data[mi + 1] || o.data[oi + 2] !== m.data[mi + 2]) interiorBad++; }
      else if (a > 0) {
        rim++; const al = a / 255;
        const d = Math.max(Math.abs(al * m.data[mi] + (1 - al) * 255 - o.data[oi]), Math.abs(al * m.data[mi + 1] - o.data[oi + 1]), Math.abs(al * m.data[mi + 2] + (1 - al) * 255 - o.data[oi + 2]));
        if (d > rimMax) rimMax = d; if (d > 3) rimBad++;
      } else { clear++; if (Math.abs(o.data[oi] - 255) > 12 || o.data[oi + 1] > 12 || Math.abs(o.data[oi + 2] - 255) > 12) clearBad++; }
    }
    total++;
    const fail = interiorBad + rimBad + clearBad > 0;
    if (fail) bad++;
    console.log(`${fail ? "ALTERED" : "ok"}\t${lang}/${f}\tinterior ${interior}px altered ${interiorBad}\trim ${rim}px >3 levels ${rimBad} (max ${rimMax.toFixed(1)})\ttransparent ${clear}px not-backdrop ${clearBad}\t(offset ${best.dx},${best.dy})`);
  }
}
console.log(`${total - bad}/${total} ok, ${bad} altered`);
process.exit(bad ? 1 : 0);
