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

Recorded Fri, 01 Jan 2027 15:00:05 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 96 (+7) | 100 | 100 | 100 | 1.3 s | 0 | 0 ms | 0 |
| desktop | `/about` | 100 | 100 | 100 | 100 | 543 ms | 0 | 0 ms | 0 |
| desktop | `/blog` | 99 | 100 | 100 | 100 | 852 ms | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 553 ms | 0 | 0 ms | 0 |
| desktop | `/videos` | 74 (+1) | 100 | 100 | 100 | 1.1 s | 0.926 | 0 ms | 0 |
| mobile | `/` | 73 (-22) | 100 | 100 | 100 | 11.5 s | 0 | 145 ms | 0 |
| mobile | `/about` | 94 | 100 | 100 | 100 | 2.4 s | 0 | 243 ms | 0 |
| mobile | `/blog` | 97 (+13) | 100 | 100 | 100 | 2.4 s | 0 | 143 ms | 0 |
| mobile | `/enquiries` | 94 (+1) | 100 | 100 | 100 | 2.4 s | 0 | 236 ms | 0 |
| mobile | `/videos` | 49 (-8) | 100 | 100 | 100 | 11.0 s | 0.782 | 145 ms | 0 |
