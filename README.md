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

Recorded Wed, 16 Dec 2026 02:23:22 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 92 (-8) | 100 | 100 | 100 | 1.8 s | 0 | 19 ms | 0 |
| desktop | `/about` | 100 | 100 | 100 | 100 | 547 ms | 0 | 10 ms | 0 |
| desktop | `/blog` | 92 (+2) | 100 | 100 | 100 | 1.9 s | 0 | 9 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 558 ms | 0 | 7 ms | 0 |
| desktop | `/videos` | 74 (+2) | 100 | 100 | 100 | 1.1 s | 0.926 | 15 ms | 0 |
| mobile | `/` | 87 (+14) | 100 | 100 | 100 | 2.6 s | 0 | 421 ms | 0 |
| mobile | `/about` | 84 (-12) | 100 | 100 | 100 | 2.6 s | 0 | 505 ms | 0 |
| mobile | `/blog` | 78 (-9) | 100 | 100 | 100 | 3.9 s | 0 | 409 ms | 0 |
| mobile | `/enquiries` | 82 (-14) | 100 | 100 | 100 | 2.6 s | 0 | 568 ms | 0 |
| mobile | `/videos` | 49 (-11) | 100 | 100 | 100 | 5.7 s | 0.511 | 381 ms | 0 |
