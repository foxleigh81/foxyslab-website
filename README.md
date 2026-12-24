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

Recorded Thu, 24 Dec 2026 13:54:05 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 99 | 100 | 100 | 100 | 824 ms | 0 | 13 ms | 0 |
| desktop | `/about` | 100 (+10) | 100 | 100 | 100 | 554 ms | 0 | 15 ms | 0 |
| desktop | `/blog` | 99 (-1) | 100 | 100 | 100 | 847 ms | 0 | 7 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 551 ms | 0 | 10 ms | 0 |
| desktop | `/videos` | 73 (+8) | 100 | 100 | 100 | 1.2 s | 0.926 | 7 ms | 0 |
| mobile | `/` | 92 (+24) | 100 | 100 | 100 | 2.6 s | 0 | 261 ms | 0 |
| mobile | `/about` | 87 | 100 | 100 | 100 | 2.5 s | 0 | 423 ms | 0 |
| mobile | `/blog` | 88 (+10) | 100 | 100 | 100 | 2.5 s | 0 | 390 ms | 0 |
| mobile | `/enquiries` | 91 (+2) | 100 | 100 | 100 | 1.8 s | 0 | 360 ms | 0 |
| mobile | `/videos` | 52 (-3) | 100 | 100 | 100 | 5.3 s | 0.782 | 240 ms | 0 |
