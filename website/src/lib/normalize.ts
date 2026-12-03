// Pure release-data helpers shared by the site build (releases.ts) and scripts/update-snapshot.mjs. No imports, so Node can run it as is.
export interface Asset { name: string; size: number; url: string; sha256?: string }

/** A stable desktop release (tag v*), the only kind the Windows updater follows. */
export interface Release {
  tag: string;
  version: string;
  name: string;
  title: string; // "Companion Android" from "Dynamic 0.10.1 — Companion Android", empty when the release has no title
  date: string; // ISO
  url: string;
  notes: string; // markdown as published
  installer?: Asset;
  apk?: Asset; // copy of the Android app attached to the desktop release, when there is one
}

/** An Android app release (pre-release tag android-v*). Independent from the Windows versions and from both update feeds. */
export interface AndroidRelease { tag: string; version: string; date: string; url: string; apk: Asset }

export interface ReleaseData { releases: Release[]; android: AndroidRelease[] }

type ApiAsset = { name: string; size: number; browser_download_url: string; digest?: string | null };
type ApiRelease = { tag_name: string; name: string | null; html_url: string; body: string | null; draft: boolean; prerelease: boolean; published_at: string; assets: ApiAsset[] };

const asset = (r: ApiRelease, pattern: RegExp): Asset | undefined => {
  const a = r.assets.find((x) => pattern.test(x.name));
  return a && { name: a.name, size: a.size, url: a.browser_download_url, sha256: a.digest?.startsWith("sha256:") ? a.digest.slice(7) : undefined };
};
const EXE = /_x64-setup\.exe$/i;
const APK = /^Dynamic-Companion_.*\.apk$/i;
const newest = (a: { date: string }, b: { date: string }) => b.date.localeCompare(a.date);

export function normalize(list: ApiRelease[]): ReleaseData {
  const published = list.filter((r) => !r.draft);
  return {
    releases: published
      .filter((r) => !r.prerelease)
      .map((r) => ({
        tag: r.tag_name,
        version: r.tag_name.replace(/^v/, ""),
        name: r.name ?? r.tag_name,
        title: r.name?.split(" — ")[1]?.trim() ?? "",
        date: r.published_at,
        url: r.html_url,
        notes: r.body ?? "",
        installer: asset(r, EXE),
        apk: asset(r, APK),
      }))
      .sort(newest),
    android: published
      .filter((r) => r.tag_name.startsWith("android-v") && asset(r, APK))
      .map((r) => ({ tag: r.tag_name, version: r.tag_name.replace(/^android-v/, ""), date: r.published_at, url: r.html_url, apk: asset(r, APK)! }))
      .sort(newest),
  };
}

/** Release notes in one language: the "## Italiano" / "## English" section when the release has both, otherwise the notes as published.
    Sections that follow the languages (checksums) are kept in both. */
export function notesIn(md: string, lang: string) {
  const text = md.replace(/\r/g, "");
  const section = (name: string) => text.match(new RegExp(`^## ${name}[ \\t]*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m"))?.[1];
  const it = section("Italiano"), en = section("English");
  if (!it || !en) return text;
  const tail = en.match(/^(?:###\s|\|)[\s\S]*/m)?.[0] ?? "";
  return lang === "it" ? `${it.trim()}\n\n${tail}` : en;
}

/** Opening paragraph and first sentence of each bullet, for the "latest release" card. A leading "**Name.**" is kept as the item's name. */
export function highlights(md: string, lang: string) {
  const lines = notesIn(md, lang).split("\n").map((l) => l.trim());
  return {
    intro: lines.find((l) => l && !/^[-#|*]\s|^[#|]/.test(l)) ?? "",
    items: lines.filter((l) => l.startsWith("- ")).map((l) => l.slice(2).match(/^(?:\*\*[^*]+[.:]\*\*\s*)?.*?[.!?](?=\s|$)/)?.[0] ?? l.slice(2)),
  };
}
