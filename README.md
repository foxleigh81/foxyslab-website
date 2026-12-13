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

Recorded Sun, 13 Dec 2026 21:34:18 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 | 100 | 100 | 100 | 754 ms | 0 | 2 ms | 0 |
| desktop | `/about` | 99 (-1) | 100 | 100 | 100 | 894 ms | 0 | 0 ms | 0 |
| desktop | `/blog` | 100 | 100 | 100 | 100 | 578 ms | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 611 ms | 0 | 0 ms | 0 |
| desktop | `/videos` | 72 (-1) | 100 | 100 | 100 | 1.3 s | 0.926 | 0 ms | 0 |
| mobile | `/` | 96 (+15) | 100 | 100 | 100 | 2.6 s | 0 | 78 ms | 0 |
| mobile | `/about` | 95 (+9) | 100 | 100 | 100 | 2.5 s | 0 | 188 ms | 0 |
| mobile | `/blog` | 88 (+7) | 100 | 100 | 100 | 3.7 s | 0 | 135 ms | 0 |
| mobile | `/enquiries` | 96 (+6) | 100 | 100 | 100 | 2.5 s | 0 | 151 ms | 0 |
| mobile | `/videos` | 56 (+3) | 100 | 100 | 100 | 5.9 s | 0.511 | 124 ms | 0 |
