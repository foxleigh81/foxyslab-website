/**
 * Image widths, and where pre-sized copies of local images live.
 *
 * Nothing on this site is resized on request any more. Vercel's image
 * optimiser has a monthly allowance, and once it ran out every image it hadn't
 * already cached failed with HTTP 402. Instead:
 *
 * - local images under /images are resized at build time, by
 *   scripts/generate-image-sizes.mjs, to every width below;
 * - YouTube thumbnails use the fixed sizes YouTube already serves;
 * - Fourthwall images are signed URLs at a fixed width, so they're used as-is.
 *
 * lib/image-loader.ts maps each `next/image` request onto those. These widths
 * are also next.config.ts's `imageSizes`/`deviceSizes`, so the loader is only
 * ever asked for a width that has been generated. Every width added here is
 * another file per local image, so keep the list short.
 *
 * Plain JS so the build script can import it without a compile step.
 */

/** Widths for images with a small fixed `sizes` (logos, avatars). */
export const IMAGE_SIZES = [96, 192, 384];

/** Widths for images sized against the viewport. */
export const DEVICE_SIZES = [640, 828, 1200, 1920, 2560];

export const ALL_SIZES = [...IMAGE_SIZES, ...DEVICE_SIZES];

/** Where pre-sized copies are written, under public/. Gitignored. */
export const SIZED_DIR = "_sized";

/** Pre-generated already, as AVIF and WebP; see lib/hero-backdrop.mjs. */
const EXCLUDED = /^\/images\/backdrop\//;

/**
 * Whether a `src` is a local raster image that gets pre-sized copies. SVGs
 * scale on their own, and remote images aren't ours to resize.
 *
 * @param {string} src
 */
export function isSizable(src) {
  return (
    src.startsWith("/images/") &&
    !EXCLUDED.test(src) &&
    /\.(webp|png|jpe?g|avif)$/i.test(src)
  );
}

/**
 * The URL of a local image's copy at a given width, e.g.
 * `/images/blog/post/hero.webp` at 640 → `/_sized/images/blog/post/hero.webp-640.webp`.
 * Always WebP. The original extension stays in the name, so `logo.png` and
 * `logo.webp` don't overwrite each other's copies. A source narrower than
 * `width` is copied at its own size, not enlarged, so every width has a file.
 *
 * @param {string} src
 * @param {number} width
 */
export function sizedPath(src, width) {
  return `/${SIZED_DIR}${src}-${width}.webp`;
}

/**
 * The reverse of `sizedPath`: the original image a pre-sized copy was made
 * from, e.g. `/_sized/images/blog/post/hero.webp-640.webp` →
 * `/images/blog/post/hero.webp`. Any other path is returned unchanged.
 * Lets failure reports group every width of one image together.
 *
 * @param {string} path
 */
export function originalPath(path) {
  const prefix = `/${SIZED_DIR}/`;
  if (!path.startsWith(prefix)) return path;
  return path.slice(prefix.length - 1).replace(/-\d+\.webp$/, "");
}
