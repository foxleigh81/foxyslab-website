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

Recorded Tue, 29 Dec 2026 15:02:31 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 (+15) | 100 | 100 | 100 | 575 ms | 0 | 6 ms | 0 |
| desktop | `/about` | 100 (+12) | 100 | 100 | 100 | 512 ms | 0 | 5 ms | 0 |
| desktop | `/blog` | 90 (-10) | 100 | 100 | 100 | 2.1 s | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 99 (-1) | 100 | 100 | 100 | 852 ms | 0 | 1 ms | 0 |
| desktop | `/videos` | 70 (-4) | 100 | 100 | 100 | 1.6 s | 0.926 | 2 ms | 0 |
| mobile | `/` | 96 (+23) | 100 | 100 | 100 | 2.5 s | 0 | 143 ms | 0 |
| mobile | `/about` | 95 | 100 | 100 | 100 | 2.5 s | 0 | 197 ms | 0 |
| mobile | `/blog` | 92 (-2) | 100 | 100 | 100 | 2.5 s | 0 | 267 ms | 0 |
| mobile | `/enquiries` | 92 (-2) | 100 | 100 | 100 | 2.6 s | 0 | 252 ms | 0 |
| mobile | `/videos` | 58 | 100 | 100 | 100 | 5.1 s | 0.511 | 166 ms | 0 |
