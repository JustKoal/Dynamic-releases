// Authentic captures of the current native interface (Dynamic 0.12.2), keyed by language: src/assets/app/<lang>/<name>.webp.
// Produced with scripts/keyshot.mjs from the smoke-test captures (isolated profile, demo data, control backdrop).
import type { ImageMetadata } from "astro";
import type { Lang } from "../i18n";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/app/*/*.webp", { eager: true });

export function app(lang: Lang, name: string): ImageMetadata {
  const hit = files[`../assets/app/${lang}/${name}.webp`] ?? files[`../assets/app/en/${name}.webp`];
  if (!hit) throw new Error(`Missing app capture: ${lang}/${name}`);
  return hit.default;
}
