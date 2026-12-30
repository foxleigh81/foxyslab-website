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

Recorded Wed, 30 Dec 2026 14:21:00 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 | 100 | 100 | 100 | 684 ms | 0 | 8 ms | 0 |
| desktop | `/about` | 100 | 100 | 100 | 100 | 657 ms | 0 | 7 ms | 0 |
| desktop | `/blog` | 100 (+10) | 100 | 100 | 100 | 644 ms | 0 | 11 ms | 0 |
| desktop | `/enquiries` | 100 (+1) | 100 | 100 | 100 | 668 ms | 0 | 6 ms | 0 |
| desktop | `/videos` | 72 (+2) | 100 | 100 | 100 | 1.4 s | 0.926 | 1 ms | 0 |
| mobile | `/` | 88 (-8) | 100 | 100 | 100 | 2.3 s | 0 | 412 ms | 0 |
| mobile | `/about` | 89 (-6) | 100 | 100 | 100 | 2.6 s | 0 | 340 ms | 0 |
| mobile | `/blog` | 91 (-1) | 100 | 100 | 100 | 2.5 s | 0 | 298 ms | 0 |
| mobile | `/enquiries` | 89 (-3) | 100 | 100 | 100 | 2.6 s | 0 | 344 ms | 0 |
| mobile | `/videos` | 54 (-4) | 100 | 100 | 100 | 5.9 s | 0.511 | 187 ms | 0 |
