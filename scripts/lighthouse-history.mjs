/**
 * Appends a Lighthouse run to the history kept on the `lighthouse-history`
 * branch, and rewrites that branch's README with the latest results.
 *
 *   node scripts/lighthouse-history.mjs --reports <dir> --history <dir>
 *
 * --reports  A directory of `lhci upload --target=filesystem` outputs, one per
 *            form factor (e.g. reports/mobile, reports/desktop). Only each
 *            page's representative (median) run is recorded.
 * --history  A checkout of the history branch. Records go to
 *            lighthouse.jsonl, one JSON object per line, oldest first.
 *
 * Prints a Markdown summary for the GitHub job summary, and writes
 * `failed_images=<count>` to $GITHUB_OUTPUT so the workflow can fail (and
 * GitHub can email) when a page has a dead image.
 *
 * Run by .github/workflows/lighthouse-history.yml.
 */
import { appendFile, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { renderFailedImages, renderTable, toRecord } from "../lib/lighthouse-history.mjs";

const { values } = parseArgs({
  options: { reports: { type: "string" }, history: { type: "string" } },
});
if (!values.reports || !values.history) {
  console.error("Usage: lighthouse-history.mjs --reports <dir> --history <dir>");
  process.exit(1);
}

const context = {
  commit: process.env.GITHUB_SHA ?? null,
  trigger: process.env.GITHUB_EVENT_NAME ?? "manual",
};

const newRecords = [];
for (const entry of await readdir(values.reports, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const dir = path.join(values.reports, entry.name);
  const manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8"));
  const load = async (run) =>
    JSON.parse(await readFile(path.join(dir, path.basename(run.jsonPath)), "utf8"));
  for (const run of manifest.filter((r) => r.isRepresentativeRun)) {
    // Scores come from the median run; failed images from every run.
    const allRuns = await Promise.all(manifest.filter((r) => r.url === run.url).map(load));
    newRecords.push(toRecord(await load(run), context, allRuns));
  }
}
if (newRecords.length === 0) {
  console.error(`No Lighthouse results found under ${values.reports}`);
  process.exit(1);
}

const historyFile = path.join(values.history, "lighthouse.jsonl");
await appendFile(historyFile, newRecords.map((r) => JSON.stringify(r)).join("\n") + "\n");

const allRecords = (await readFile(historyFile, "utf8"))
  .split("\n")
  .filter(Boolean)
  .map((line) => JSON.parse(line));

const failed = renderFailedImages(newRecords);
const failedCount = newRecords.reduce((n, r) => n + r.failedImages.length, 0);

await writeFile(
  path.join(values.history, "README.md"),
  `# Lighthouse history

Lighthouse scores for https://www.foxyslab.com, recorded by
\`.github/workflows/lighthouse-history.yml\` on \`main\`: daily, after each
production deploy, and on demand. Each page is run three times per device:
scores come from the median run, and failed images from all three.

Every run is a line in [\`lighthouse.jsonl\`](lighthouse.jsonl): category
scores (0–100), lab metrics (milliseconds, CLS unitless) and any images that
failed or never finished. Load it into anything that reads JSON Lines to
chart it.

This branch is written by the workflow. Don't edit it by hand, and don't merge
it into \`main\`.

## Latest results

Recorded ${new Date(newRecords[0].date).toUTCString()}. The number in brackets is the
change in performance score since the previous run.

${renderTable(allRecords)}
${failed ? `\n${failed}\n` : ""}`
);

console.log(`## Lighthouse: production\n\n${renderTable(newRecords)}\n`);
if (failed) console.log(`${failed}\n`);

if (process.env.GITHUB_OUTPUT) {
  await appendFile(process.env.GITHUB_OUTPUT, `failed_images=${failedCount}\n`);
}
