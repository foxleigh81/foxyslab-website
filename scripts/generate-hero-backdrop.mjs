/**
 * Pre-generate the homepage hero backdrop at fixed widths, as AVIF and WebP.
 *
 * The backdrop used to go through `next/image`, so every width was resized on
 * demand by Next's image optimiser. That made the LCP image depend on a
 * runtime step that can stall: a slow or interrupted first encode (a 3840px
 * source to AVIF, on a small CI runner) leaves that one width's request
 * hanging for the rest of the process. In CI the page's `load` event then
 * never fires and every WebKit homepage test times out. Serving fixed files
 * removes that step entirely.
 *
 * Run this after replacing `public/images/backdrop.webp`, and commit the
 * output. It is not part of the build.
 *
 *   node scripts/generate-hero-backdrop.mjs
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

import { HERO_BACKDROP_WIDTHS } from "../lib/hero-backdrop.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "public/images/backdrop.webp");
const outDir = path.join(root, "public/images/backdrop");

await mkdir(outDir, { recursive: true });

for (const width of HERO_BACKDROP_WIDTHS) {
  const resized = sharp(source).resize({ width, withoutEnlargement: true });
  await resized
    .clone()
    .avif({ quality: 50, effort: 6 })
    .toFile(path.join(outDir, `backdrop-${width}.avif`));
  await resized
    .clone()
    .webp({ quality: 75 })
    .toFile(path.join(outDir, `backdrop-${width}.webp`));
  console.log(`backdrop-${width}.{avif,webp}`);
}
