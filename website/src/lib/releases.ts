// Single source for every version, date, size, checksum and download link on the site.
// Release data is read ONCE at build time from the GitHub API (no browser requests).
// If the API is unavailable the committed snapshot in src/data/releases.json is used, so the site always builds.
// GITHUB_TOKEN (provided by GitHub Actions) only raises the rate limit; it is never written to the output.
import { marked } from "marked";
import snapshot from "../data/releases.json";
import { normalize, notesIn, highlights, type ReleaseData } from "./normalize";

export const REPO = "JustKoal/Dynamic-releases";
export const REPO_URL = `https://github.com/${REPO}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const LATEST_URL = `${REPO_URL}/releases/latest`;
/** Corresponding source of the GPL voice components: a pre-release that is never "latest" and that `normalize` skips. Do not delete it. */
export const GPL_SOURCES_URL = `${RELEASES_URL}/tag/gpl-sources-tts-m2`;
/** Voluntary support page: a plain link, no Buy Me a Coffee script, widget or tracking on this site. */
export const SUPPORT_URL = "https://www.buymeacoffee.com/justkoal";

let cache: Promise<ReleaseData & { live: boolean }> | undefined;

export function getReleases() {
  cache ??= (async () => {
    try {
      const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "dynamic-website-build" };
      if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=100`, { headers, signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
      const data = normalize(await res.json());
      if (!data.releases.some((r) => r.installer)) throw new Error("no published releases");
      return { ...data, live: true };
    } catch (e) {
      console.warn(`[releases] using committed snapshot: ${(e as Error).message}`);
      return { ...(snapshot as ReleaseData), live: false };
    }
  })();
  return cache;
}

/** Current downloads. Windows follows the stable release, Android its own android-v* releases: the two versions may differ. */
export async function getDownloads() {
  const { releases, android } = await getReleases();
  const windows = releases.find((r) => r.installer)!;
  return { windows, exe: windows.installer!, android: android[0] };
}

/** Release notes as HTML. Headings become h3 under each release h2. */
export function notesHtml(md: string, lang: string) {
  const body = notesIn(md, lang).replace(/^#{1,6}\s+Dynamic\s+v?[\d.]+[^\n]*\n+/i, "").replace(/^#{1,6}\s/gm, "### "); // h2 = release title, so notes start at h3
  return marked.parse(body, { async: false }) as string;
}

/** Highlights of a release as inline HTML (our own release notes, published on GitHub). */
export function highlightsHtml(md: string, lang: string, max: number) {
  const h = highlights(md, lang);
  const inline = (s: string) => marked.parseInline(s, { async: false }) as string;
  return { intro: inline(h.intro), items: h.items.slice(0, max).map(inline) };
}

export function formatSize(bytes: number, lang: string) {
  const mb = bytes / 1e6; // SI megabytes (1 MB = 10^6 bytes); the exact byte count is shown next to it
  return `${mb.toLocaleString(lang === "it" ? "it-IT" : "en-US", { maximumFractionDigits: mb < 10 ? 1 : 0 })} MB`;
}

export const formatBytes = (bytes: number, lang: string) => bytes.toLocaleString(lang === "it" ? "it-IT" : "en-US");

export function formatDate(iso: string, lang: string) {
  return new Date(iso).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
