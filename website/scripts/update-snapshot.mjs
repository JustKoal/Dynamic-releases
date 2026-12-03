// Refreshes the offline fallback (src/data/releases.json) from the GitHub API.
// Usage (from website/, Node 24): node scripts/update-snapshot.mjs   — commit the result after a release if you want the fallback current.
import { writeFileSync } from "node:fs";
import { normalize } from "../src/lib/normalize.ts";
const res = await fetch("https://api.github.com/repos/JustKoal/Dynamic-releases/releases?per_page=100", { headers: { Accept: "application/vnd.github+json", "User-Agent": "dynamic-website-build" } });
if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
const data = normalize(await res.json());
writeFileSync(new URL("../src/data/releases.json", import.meta.url), JSON.stringify(data, null, 1) + "\n");
console.log(`snapshot: ${data.releases.length} releases, latest ${data.releases[0]?.tag}, Android ${data.android[0]?.tag}`);
