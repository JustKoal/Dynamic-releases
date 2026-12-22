// Behavioural test of the Companion gallery carousel on a phone-sized viewport (headless Edge, touch emulation over CDP): initial state, next/prev buttons,
// a real touch swipe, keyboard arrows, the indicator dots, reduced motion and the absence of any horizontal scroll of the page. Exit code 1 on a failure.
//   node scripts/test-carousel.mjs [--lang=en|it] [--width=390]
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, mkdtempSync } from "node:fs";
import { join, extname, resolve, sep } from "node:path";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";
const arg = (n, d) => { const a = process.argv.find((x) => x.startsWith(`--${n}=`)); return a ? a.slice(n.length + 3) : d; };
const lang = arg("lang", "en"), width = Number(arg("width", 390));
const DIST = resolve(import.meta.dirname, "..", "dist"), BASE = "/Dynamic-releases";
const EDGE = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(existsSync);
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".ico": "image/x-icon" };
const server = createServer((req, res) => { let p = decodeURIComponent(new URL(req.url, "http://x").pathname); if (p.startsWith(BASE)) p = p.slice(BASE.length) || "/"; let f = resolve(DIST, "." + p); if (f !== DIST && !f.startsWith(DIST + sep)) { res.writeHead(403); return res.end(); } if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html"); if (!existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { "Content-Type": MIME[extname(f)] ?? "application/octet-stream" }); res.end(readFileSync(f)); });
await new Promise((r) => server.listen(0, "127.0.0.1", r)); const port = server.address().port;
const edge = spawn(EDGE, ["--remote-debugging-port=9413", `--user-data-dir=${mkdtempSync(join(tmpdir(), "dynamic-car-"))}`, "--headless=new", "--no-first-run", "--disable-gpu", "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let version; for (let i = 0; i < 50 && !version; i++) { try { version = await (await fetch("http://127.0.0.1:9413/json/version")).json(); } catch { await sleep(200); } }
const ws = new WebSocket(version.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map(); ws.onmessage = (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } };
const send = (method, params = {}, sessionId) => new Promise((res) => { const i = ++id; wait.set(i, res); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank" });
const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
const S = (m, p) => send(m, p, sessionId);
await S("Page.enable"); await S("Emulation.setDeviceMetricsOverride", { width, height: 800, deviceScaleFactor: 2, mobile: true }); await S("Emulation.setTouchEmulationEnabled", { enabled: true });
const ev = async (e) => (await S("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true })).result?.result?.value;
await S("Page.navigate", { url: `http://127.0.0.1:${port}${BASE}${lang === "en" ? "" : "/it"}/companion/` });
for (let i = 0; i < 60 && (await ev("document.readyState")) !== "complete"; i++) await sleep(100);
await sleep(500);
const state = () => ev(`(() => { const r = document.querySelector("[data-carousel]"); const t = r.querySelector("[data-track]"); const dots = [...r.querySelectorAll("[data-dot]")]; return { left: Math.round(t.scrollLeft), dot: dots.findIndex((d) => d.getAttribute("aria-current") === "true"), prev: r.querySelector("[data-prev]").disabled, next: r.querySelector("[data-next]").disabled, cards: dots.length, pageOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, uiShown: getComputedStyle(r.querySelector("[data-ui]")).display !== "none" }; })()`);
// the page uses smooth scrolling: jump instantly and let layout settle before measuring where to click
const rect = async (sel) => { await ev(`document.querySelector(${JSON.stringify(sel)}).scrollIntoView({ block: "center", behavior: "instant" })`); await sleep(150); return ev(`(() => { const b = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; })()`); };
const click = async (pt) => { await S("Input.dispatchMouseEvent", { type: "mouseMoved", x: pt.x, y: pt.y }); await S("Input.dispatchMouseEvent", { type: "mousePressed", x: pt.x, y: pt.y, button: "left", clickCount: 1 }); await S("Input.dispatchMouseEvent", { type: "mouseReleased", x: pt.x, y: pt.y, button: "left", clickCount: 1 }); };
let fails = 0; const ok = (name, cond, extra = "") => { console.log(`${cond ? "PASS" : "FAIL"}  ${name} ${extra}`); if (!cond) fails++; };
let st = await state();
ok("controls visible on a phone", st.uiShown); ok("starts on card 1, previous disabled", st.dot === 0 && st.prev && !st.next, JSON.stringify(st)); ok("no horizontal page scroll at start", !st.pageOverflow);
await rect("[data-track]");
const next = await rect("[data-next]"); await click(next); await sleep(900);
st = await state(); ok("next button moves to card 2", st.dot === 1 && st.left > 100 && !st.prev, JSON.stringify(st));
const trk = await rect("[data-track]");
// a real finger drag: touch down on a card, move left in small steps, lift
{ const pt = (x) => [{ x, y: trk.y, id: 1 }]; await S("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pt(trk.x + 120) });
  for (let k = 1; k <= 12; k++) { await S("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pt(trk.x + 120 - k * 20) }); await sleep(16); }
  await S("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }); await sleep(1100); }
const afterSwipe = await state(); ok("touch swipe advances the carousel and updates the dots", afterSwipe.dot > st.dot && afterSwipe.left > st.left, JSON.stringify(afterSwipe));
await ev(`document.querySelector("[data-track]").focus()`);
await S("Input.dispatchKeyEvent", { type: "keyDown", key: "ArrowLeft", code: "ArrowLeft", windowsVirtualKeyCode: 37 }); await S("Input.dispatchKeyEvent", { type: "keyUp", key: "ArrowLeft", code: "ArrowLeft", windowsVirtualKeyCode: 37 }); await sleep(900);
const afterKey = await state(); ok("keyboard (focused track, ArrowLeft) scrolls back", afterKey.left < afterSwipe.left, JSON.stringify(afterKey));
const dl = await rect("[data-dot=\"5\"]");
await click(dl); await sleep(1000);
st = await state(); ok("last dot jumps to the last card, next disabled", st.dot === st.cards - 1 && st.next && !st.prev, JSON.stringify(st));
ok("no horizontal page scroll after interaction", !st.pageOverflow && (await ev("document.documentElement.scrollLeft === 0 && document.body.scrollLeft === 0")));
await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const prev = await rect("[data-prev]"); const t0 = Date.now(); await click(prev); await sleep(120);
const rm = await state(); ok("reduced motion: the jump is immediate (no smooth scrolling)", rm.dot === st.cards - 2, JSON.stringify(rm));
await S("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false }); await sleep(400);
const wide = await state(); ok("controls hidden on a wide screen (grid layout)", !wide.uiShown);
console.log(fails ? `${fails} FAILED` : "all carousel checks passed");
ws.close(); edge.kill(); server.close(); process.exit(fails ? 1 : 0);
