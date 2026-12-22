// Captures real frames of an animated element over time (no animation freeze), optionally with prefers-reduced-motion, plus a log of its computed
// state at each frame. Used to prove the Home hero morph runs, loops, and stays still when motion is reduced.
//   --seek=0,200,400  : instead of sampling in real time, pause the stage's animations and set each currentTime (ms, delays included): deterministic frames
//   node scripts/capture-frames.mjs <out-folder> --page=/ --lang=en --width=1440 --sel=.hero-stage --count=8 --interval=1300 [--reduced] [--tag=name]
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, mkdirSync, writeFileSync, mkdtempSync } from "node:fs";
import { join, extname, resolve, sep } from "node:path";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
const [outDir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.slice(n.length + 3) : d; };
const page = arg("page", "/"), lang = arg("lang", "en"), width = Number(arg("width", 1440)), sel = arg("sel", ".hero-stage"), count = Number(arg("count", 8)), interval = Number(arg("interval", 1300)), reduced = process.argv.includes("--reduced"), tag = arg("tag", reduced ? "reduced" : "motion");
const DIST = resolve(import.meta.dirname, "..", "dist"), BASE = "/Dynamic-releases";
const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".ico": "image/x-icon" };
const server = createServer((req, res) => { let p = decodeURIComponent(new URL(req.url, "http://x").pathname); if (p.startsWith(BASE)) p = p.slice(BASE.length) || "/"; let f = resolve(DIST, "." + p); if (f !== DIST && !f.startsWith(DIST + sep)) { res.writeHead(403); return res.end(); } if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html"); if (!existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": MIME[extname(f)] ?? "application/octet-stream" }); res.end(readFileSync(f)); });
await new Promise((r) => server.listen(0, "127.0.0.1", r)); const port = server.address().port;
const edge = spawn(EDGE, ["--remote-debugging-port=9414", `--user-data-dir=${mkdtempSync(join(tmpdir(), "dynamic-frames-"))}`, "--headless=new", "--no-first-run", "--disable-gpu", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let version; for (let i = 0; i < 50 && !version; i++) { try { version = await (await fetch("http://127.0.0.1:9414/json/version")).json(); } catch { await sleep(200); } }
const ws = new WebSocket(version.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
const send = (method, params = {}, sessionId) => new Promise((res) => { const i = ++id; wait.set(i, res); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);
await S("Page.enable"); await S("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 700 });
if (reduced) await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const ev = async (e) => (await S("Runtime.evaluate", { expression: e, returnByValue: true })).result?.result?.value;
await S("Page.navigate", { url: `http://127.0.0.1:${port}${BASE}${lang === "en" ? "" : "/it"}${page}` });
for (let i = 0; i < 60 && (await ev("document.readyState")) !== "complete"; i++) await sleep(100);
mkdirSync(outDir, { recursive: true });
await ev("window.scrollTo(0,0)");
const seek = arg("seek", "").split(",").filter(Boolean).map(Number);
const log = [];
const t0 = Date.now();
for (let k = 0; k < (seek.length || count); k++) {
  if (seek.length) { await ev(`document.getAnimations().filter((a) => a.effect?.target?.closest?.('.hero-stage')).forEach((a) => { a.pause(); a.currentTime = ${seek[k]}; })`); await sleep(120); }
  const state = await ev(`(() => { const o = document.querySelector(".morph-open"), p = document.querySelector(".morph-pill"); const co = getComputedStyle(o), cp = getComputedStyle(p); return { openClip: co.clipPath.replace(/\\s+/g, " ").slice(0, 60), openOpacity: +(+co.opacity).toFixed(2), pillOpacity: +(+cp.opacity).toFixed(2), animation: co.animationName }; })()`);
  const r = await ev(`(() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [b.x, b.y + scrollY, b.width, b.height]; })()`);
  const shot = await S("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: r[0], y: r[1], width: r[2], height: r[3], scale: 1 } });
  const file = `${lang}_hero-${tag}_${width}_f${String(k + 1).padStart(2, "0")}.png`;
  writeFileSync(join(outDir, file), Buffer.from(shot.result.data, "base64"));
  log.push({ file, tMs: seek.length ? seek[k] : Date.now() - t0, ...state });
  if (!seek.length) await sleep(interval);
}
const fin = await ev(`document.getAnimations().filter((a) => a.effect?.target?.closest?.('.hero-stage')).map((a) => ({ name: a.animationName, iterations: a.effect.getComputedTiming().iterations, state: a.playState }))`);
console.log('animations', JSON.stringify(fin));
writeFileSync(join(outDir, `${lang}_hero-${tag}_${width}.json`), JSON.stringify(log, null, 1));
console.log(log.map((l) => `${(l.tMs / 1000).toFixed(1)}s clip=${l.openClip} open=${l.openOpacity} pill=${l.pillOpacity} anim=${l.animation}`).join("\n"));
ws.close(); edge.kill(); server.close();
