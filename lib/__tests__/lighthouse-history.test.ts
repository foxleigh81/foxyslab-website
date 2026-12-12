import { describe, expect, it } from "vitest";
import {
  failedImages,
  failedImagesAcrossRuns,
  latestByPage,
  renderFailedImages,
  toRecord,
} from "../lighthouse-history.mjs";

function lhr(overrides: Record<string, unknown> = {}) {
  return {
    fetchTime: "2026-12-12T06:00:00.000Z",
    finalDisplayedUrl: "https://www.foxyslab.com/videos",
    lighthouseVersion: "12.6.1",
    configSettings: { formFactor: "mobile" },
    categories: {
      performance: { score: 0.854 },
      accessibility: { score: 1 },
      "best-practices": { score: 0.96 },
      seo: { score: 1 },
    },
    audits: {
      "largest-contentful-paint": { numericValue: 4123.7 },
      "cumulative-layout-shift": { numericValue: 0.01234 },
      "network-requests": {
        details: {
          items: [
            {
              url: "https://x/ok.avif",
              resourceType: "Image",
              statusCode: 200,
              finished: true,
            },
            {
              url: "https://x/missing.webp",
              resourceType: "Image",
              statusCode: 404,
              finished: true,
            },
            {
              url: "https://x/hangs.avif",
              resourceType: "Image",
              statusCode: -1,
              finished: false,
            },
            {
              url: "https://x/app.js",
              resourceType: "Script",
              statusCode: 500,
              finished: true,
            },
          ],
        },
      },
    },
    ...overrides,
  };
}

describe("failedImages", () => {
  it("finds images with an error status and images that never finished, and nothing else", () => {
    expect(failedImages(lhr())).toEqual([
      { url: "https://x/missing.webp", status: 404, finished: true },
      { url: "https://x/hangs.avif", status: null, finished: false },
    ]);
  });

  it("copes with a result that has no network audit", () => {
    expect(failedImages(lhr({ audits: {} }))).toEqual([]);
  });
});

describe("failedImagesAcrossRuns", () => {
  const clean = lhr({ audits: {} });

  it("keeps a failure that happened in only one run", () => {
    expect(failedImagesAcrossRuns([clean, lhr(), clean])).toEqual([
      { url: "https://x/missing.webp", status: 404, finished: true, runs: 1 },
      { url: "https://x/hangs.avif", status: null, finished: false, runs: 1 },
    ]);
  });

  it("lists each image once, with how many runs it failed in", () => {
    const failures = failedImagesAcrossRuns([lhr(), clean, lhr()]);
    expect(failures).toHaveLength(2);
    expect(failures.every((f) => f.runs === 2)).toBe(true);
  });
});

describe("toRecord", () => {
  it("takes scores from the representative run but failures from every run", () => {
    const median = lhr({ audits: {} });
    const record = toRecord(median, {}, [median, lhr(), median]);

    expect(record).toMatchObject({ runs: 3, scores: { performance: 85 } });
    expect(record.failedImages).toHaveLength(2);
    expect(renderFailedImages([record])).toContain("(in 1 of 3 runs)");
  });

  it("records the page, rounded scores, metrics and failed images", () => {
    const record = toRecord(lhr(), { commit: "abc123", trigger: "schedule" });

    expect(record).toMatchObject({
      date: "2026-12-12T06:00:00.000Z",
      page: "/videos",
      formFactor: "mobile",
      commit: "abc123",
      trigger: "schedule",
      scores: {
        performance: 85,
        accessibility: 100,
        "best-practices": 96,
        seo: 100,
      },
      metrics: {
        "largest-contentful-paint": 4124,
        "cumulative-layout-shift": 0.012,
        "total-blocking-time": null,
      },
    });
    expect(record.failedImages).toHaveLength(2);
  });
});

describe("latestByPage", () => {
  it("keeps the newest record per page and device, with the performance change", () => {
    const older = toRecord(lhr());
    const newer = toRecord(
      lhr({
        fetchTime: "2026-12-13T06:00:00.000Z",
        categories: { performance: { score: 0.9 } },
      })
    );
    const desktop = toRecord(
      lhr({ configSettings: { formFactor: "desktop" } })
    );

    const latest = latestByPage([older, desktop, newer]);

    expect(latest).toHaveLength(2);
    expect(latest[0]).toMatchObject({
      formFactor: "desktop",
      performanceChange: null,
    });
    expect(latest[1]).toMatchObject({
      formFactor: "mobile",
      date: "2026-12-13T06:00:00.000Z",
      performanceChange: 5,
    });
  });
});

describe("renderFailedImages", () => {
  it("is empty when nothing failed, and says how each image failed otherwise", () => {
    expect(renderFailedImages([toRecord(lhr({ audits: {} }))])).toBe("");

    const text = renderFailedImages([toRecord(lhr())]);
    expect(text).toContain("missing.webp — HTTP 404");
    expect(text).toContain("hangs.avif — never finished");
  });
});
