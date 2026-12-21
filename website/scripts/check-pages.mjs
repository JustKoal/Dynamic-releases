// Final page checks on the built site (dist/), with headless Edge over CDP and a tiny static server. For every HTML page and width:
//   horizontal overflow, images without alt, links/buttons without an accessible name, positive tabindex, text contrast (WCAG AA 4.5:1, 3:1 for large text),
//   tap targets under 24 px and a missing html lang. Prints a summary and exits 1 on any finding.
//   node scripts/check-pages.mjs [--widths=390,768,1280] [--only=prefix]
import { createServer } from "node:http";
import { readdirSync, readFileSync, statSync, existsSync, mkdtempSync } from "node:fs";
import { join, extname, resolve, sep } from "node:path";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";

const arg = (n, d) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split("=")[1] ?? d;
const widths = arg("widths", "390,768,1280").split(",").map(Number);
const only = arg("only", "");
const DIST = resolve(import.meta.dirname, "..", "dist");
const BASE = "/Dynamic-releases";
const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm", ".txt": "text/plain", ".xml": "application/xml", ".vtt": "text/vtt" };

const pages = [];
(function walk(dir, rel = "") { for (const f of readdirSync(dir)) { const p = join(dir, f), r = rel + "/" + f; if (statSync(p).isDirectory()) walk(p, r); else if (f === "index.html") pages.push(rel || "/"); } })(DIST);
const list = pages.map((p) => (p === "/" ? "/" : p + "/")).filter((p) => p.startsWith(only)).sort();

const server = createServer((req, res) => {
  let path;
  try { path = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400); return res.end("400"); }
  if (path.startsWith(BASE)) path = path.slice(BASE.length) || "/";
  let file = resolve(DIST, "." + path);
  if (file !== DIST && !file.startsWith(DIST + sep)) { res.writeHead(403); return res.end("403"); }
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) { res.writeHead(404); return res.end("404"); }
  res.writeHead(200, { "Content-Type": MIME[extname(file)] ?? "application/octet-stream" }); res.end(readFileSync(file));
});
// Loopback only: the checker must never expose the build to the network.
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const port = server.address().port;

