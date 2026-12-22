// Verifies a capture folder produced by capture-pages.mjs: every run's segments are contiguous (no gap, no overlap, no duplicate), start at the top
// of the page, end exactly at its last pixel, and each PNG has the pixel size its range says. Exit code 1 on any problem.
//   node scripts/verify-coverage.mjs <folder>
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { join } from "node:path";
const dir = process.argv[2];
const m = JSON.parse(readFileSync(join(dir, "manifest.json"), "utf8"));
let bad = 0, segs = 0;
for (const r of m.filter((x) => !x.selector)) {
  let y = 0;
  for (const s of r.segments) {
    segs++;
    const meta = await sharp(join(dir, s.file)).metadata();
    const problems = [];
    if (s.y0 !== y) problems.push(`starts at ${s.y0}, expected ${y}`);
    if (meta.height !== s.y1 - s.y0 || meta.width !== r.width) problems.push(`png ${meta.width}x${meta.height}, expected ${r.width}x${s.y1 - s.y0}`);
    if (problems.length) { bad++; console.log(`FAIL ${s.file}: ${problems.join("; ")}`); }
    y = s.y1;
  }
  if (y !== r.height) { bad++; console.log(`FAIL ${r.lang} ${r.page} ${r.width}: covered ${y} of ${r.height}`); }
}
console.log(`${m.filter((x) => !x.selector).length} page captures, ${segs} segments, ${bad ? bad + " problems" : "complete coverage, no gaps or overlaps"}`);
process.exit(bad ? 1 : 0);
