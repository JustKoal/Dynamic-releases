// Self-check of the release-data helpers. Usage (from website/, Node 24): node scripts/check-releases.mjs
import assert from "node:assert/strict";
import { normalize, notesIn, highlights } from "../src/lib/normalize.ts";
const a = (name) => ({ name, size: 1, browser_download_url: `u/${name}`, digest: "sha256:ab" });
const rel = (tag_name, extra) => ({ tag_name, name: null, html_url: "h", body: "", draft: false, prerelease: false, published_at: "2026-01-01", assets: [], ...extra });
const d = normalize([
  rel("v1.0.0", { name: "Dynamic 1.0.0 — Title", assets: [a("Dynamic_1.0.0_x64-setup.exe"), a("Dynamic_1.0.0_x64-setup.exe.sig")] }),
  rel("android-v1.0.1", { prerelease: true, published_at: "2026-02-01", assets: [a("Dynamic-Companion_1.0.1.apk.sha256"), a("Dynamic-Companion_1.0.1.apk")] }),
  rel("android-feed", { prerelease: true, assets: [a("android-update.json")] }),
  rel("gpl-sources-tts-m2", { prerelease: true }),
  rel("v1.1.0", { draft: true, published_at: "2026-03-01" }),
]);
assert.deepEqual(d.releases.map((r) => [r.tag, r.title, r.installer.name, r.installer.sha256]), [["v1.0.0", "Title", "Dynamic_1.0.0_x64-setup.exe", "ab"]]);
assert.deepEqual(d.android.map((r) => [r.version, r.apk.name]), [["1.0.1", "Dynamic-Companion_1.0.1.apk"]]);
const md = "## Italiano\r\n\r\n**Ciao.** Testo\r\n\r\n- **Uno.** Primo 0.10.1 ok. Secondo.\r\n- **Due** tre\r\n\r\n## English\r\n\r\nHello\r\n\r\n- one\r\n\r\n| File | SHA |\r\n|---|---|\r\n";
assert.deepEqual(highlights(md, "it"), { intro: "**Ciao.** Testo", items: ["**Uno.** Primo 0.10.1 ok.", "**Due** tre"] });
assert.deepEqual(highlights(md, "en"), { intro: "Hello", items: ["one"] });
assert.ok(notesIn(md, "it").includes("| File |") && !notesIn(md, "it").includes("Hello"));
assert.equal(notesIn("plain", "it"), "plain");
console.log("release helpers ok");
