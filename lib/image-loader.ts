import type { ImageLoaderProps } from "next/image";
import { isSizable, sizedPath } from "./image-sizes.mjs";

/**
 * The site-wide `next/image` loader (`images.loaderFile` in next.config.ts).
 *
 * It points every image at a file that already exists, so nothing goes
 * through Vercel's on-request image optimiser. See lib/image-sizes.mjs for
 * why. `quality` is ignored: local copies are encoded once, at build time.
 */

const YOUTUBE_THUMBNAIL =
  /^https:\/\/(?:i\.ytimg\.com|img\.youtube\.com)\/vi\/([\w-]+)\/(\w+)\.jpg$/;

/**
 * YouTube serves every thumbnail at fixed sizes. `mqdefault` (320×180) and
 * `hqdefault` (480×360) exist for every video. `sddefault` (640×480) exists
 * whenever `maxresdefault` (1280×720) does, which is the only time we use it.
 * The 4:3 ones are letterboxed, and the cards crop them to 16:9 with
 * `object-fit: cover`, which removes the bars exactly.
 *
 * Larger requests get the size the YouTube API chose: the biggest thumbnail
 * that exists for that video.
 *
 * Each is fetched as WebP from `vi_webp/`, which YouTube publishes alongside
 * every JPEG. It's around half the size: `maxresdefault` averaged 66 KB
 * against 154 KB across all 63 videos on the site, with none missing.
 */
function youtubeThumbnail(src: string, width: number): string {
  const match = YOUTUBE_THUMBNAIL.exec(src);
  if (!match) return src;
  const [, id, name] = match;
  const size =
    width <= 320
      ? "mqdefault"
      : width <= 480
        ? "hqdefault"
        : width <= 640 && name === "maxresdefault"
          ? "sddefault"
          : name;
  return `https://i.ytimg.com/vi_webp/${id}/${size}.webp`;
}

export default function imageLoader({ src, width }: ImageLoaderProps): string {
  if (isSizable(src)) return sizedPath(src, width);
  return youtubeThumbnail(src, width);
}
