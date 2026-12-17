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

Recorded Thu, 17 Dec 2026 13:02:52 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 | 100 | 100 | 100 | 716 ms | 0 | 4 ms | 0 |
| desktop | `/about` | 100 (+10) | 100 | 100 | 100 | 569 ms | 0 | 0 ms | 0 |
| desktop | `/blog` | 100 | 100 | 100 | 100 | 542 ms | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 596 ms | 0 | 0 ms | 0 |
| desktop | `/videos` | 72 (+6) | 100 | 100 | 100 | 1.4 s | 0.926 | 0 ms | 0 |
| mobile | `/` | 96 (+4) | 100 | 100 | 100 | 2.6 s | 0 | 110 ms | 0 |
| mobile | `/about` | 97 (+5) | 100 | 100 | 100 | 2.4 s | 0 | 124 ms | 0 |
| mobile | `/blog` | 95 (+25) | 100 | 100 | 100 | 2.4 s | 0 | 195 ms | 0 |
| mobile | `/enquiries` | 73 (-20) | 100 | 100 | 100 | 10.7 s | 0 | 142 ms | 0 |
| mobile | `/videos` | 57 (+1) | 100 | 100 | 100 | 5.7 s | 0.511 | 119 ms | 0 |
