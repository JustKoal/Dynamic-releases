// Full-page evidence captures of the built site (dist/): headless Edge over CDP, loopback static server. Each page is captured as CONSECUTIVE,
// non-overlapping segments that cover it from the top of the document to the very last pixel of the footer, so nothing is duplicated or missed.
// Scroll-driven reveals and entrance animations are neutralised (they leave blank areas in full-page captures); the sticky header only
// appears in the first segment. A manifest (manifest.json) records the page height and the y range of every segment.
//   node scripts/capture-pages.mjs <out-folder> --pages=/,/windows/ --widths=1440,768,390 --langs=en,it [--seg=1800] [--scale=1]
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, mkdirSync, writeFileSync, mkdtempSync } from "node:fs";
import { join, extname, resolve, sep } from "node:path";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";

const [outDir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (!outDir) throw new Error("usage: capture-pages.mjs <out-folder> [--pages= --widths= --langs= --seg= --scale=]");
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.slice(n.length + 3) : d; };
import { readdirSync } from "node:fs";
const DISTDIR = resolve(import.meta.dirname, "..", "dist");
const allPages = () => { const out = []; (function walk(d, rel = "") { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p, rel + "/" + f); else if (f === "index.html" && !rel.startsWith("/it") && rel !== "/404") out.push(rel ? rel + "/" : "/"); } })(DISTDIR); return out.sort(); };
const pages = arg("pages", "/") === "all" ? allPages() : arg("pages", "/").split(",");
const widths = arg("widths", "1440,390").split(",").map(Number);
const langs = arg("langs", "en").split(",");
const SEG = Number(arg("seg", 1800)), SCALE = Number(arg("scale", 1));
const EVAL = process.argv.find((a) => a.startsWith("--eval="))?.slice(7) ?? (arg("eval-file", "") ? readFileSync(arg("eval-file", ""), "utf8") : undefined); // optional JS run on every page after the freeze: prints its value, captures nothing
const ONLY_EVAL = EVAL !== undefined;
const PRE = arg("pre", ""); // JS run after the freeze and before measuring (e.g. open a tab); TAG is appended to the file names
const TAG = arg("tag", "");
const SEL = arg("sel", ""); // capture only this element (full height) instead of the whole page
const DIST = resolve(import.meta.dirname, "..", "dist"), BASE = "/Dynamic-releases";
const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm", ".txt": "text/plain", ".vtt": "text/vtt" };
const server = createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname); if (p.startsWith(BASE)) p = p.slice(BASE.length) || "/";
  let f = resolve(DIST, "." + p); if (f !== DIST && !f.startsWith(DIST + sep)) { res.writeHead(403); return res.end(); }
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": MIME[extname(f)] ?? "application/octet-stream" }); res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, "127.0.0.1", r)); const port = server.address().port;
const profile = mkdtempSync(join(tmpdir(), "dynamic-site-cap-"));
const edge = spawn(EDGE, [`--remote-debugging-port=9412`, `--user-data-dir=${profile}`, "--headless=new", "--no-first-run", "--disable-gpu", "--hide-scrollbars", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let version; for (let i = 0; i < 50 && !version; i++) { try { version = await (await fetch("http://127.0.0.1:9412/json/version")).json(); } catch { await sleep(200); } }
if (!version) throw new Error("Edge did not start");
const ws = new WebSocket(version.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
const send = (method, params = {}, sessionId) => new Promise((res) => { const i = ++id; wait.set(i, res); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
await send("Page.enable", {}, sessionId);
mkdirSync(outDir, { recursive: true });
const manifest = [];
const FREEZE = `(() => { const s = document.createElement("style"); s.textContent = "*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.reveal{opacity:1!important;transform:none!important}"; document.head.appendChild(s); })()`;
const ev = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }, sessionId)).result?.result?.value;
for (const lang of langs) for (const w of widths) for (const p of pages) {
  const path = lang === "en" ? p : "/it" + p;
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: SCALE, mobile: w < 700 }, sessionId);
  await send("Page.navigate", { url: `http://127.0.0.1:${port}${BASE}${path}` }, sessionId);
  for (let i = 0; i < 60 && (await ev("document.readyState")) !== "complete"; i++) await sleep(100);
  await ev(FREEZE);
  // load every lazy image before measuring
  await ev(`(async()=>{for(const i of document.images){i.loading='eager'}await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));})()`);
  if (PRE) await ev(PRE);
  await sleep(400);
  if (ONLY_EVAL) { console.log(`${lang} ${w} ${p}: ${JSON.stringify(await ev(EVAL))}`); continue; }
  let Y0 = 0;
  let H = await ev("Math.ceil(document.documentElement.getBoundingClientRect().height)");
  if (SEL) { const r = await ev(`(() => { const b = document.querySelector(${JSON.stringify(SEL)}).getBoundingClientRect(); return [Math.floor(b.top + scrollY), Math.ceil(b.height)]; })()`); Y0 = r[0]; H = r[1]; }
  const hOver = await ev("document.documentElement.scrollWidth > document.documentElement.clientWidth + 1");
  const name = `${lang}_${p === "/" ? "home" : p.replaceAll("/", "")}${TAG ? "-" + TAG : ""}_${w}`;
  const segs = []; let n = 0;
  for (let y = 0; y < H; y += SEG, n++) {
    const h = Math.min(SEG, H - y);
    const r = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: Y0 + y, width: w, height: h, scale: 1 } }, sessionId);
    if (!r.result?.data) { console.warn(`FAILED ${name} segment ${n}`); continue; }
    const file = `${name}_${String(n + 1).padStart(2, "0")}.png`;
    writeFileSync(join(outDir, file), Buffer.from(r.result.data, "base64"));
    segs.push({ file, y0: y, y1: y + h });
  }
  manifest.push({ page: p, lang, width: w, tag: TAG, selector: SEL || undefined, height: H, horizontalOverflow: hOver, segments: segs });
  console.log(`${name}: ${H}px, ${segs.length} segments${hOver ? " (HORIZONTAL OVERFLOW)" : ""}`);
}
const mf = join(outDir, "manifest.json");
const prev = existsSync(mf) ? JSON.parse(readFileSync(mf, "utf8")) : [];
const key = (m) => `${m.lang}|${m.page}|${m.width}|${m.tag ?? ""}`;
const merged = new Map(prev.map((m) => [key(m), m])); for (const m of manifest) merged.set(key(m), m);
writeFileSync(mf, JSON.stringify([...merged.values()], null, 1));
ws.close(); edge.kill(); server.close();
