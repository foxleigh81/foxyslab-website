/**
 * Turns Lighthouse results into the records kept on the `lighthouse-history`
 * branch, and renders the summaries shown there and in the workflow run.
 * Used by scripts/lighthouse-history.mjs; plain JS so it runs in CI without
 * a build step.
 */

/** Category scores, as 0–100. */
export const CATEGORIES = ["performance", "accessibility", "best-practices", "seo"];

/** Lab metrics, by Lighthouse audit id, with the unit each is recorded in. */
export const METRICS = {
  "first-contentful-paint": "ms",
  "largest-contentful-paint": "ms",
  "total-blocking-time": "ms",
  "cumulative-layout-shift": "score",
  "speed-index": "ms",
  "server-response-time": "ms",
};

/**
 * Images that came back with an error status or never finished. A request
 * that never finishes is the failure that hung the homepage backdrop, and it
 * never shows up as a 404.
 *
 * @param {any} lhr A Lighthouse result (the report JSON).
 * @returns {{ url: string, status: number | null, finished: boolean }[]}
 */
export function failedImages(lhr) {
  const items = lhr.audits?.["network-requests"]?.details?.items ?? [];
  return items
    .filter(
      (item) =>
        item.resourceType === "Image" &&
        (item.finished === false || !(item.statusCode >= 200 && item.statusCode < 400))
    )
    .map((item) => ({
      url: item.url,
      status: typeof item.statusCode === "number" && item.statusCode > 0 ? item.statusCode : null,
      finished: item.finished !== false,
    }));
}

/**
 * Failed images across every run of one page, each listed once with the
 * number of runs it failed in. Scores come from the median run alone, but a
 * failure in any run is real: an intermittent one is exactly what a quota
 * running out looks like.
 *
 * @param {any[]} lhrs Every run of the same page and form factor.
 * @returns {{ url: string, status: number | null, finished: boolean, runs: number }[]}
 */
export function failedImagesAcrossRuns(lhrs) {
  const byUrl = new Map();
  for (const lhr of lhrs) {
    // Count a run once per image, even if it requested that image twice.
    const seen = new Set();
    for (const image of failedImages(lhr)) {
      if (seen.has(image.url)) continue;
      seen.add(image.url);
      const existing = byUrl.get(image.url);
      if (existing) existing.runs++;
      else byUrl.set(image.url, { ...image, runs: 1 });
    }
  }
  return [...byUrl.values()];
}

/**
 * One history record: a single page, at one form factor, at one moment.
 *
 * @param {any} lhr The representative (median) Lighthouse result.
 * @param {{ commit?: string, trigger?: string }} context
 * @param {any[]} [allRuns] Every run of this page, for failed images.
 *   Defaults to just `lhr`.
 */
export function toRecord(lhr, context = {}, allRuns = [lhr]) {
  const page = new URL(lhr.finalDisplayedUrl ?? lhr.requestedUrl);
  const scores = {};
  for (const id of CATEGORIES) {
    const score = lhr.categories?.[id]?.score;
    scores[id] = typeof score === "number" ? Math.round(score * 100) : null;
  }
  const metrics = {};
  for (const id of Object.keys(METRICS)) {
    const value = lhr.audits?.[id]?.numericValue;
    metrics[id] =
      typeof value !== "number"
        ? null
        : METRICS[id] === "score"
          ? Math.round(value * 1000) / 1000
          : Math.round(value);
  }
  return {
    date: lhr.fetchTime,
    page: page.pathname,
    formFactor: lhr.configSettings?.formFactor ?? "mobile",
    lighthouseVersion: lhr.lighthouseVersion,
    commit: context.commit ?? null,
    trigger: context.trigger ?? null,
    runs: allRuns.length,
    scores,
    metrics,
    failedImages: failedImagesAcrossRuns(allRuns),
  };
}

const ms = (v) => (v == null ? "–" : v >= 1000 ? `${(v / 1000).toFixed(1)} s` : `${v} ms`);
const score = (v) => (v == null ? "–" : String(v));

/**
 * The latest record for each page and form factor, with the change in
 * performance score since the one before it.
 *
 * @param {ReturnType<typeof toRecord>[]} records Oldest first.
 */
export function latestByPage(records) {
  const groups = new Map();
  for (const record of records) {
    const key = `${record.formFactor} ${record.page}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(record);
  }
  return [...groups.values()]
    .map((group) => {
      const latest = group[group.length - 1];
      const previous = group[group.length - 2];
      const before = previous?.scores.performance;
      const now = latest.scores.performance;
      return {
        ...latest,
        performanceChange: before == null || now == null ? null : now - before,
      };
    })
    .sort((a, b) => a.formFactor.localeCompare(b.formFactor) || a.page.localeCompare(b.page));
}

/**
 * A Markdown table of the latest results.
 *
 * @param {ReturnType<typeof toRecord>[]} records Oldest first.
 */
export function renderTable(records) {
  const rows = latestByPage(records).map((r) => {
    const change =
      r.performanceChange == null || r.performanceChange === 0
        ? ""
        : ` (${r.performanceChange > 0 ? "+" : ""}${r.performanceChange})`;
    const images = r.failedImages.length === 0 ? "0" : `**${r.failedImages.length}**`;
    return `| ${r.formFactor} | \`${r.page}\` | ${score(r.scores.performance)}${change} | ${score(r.scores.accessibility)} | ${score(r.scores["best-practices"])} | ${score(r.scores.seo)} | ${ms(r.metrics["largest-contentful-paint"])} | ${r.metrics["cumulative-layout-shift"] ?? "–"} | ${ms(r.metrics["total-blocking-time"])} | ${images} |`;
  });
  return [
    "| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |",
    "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ...rows,
  ].join("\n");
}

/**
 * Lists every failed image in the given records, or returns "" if none.
 *
 * @param {ReturnType<typeof toRecord>[]} records
 */
export function renderFailedImages(records) {
  const lines = records.flatMap((r) =>
    r.failedImages.map(
      (img) =>
        `- \`${r.page}\` (${r.formFactor}): ${img.url} — ${img.finished ? `HTTP ${img.status ?? "error"}` : "never finished"}${img.runs != null && r.runs != null ? ` (in ${img.runs} of ${r.runs} runs)` : ""}`
    )
  );
  return lines.length ? ["### Failed images", "", ...lines].join("\n") : "";
}
