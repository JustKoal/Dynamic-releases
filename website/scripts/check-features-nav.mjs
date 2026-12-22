// Checks that every destination of the Features navigation (categories and sub-categories) is visible without horizontal scrolling at narrow widths,
// for every category, in both languages; writes a screenshot of the navigation area per width/category and a JSON report. Exit code 1 on any failure.
//   node scripts/check-features-nav.mjs <out-folder> --widths=320,360,390,700 --langs=en,it
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, mkdirSync, writeFileSync, mkdtempSync } from "node:fs";
import { join, extname, resolve, sep } from "node:path";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
const [outDir] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.slice(n.length + 3) : d; };
const widths = arg("widths", "320,360,390,700").split(",").map(Number), langs = arg("langs", "en,it").split(",");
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
await S("Page.enable");
const ev = async (e) => (await S("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result?.result?.value;
mkdirSync(outDir, { recursive: true });
const report = []; let fails = 0;
for (const lang of langs) for (const width of widths) {
  await S("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 2, mobile: true });
  await S("Page.navigate", { url: `http://127.0.0.1:${port}${BASE}${lang === "en" ? "" : "/it"}/features/` });
  for (let i = 0; i < 60 && (await ev("document.readyState")) !== "complete"; i++) await sleep(100);
  await ev("document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'))");
  const cats = await ev("[...document.querySelectorAll('input[name=cat]')].map(i => i.id)");
  for (const cat of cats) {
    await ev(`document.getElementById(${JSON.stringify(cat)}).click()`);
    await sleep(150);
    const m = await ev(`(() => {
      const vw = document.documentElement.clientWidth, out = { vw, docScroll: document.documentElement.scrollWidth, problems: [], cats: 0, feats: 0 };
      const box = (sel) => [...document.querySelectorAll(sel)].filter((e) => e.getClientRects().length);
      for (const [sel, kind] of [[".cat-tabs", "cats"], [".cat-pane:has(~ *, *) .feat-tabs, .feat-tabs", "feats"]]) for (const c of box(sel)) {
        if (c.scrollWidth > c.clientWidth + 1) out.problems.push(kind + ": container scrolls horizontally (" + c.scrollWidth + " > " + c.clientWidth + ")");
        for (const l of c.querySelectorAll("label")) { const r = l.getBoundingClientRect(); out[kind]++; if (r.left < -0.5 || r.right > vw + 0.5) out.problems.push(kind + ": '" + l.textContent.trim() + "' outside viewport (" + Math.round(r.left) + ".." + Math.round(r.right) + ")"); if (l.scrollWidth > l.clientWidth + 1) out.problems.push(kind + ": '" + l.textContent.trim() + "' text clipped"); if (r.height < 40) out.problems.push(kind + ": '" + l.textContent.trim() + "' touch target " + Math.round(r.height) + " px"); }
      }
      const nav = document.querySelector(".cat-tabs").getBoundingClientRect();
      out.navTop = Math.round(nav.top + scrollY); const ft = box(".feat-tabs")[0]; out.navBottom = Math.round((ft ? ft.getBoundingClientRect().bottom : nav.bottom) + scrollY);
      return out; })()`);
    if (m.docScroll > m.vw + 1) m.problems.push(`page scrolls horizontally (${m.docScroll} > ${m.vw})`);
    fails += m.problems.length ? 1 : 0;
    report.push({ lang, width, cat, ...m });
    const shot = await S("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: Math.max(0, m.navTop - 24), width, height: Math.min(900, m.navBottom - m.navTop + 48), scale: 1 } });
    writeFileSync(join(outDir, `${lang}_${width}_${cat}.png`), Buffer.from(shot.result.data, "base64"));
    console.log(`${m.problems.length ? "FAIL" : "ok  "} ${lang} ${width} ${cat}: ${m.cats} categories, ${m.feats} sub-categories${m.problems.length ? " -> " + m.problems.join("; ") : ""}`);
  }
}
writeFileSync(join(outDir, "features-nav.json"), JSON.stringify(report, null, 1));
ws.close(); edge.kill(); server.close();
console.log(fails ? `${fails} FAILING views` : "all views ok");
process.exit(fails ? 1 : 0);
