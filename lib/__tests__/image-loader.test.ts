import { readFileSync } from "fs";
import { join } from "path";
import { describe, expect, it } from "vitest";
import imageLoader from "../image-loader";
import {
  ALL_SIZES,
  isSizable,
  originalPath,
  sizedPath,
} from "../image-sizes.mjs";

const load = (src: string, width: number) =>
  imageLoader({ src, width, quality: 75 });

describe("imageLoader", () => {
  it("points local images at their pre-sized copy", () => {
    expect(load("/images/blog/ha-alert-light/hero.webp", 640)).toBe(
      "/_sized/images/blog/ha-alert-light/hero.webp-640.webp"
    );
    expect(load("/images/partners/meross.png", 384)).toBe(
      "/_sized/images/partners/meross.png-384.webp"
    );
  });

  it("never sends anything to Vercel's optimiser", () => {
    const sources = [
      "/images/foxy-portrait.webp",
      "/images/partners/aqara.svg",
      "https://i.ytimg.com/vi/abc123/maxresdefault.jpg",
      "https://imgproxy.fourthwall.dev/sig/w:1920/sm:1/enc/AbCd",
    ];
    for (const src of sources) {
      for (const width of ALL_SIZES) {
        expect(load(src, width)).not.toContain("/_next/image");
      }
    }
  });

  it("leaves SVGs, the backdrop and remote non-YouTube images alone", () => {
    expect(load("/images/partners/aqara.svg", 640)).toBe(
      "/images/partners/aqara.svg"
    );
    expect(load("/images/backdrop/backdrop-1200.avif", 640)).toBe(
      "/images/backdrop/backdrop-1200.avif"
    );
    const fourthwall =
      "https://imgproxy.fourthwall.dev/sig/w:1920/sm:1/enc/AbCd";
    expect(load(fourthwall, 640)).toBe(fourthwall);
  });

  describe("YouTube thumbnails", () => {
    const maxres = "https://i.ytimg.com/vi/s1Bj5AT2YnA/maxresdefault.jpg";
    const high = "https://i.ytimg.com/vi/oldVideo_1/hqdefault.jpg";

    it("uses YouTube's own fixed sizes for small requests", () => {
      expect(load(maxres, 192)).toBe(
        "https://i.ytimg.com/vi_webp/s1Bj5AT2YnA/mqdefault.webp"
      );
      expect(load(maxres, 384)).toBe(
        "https://i.ytimg.com/vi_webp/s1Bj5AT2YnA/hqdefault.webp"
      );
    });

    it("only uses sddefault when the video has maxresdefault", () => {
      expect(load(maxres, 640)).toBe(
        "https://i.ytimg.com/vi_webp/s1Bj5AT2YnA/sddefault.webp"
      );
      // An older video without HD thumbnails may have no sddefault either.
      expect(load(high, 640)).toBe(
        "https://i.ytimg.com/vi_webp/oldVideo_1/hqdefault.webp"
      );
    });

    it("uses the size the API chose for large requests", () => {
      const webp = "https://i.ytimg.com/vi_webp/s1Bj5AT2YnA/maxresdefault.webp";
      expect(load(maxres, 1200)).toBe(webp);
      expect(load(maxres, 2560)).toBe(webp);
    });

    it("normalises the alternate host", () => {
      expect(
        load("https://img.youtube.com/vi/abc-123/maxresdefault.jpg", 96)
      ).toBe("https://i.ytimg.com/vi_webp/abc-123/mqdefault.webp");
    });
  });
});

describe("image sizes", () => {
  it("only sizes local raster images", () => {
    expect(isSizable("/images/a/b.webp")).toBe(true);
    expect(isSizable("/images/a/b.JPG")).toBe(true);
    expect(isSizable("/images/a/b.svg")).toBe(false);
    expect(isSizable("/images/backdrop/backdrop-640.webp")).toBe(false);
    expect(isSizable("/lab-coat-clips/a.webp")).toBe(false);
    expect(isSizable("https://i.ytimg.com/vi/a/b.jpg")).toBe(false);
  });

  it("maps every sized copy back to its original", () => {
    for (const src of ["/images/logo.png", "/images/blog/a-1/hero.webp"]) {
      for (const width of ALL_SIZES) {
        expect(originalPath(sizedPath(src, width))).toBe(src);
      }
    }
    expect(originalPath("/images/partners/aqara.svg")).toBe(
      "/images/partners/aqara.svg"
    );
  });

  it("keeps the source extension, so same-named images can't collide", () => {
    expect(sizedPath("/images/logo.png", 96)).not.toBe(
      sizedPath("/images/logo.webp", 96)
    );
  });

  it("is what next.config.ts uses, through the custom loader", () => {
    // If the config drifts back to the default loader, every image goes
    // through Vercel's optimiser again and breaks when its allowance runs out.
    const config = readFileSync(
      join(__dirname, "..", "..", "next.config.ts"),
      "utf8"
    );
    expect(config).toMatch(/loader:\s*"custom"/);
    expect(config).toContain('loaderFile: "./lib/image-loader.ts"');
    expect(config).toMatch(/imageSizes:\s*IMAGE_SIZES/);
    expect(config).toMatch(/deviceSizes:\s*DEVICE_SIZES/);
  });
});