const profile = mkdtempSync(join(tmpdir(), "dynamic-site-check-"));
const edge = spawn(EDGE, [`--remote-debugging-port=9411`, `--user-data-dir=${profile}`, "--headless=new", "--no-first-run", "--disable-gpu", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let version; for (let i = 0; i < 50 && !version; i++) { try { version = await (await fetch("http://127.0.0.1:9411/json/version")).json(); } catch { await sleep(200); } }
if (!version) throw new Error("Edge did not start");
const ws = new WebSocket(version.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
const send = (method, params = {}, sessionId) => new Promise((res) => { const i = ++id; wait.set(i, res); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
await send("Page.enable", {}, sessionId);

const PROBE = `(() => {
  const out = { n: 0, links: 0, overflow: [], noAlt: 0, noName: [], tabindex: 0, lowContrast: [], small: [], lang: document.documentElement.lang };
  const vw = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > vw + 1) {
    for (const el of document.querySelectorAll("body *")) { const r = el.getBoundingClientRect(); if (r.width && r.right > vw + 1 && !el.closest("[data-allow-overflow],.table-wrap,pre,code,.tour-tabs")) { out.overflow.push((el.className && el.className.baseVal === undefined ? el.tagName + "." + el.className : el.tagName).slice(0, 60) + " r=" + Math.round(r.right)); if (out.overflow.length > 4) break; } }
    if (!out.overflow.length) out.overflow.push("scrollWidth " + document.documentElement.scrollWidth + " > " + vw);
  }
  out.noAlt = [...document.images].filter((i) => !i.hasAttribute("alt")).length;
  for (const el of document.querySelectorAll("a[href],button,summary,input,select,textarea")) {
    if (el.type === "hidden") continue; out.links++;
    const name = (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.textContent || el.title || el.value || "").trim() || (el.querySelector("img[alt]:not([alt=''])") ? "x" : "") || (el.labels && el.labels.length ? "x" : "");
    if (!name) out.noName.push(el.tagName + " " + (el.getAttribute("href") || el.id || el.className).toString().slice(0, 50));
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    if (r.width && cs.visibility !== "hidden" && cs.display !== "none" && el.tagName !== "INPUT" && (r.height < 24 && r.width < 24) && !el.closest("p,li,span,figcaption")) out.small.push(el.tagName + " " + Math.round(r.width) + "x" + Math.round(r.height));
  }
  out.tabindex = document.querySelectorAll("[tabindex]:not([tabindex='0']):not([tabindex='-1'])").length;
  const parse = (c) => { const m = c.match(/rgba?\\(([^)]+)\\)/); if (!m) return null; const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const over = (f, b) => ({ r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a), a: 1 });
  const bgOf = (el) => { const stack = []; for (let e = el; e; e = e.parentElement) { const c = parse(getComputedStyle(e).backgroundColor); if (c && c.a > 0) { stack.push(c); if (c.a === 1) break; } if (getComputedStyle(e).backgroundImage !== "none") return null; } let base = { r: 255, g: 255, b: 255, a: 1 }; for (const c of stack.reverse()) base = over(c, base); return base; };
  const seen = new Set();
  for (const el of document.querySelectorAll("p,li,span,a,small,strong,h1,h2,h3,h4,dt,dd,figcaption,td,th,label,button,summary,em")) {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    if (!r.width || cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0 || el.closest("[hidden],.visually-hidden")) continue;
    const bg = bgOf(el); if (!bg) continue; let fg = parse(cs.color); if (!fg) continue; fg = over({ ...fg, a: fg.a * (+cs.opacity || 1) }, bg);
    out.n++; const L1 = lum(fg), L2 = lum(bg); const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700; const need = size >= 24 || (size >= 18.66 && bold) ? 3 : 4.5;
    if (ratio < need) { const key = el.className + cs.color + ratio.toFixed(1); if (!seen.has(key)) { seen.add(key); out.lowContrast.push(el.tagName + "." + String(el.className).slice(0, 30) + " " + ratio.toFixed(2) + "<" + need + " \\"" + el.textContent.trim().slice(0, 30) + "\\""); } }
  }
  return out;
})()`;

const problems = []; let checked = 0, textNodes = 0, controls = 0;
for (const w of widths) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 700 }, sessionId);
  for (const p of list) {
    await send("Page.navigate", { url: `http://127.0.0.1:${port}${BASE}${p}` }, sessionId);
    await sleep(350);
    let ready = false; for (let i = 0; i < 40 && !ready; i++) { const r = await send("Runtime.evaluate", { expression: "document.readyState==='complete'", returnByValue: true }, sessionId); ready = r.result?.result?.value; if (!ready) await sleep(100); }
    await sleep(250);
    const r = await send("Runtime.evaluate", { expression: PROBE, returnByValue: true }, sessionId);
    const v = r.result?.result?.value; checked++; if (v) { textNodes += v.n; controls += v.links; }
    if (!v) { problems.push(`${w} ${p}: probe failed ${JSON.stringify(r.result?.exceptionDetails?.text ?? r.error)}`); continue; }
    const bad = [];
    if (v.overflow.length) bad.push("overflow: " + v.overflow.join("; "));
    if (v.noAlt) bad.push(`${v.noAlt} img without alt`);
    if (v.noName.length) bad.push("no name: " + v.noName.slice(0, 3).join("; "));
    if (v.tabindex) bad.push(`${v.tabindex} positive/odd tabindex`);
    if (v.lowContrast.length) bad.push("contrast: " + v.lowContrast.slice(0, 4).join("; "));
    if (v.small.length) bad.push("small targets: " + v.small.slice(0, 3).join("; "));
    if (!v.lang) bad.push("no html lang");
    if (bad.length) problems.push(`${w}px ${p}: ${bad.join(" | ")}`);
  }
}
console.log(`${textNodes} text elements measured for contrast, ${controls} controls named-checked`);
console.log(`${checked} page views checked (${list.length} pages x ${widths.length} widths)`);
for (const p of problems) console.log("FINDING " + p);
console.log(problems.length ? `${problems.length} pages with findings` : "No findings");
ws.close(); edge.kill(); server.close();
process.exit(problems.length ? 1 : 0);
