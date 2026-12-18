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

Recorded Fri, 18 Dec 2026 12:46:14 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 87 (-13) | 100 | 100 | 100 | 2.4 s | 0 | 0 ms | 0 |
| desktop | `/about` | 100 | 100 | 100 | 100 | 514 ms | 0 | 1 ms | 0 |
| desktop | `/blog` | 99 (-1) | 100 | 100 | 100 | 832 ms | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 537 ms | 0 | 1 ms | 0 |
| desktop | `/videos` | 73 (+1) | 100 | 100 | 100 | 1.3 s | 0.926 | 4 ms | 0 |
| mobile | `/` | 89 (-7) | 100 | 100 | 100 | 2.6 s | 0 | 342 ms | 0 |
| mobile | `/about` | 65 (-32) | 100 | 100 | 100 | 11.6 s | 0 | 415 ms | 0 |
| mobile | `/blog` | 88 (-7) | 100 | 100 | 100 | 2.6 s | 0 | 377 ms | 0 |
| mobile | `/enquiries` | 84 (+11) | 100 | 100 | 100 | 2.6 s | 0 | 490 ms | 0 |
| mobile | `/videos` | 53 (-4) | 100 | 100 | 100 | 5.4 s | 0.511 | 271 ms | 0 |
