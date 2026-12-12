/**
 * Widths the homepage hero backdrop is pre-generated at. Shared by
 * `scripts/generate-hero-backdrop.mjs`, which writes the files, and the
 * homepage, which builds its `srcset` from them, so the two can't drift.
 */
export const HERO_BACKDROP_WIDTHS = [640, 828, 1080, 1200, 1920, 2560, 3840];

/** @param {"avif" | "webp"} format */
export function heroBackdropSrcSet(format) {
  return HERO_BACKDROP_WIDTHS.map(
    (w) => `/images/backdrop/backdrop-${w}.${format} ${w}w`
  ).join(", ");
}
