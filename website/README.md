# Dynamic website

Static site for **Dynamic**, published at <https://justkoal.github.io/Dynamic-releases/> (English at the root, Italian under `/it/`).
Built with [Astro](https://astro.build) and deployed to GitHub Pages by [`.github/workflows/website.yml`](../.github/workflows/website.yml).

## Local development

```sh
cd website
npm ci
npm run dev        # http://localhost:4321/Dynamic-releases/
npm run build      # output in dist/
node scripts/check-links.mjs   # fails on broken internal links, missing lang/canonical/hreflang
node scripts/check-pages.mjs   # per page and width: overflow, alt text, names, contrast, tap targets (headless Edge)
node scripts/test-carousel.mjs # Companion gallery carousel on a phone viewport: swipe, buttons, dots, keyboard, reduced motion
node scripts/capture-pages.mjs <out> --pages=all --widths=1440,390 --langs=en,it --eval-file=scripts/spacing-probe.js   # boxes that touch or overlap
node scripts/capture-pages.mjs <out> --pages=/,/features/ --widths=1440,390   # evidence: consecutive full-page segments + manifest.json
node scripts/verify-coverage.mjs <out>   # the segments cover each page with no gap, overlap or duplicate
node scripts/verify-shots.mjs <en-folder> <it-folder>   # processed app captures vs. the originals (no tint, no halo)
```

## Where things live

| What | Where |
|---|---|
| UI copy (both languages, same shape) | `src/i18n/en.ts`, `src/i18n/it.ts` |
| Guides | `src/content/docs/<en\|it>/<slug>.md` (same slug in both languages) |
| Pages | `src/pages/[...lang]/` (English = no prefix, Italian = `it/`) |
| Design tokens and global styles | `src/styles/global.css` |
| Screenshots (synthetic data only) | `src/assets/shots/` |
| Release data (read at build time) | `src/lib/releases.ts` + `src/lib/normalize.ts`, fallback snapshot `src/data/releases.json` |
| Download buttons (Windows and Android, every page) | `src/components/DownloadButtons.astro` |
| Feature categories | `features.groups` in the dictionaries: every `features.sections` id belongs to one group, or the build fails |
| Google Search Console verification (keep name and content unchanged) | `public/googlea14030c7174ada9e.html` (skipped by `check-links.mjs`) |

## Releases

Windows and Android versions, titles, dates, download links, sizes, SHA-256, the home page "latest release" card and the changelog come from the GitHub Releases API **at build time**; the browser never calls the API.
When a release is published, edited, or deleted, [`.github/workflows/website.yml`](../.github/workflows/website.yml) automatically runs a `redispatch` job on `main` (`gh workflow run website.yml --ref main`) so GitHub Pages always deploys from the protected `main` branch. You can still trigger `workflow_dispatch` on `main` manually if needed. If the API is unreachable, the committed snapshot is used (refresh it with `node scripts/update-snapshot.mjs`). The workflow only reads releases: it never changes `latest.json`, `android-feed`, installers or signatures.

- `normalize()` keeps stable `v*` releases (Windows) and `android-v*` pre-releases with an APK (Android): the two versions are independent.
  Never hard-code a version, date, size or link in the pages. Only "Dynamic 0.10.1 or later", the minimum for the Android app, is fixed text.
- Release notes need `## Italiano` and `## English`, with a short paragraph and bullets that open with their main point: the home page shows
  the paragraph and the first sentence of the first three bullets. The title is the part of the release name after " — ".
- `node scripts/check-releases.mjs` checks these rules.

## Video

Optimised copies live in `public/media/`. The 68-second tour has an H.264 faststart version, a VP9/Opus version, a poster and English subtitles. The site also includes the full presentation, the real-scale hero clip and three muted previews.
They are generated from the promo project's renders with its `scripts/web-media.mjs` (Remotion's bundled ffmpeg, no installs);
the original exports stay in the promo project. The historical 0.3.1 presentation remains attached to its original release.

Playback rules: the tour never autoplays (`preload="none"`, native controls after the first click); previews load only when visible,
play muted, pause off-screen or in a background tab, and stay on their poster with `prefers-reduced-motion` or Save-Data
(`src/components/Loop.astro` + the script in `src/layouts/Base.astro`).

## Layout rules

- Edge-to-edge media in a padded card: use the bento's `.tile-media` (it sets `width: calc(100% + 2 * var(--pad))`). Negative
  margins alone are not enough when the element is the `<img>` itself, because `max-width: 100%` keeps it at the content width.
- Grids must not leave holes: `.grid-3`/`.grid-4` stretch a lone last card across the row; the home bento pairs tiles of
  similar height on tablets (768–1080 px).
- Standalone `.link`s get a 44 px touch target from `::after`; inline code in `.prose` wraps (long hashes in release notes).
- Spacing between sibling cards comes from `--card-gap` (16 px, 20 px on phones): always larger than any gap inside a card.
  On phones bento media sit inside the card with their own corners instead of bleeding into the bottom edge.
- Files in `public/media/` keep fixed names, so reference them with `versioned()` (adds `?v=<content hash>`): GitHub Pages
  caches every file for 10 minutes. CSS and scripts are inlined and images under `_astro/` are hashed, so they never mismatch.
- Check every page at 320–430, 768–1080 and 1366–2560 px in both languages, in portrait and landscape, before pushing.

## Other scripts

- `node scripts/make-og.mjs` regenerates the social preview images (`public/og-*.png`).

## Custom domain (later)

Build with `SITE_URL=https://your.domain BASE_PATH=/` (for example as workflow env) and add the domain in the repository's Pages settings.
