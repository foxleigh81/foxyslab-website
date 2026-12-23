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

Recorded Wed, 23 Dec 2026 13:49:52 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 99 (+9) | 100 | 100 | 100 | 851 ms | 0 | 24 ms | 0 |
| desktop | `/about` | 90 | 100 | 100 | 100 | 2.1 s | 0 | 12 ms | 0 |
| desktop | `/blog` | 100 | 100 | 100 | 100 | 702 ms | 0 | 4 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 534 ms | 0 | 9 ms | 0 |
| desktop | `/videos` | 65 (-7) | 100 | 100 | 100 | 2.2 s | 0.926 | 21 ms | 0 |
| mobile | `/` | 68 (-1) | 100 | 100 | 100 | 13.3 s | 0 | 300 ms | 0 |
| mobile | `/about` | 87 (-1) | 100 | 100 | 100 | 2.5 s | 0 | 430 ms | 0 |
| mobile | `/blog` | 78 (-10) | 100 | 100 | 100 | 4.1 s | 0 | 389 ms | 0 |
| mobile | `/enquiries` | 89 (+1) | 100 | 100 | 100 | 2.6 s | 0 | 360 ms | 0 |
| mobile | `/videos` | 55 (+9) | 100 | 100 | 100 | 5.0 s | 0.511 | 277 ms | 0 |
