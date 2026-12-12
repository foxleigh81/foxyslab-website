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

Recorded Sat, 12 Dec 2026 12:41:37 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 | 100 | 100 | 100 | 774 ms | 0 | 8 ms | 0 |
| desktop | `/about` | 100 | 100 | 100 | 100 | 539 ms | 0 | 10 ms | 0 |
| desktop | `/blog` | 100 | 100 | 100 | 100 | 578 ms | 0 | 21 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 556 ms | 0 | 9 ms | 0 |
| desktop | `/videos` | 73 | 100 | 100 | 100 | 1.3 s | 0.926 | 14 ms | 0 |
| mobile | `/` | 81 | 100 | 100 | 100 | 3.7 s | 0 | 378 ms | 0 |
| mobile | `/about` | 86 | 100 | 100 | 100 | 2.6 s | 0 | 442 ms | 0 |
| mobile | `/blog` | 81 | 100 | 100 | 100 | 3.8 s | 0 | 319 ms | 0 |
| mobile | `/enquiries` | 90 | 100 | 100 | 100 | 2.6 s | 0 | 295 ms | 0 |
| mobile | `/videos` | 53 | 100 | 100 | 100 | 5.8 s | 0.511 | 233 ms | 0 |
