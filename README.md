# Lighthouse history

Lighthouse scores for https://www.foxyslab.com, recorded by
`.github/workflows/lighthouse-history.yml` on `main`: daily, after each
production deploy, and on demand. Each page is run three times per device:
scores come from the median run, and failed images from all three.

Every run is a line in [`lighthouse.jsonl`](lighthouse.jsonl): category
scores (0–100), lab metrics (milliseconds, CLS unitless) and any images that
failed or never finished. Load it into anything that reads JSON Lines to
chart it.

This branch is written by the workflow. Don't edit it by hand, and don't merge
it into `main`.

## Latest results

Recorded Sun, 20 Dec 2026 12:15:30 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 | 100 | 100 | 100 | 688 ms | 0 | 4 ms | 0 |
| desktop | `/about` | 99 (-1) | 100 | 100 | 100 | 916 ms | 0 | 0 ms | 0 |
| desktop | `/blog` | 100 | 100 | 100 | 100 | 606 ms | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 644 ms | 0 | 0 ms | 0 |
| desktop | `/videos` | 71 (-2) | 100 | 100 | 100 | 1.5 s | 0.926 | 0 ms | 0 |
| mobile | `/` | 94 | 100 | 100 | 100 | 2.6 s | 0 | 195 ms | 0 |
| mobile | `/about` | 93 (-3) | 100 | 100 | 100 | 2.5 s | 0 | 232 ms | 0 |
| mobile | `/blog` | 93 (+20) | 100 | 100 | 100 | 2.5 s | 0 | 231 ms | 0 |
| mobile | `/enquiries` | 96 (+3) | 100 | 100 | 100 | 1.9 s | 0 | 216 ms | 0 |
| mobile | `/videos` | 52 (-12) | 100 | 100 | 100 | 12.6 s | 0.511 | 147 ms | 0 |
