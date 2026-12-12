/**
 * Resizes every local raster image under public/images to each width in
 * lib/image-sizes.mjs, as WebP, into public/_sized/ (gitignored).
 *
 * This replaces Vercel's on-request image optimiser, which stopped serving
 * new sizes with HTTP 402 once its monthly allowance ran out. Runs before
 * `dev` and `build`, after sync-blog-assets has copied blog images into
 * public/. Copies newer than their source are left alone, so reruns are quick.
 *
 *   node scripts/generate-image-sizes.mjs
 */
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

import { ALL_SIZES, isSizable, sizedPath } from "../lib/image-sizes.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

async function mtime(file) {
  try {
    return (await stat(file)).mtimeMs;
  } catch {
    return 0;
  }
}

const jobs = [];
for await (const file of walk(path.join(publicDir, "images"))) {
  const src = "/" + path.relative(publicDir, file).split(path.sep).join("/");
  if (!isSizable(src)) continue;
  const sourceTime = await mtime(file);
  for (const width of ALL_SIZES) {
    const out = path.join(publicDir, sizedPath(src, width));
    if ((await mtime(out)) > sourceTime) continue;
    jobs.push({ file, out, width });
  }
}

let written = 0;
const CONCURRENCY = 4;
async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    await mkdir(path.dirname(job.out), { recursive: true });
    await sharp(job.file)
      .resize({ width: job.width, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(job.out);
    written++;
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

console.log(`Sized images: ${written} written, the rest up to date.`);
