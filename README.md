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

Recorded Sat, 26 Dec 2026 13:03:22 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 99 | 100 | 100 | 100 | 830 ms | 0 | 22 ms | 0 |
| desktop | `/about` | 100 (+12) | 100 | 100 | 100 | 538 ms | 0 | 4 ms | 0 |
| desktop | `/blog` | 99 (-1) | 100 | 100 | 100 | 942 ms | 0 | 8 ms | 0 |
| desktop | `/enquiries` | 99 (-1) | 100 | 100 | 100 | 843 ms | 0 | 7 ms | 0 |
| desktop | `/videos` | 74 (+12) | 100 | 100 | 100 | 1.2 s | 0.926 | 7 ms | 0 |
| mobile | `/` | 68 (+11) | 100 | 100 | 100 | 11.8 s | 0 | 304 ms | 0 |
| mobile | `/about` | 89 (+22) | 100 | 100 | 100 | 2.4 s | 0 | 356 ms | 0 |
| mobile | `/blog` | 88 (+3) | 100 | 100 | 100 | 2.5 s | 0 | 391 ms | 0 |
| mobile | `/enquiries` | 88 (+1) | 100 | 100 | 100 | 2.6 s | 0 | 369 ms | 0 |
| mobile | `/videos` | 53 (-1) | 100 | 100 | 100 | 5.4 s | 0.511 | 284 ms | 0 |
