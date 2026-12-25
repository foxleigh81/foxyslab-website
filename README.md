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

Recorded Fri, 25 Dec 2026 13:47:41 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 99 | 100 | 100 | 100 | 835 ms | 0 | 15 ms | 0 |
| desktop | `/about` | 88 (-12) | 100 | 100 | 100 | 2.2 s | 0 | 8 ms | 0 |
| desktop | `/blog` | 100 (+1) | 100 | 100 | 100 | 614 ms | 0 | 6 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 640 ms | 0 | 12 ms | 0 |
| desktop | `/videos` | 62 (-11) | 100 | 100 | 100 | 2.5 s | 1.104 | 9 ms | 0 |
| mobile | `/` | 57 (-35) | 100 | 100 | 100 | 8.6 s | 0 | 670 ms | 0 |
| mobile | `/about` | 67 (-20) | 100 | 100 | 100 | 10.7 s | 0 | 344 ms | 0 |
| mobile | `/blog` | 85 (-3) | 100 | 100 | 100 | 2.6 s | 0 | 455 ms | 0 |
| mobile | `/enquiries` | 87 (-4) | 100 | 100 | 100 | 2.6 s | 0 | 401 ms | 0 |
| mobile | `/videos` | 54 (+2) | 100 | 100 | 100 | 5.5 s | 0.511 | 225 ms | 0 |
