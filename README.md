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

Recorded Tue, 22 Dec 2026 14:02:11 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 90 (-8) | 100 | 100 | 100 | 2.1 s | 0 | 5 ms | 0 |
| desktop | `/about` | 90 (-10) | 100 | 100 | 100 | 2.1 s | 0 | 19 ms | 0 |
| desktop | `/blog` | 100 | 100 | 100 | 100 | 551 ms | 0 | 8 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 555 ms | 0 | 9 ms | 0 |
| desktop | `/videos` | 72 | 100 | 100 | 100 | 1.3 s | 0.926 | 16 ms | 0 |
| mobile | `/` | 69 (-22) | 100 | 100 | 100 | 11.8 s | 0 | 261 ms | 0 |
| mobile | `/about` | 88 (+1) | 100 | 100 | 100 | 2.5 s | 0 | 366 ms | 0 |
| mobile | `/blog` | 88 (+11) | 100 | 100 | 100 | 2.7 s | 0 | 371 ms | 0 |
| mobile | `/enquiries` | 88 (-1) | 100 | 100 | 100 | 2.7 s | 0 | 374 ms | 0 |
| mobile | `/videos` | 46 | 100 | 100 | 100 | 13.4 s | 0.782 | 238 ms | 0 |
