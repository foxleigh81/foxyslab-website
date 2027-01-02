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

Recorded Sat, 02 Jan 2027 13:43:58 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 (+4) | 100 | 100 | 100 | 692 ms | 0 | 5 ms | 0 |
| desktop | `/about` | 99 (-1) | 100 | 100 | 100 | 916 ms | 0 | 0 ms | 0 |
| desktop | `/blog` | 100 (+1) | 100 | 100 | 100 | 584 ms | 0 | 6 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 591 ms | 0 | 1 ms | 0 |
| desktop | `/videos` | 74 | 100 | 100 | 100 | 1.1 s | 0.926 | 2 ms | 0 |
| mobile | `/` | 91 (+18) | 100 | 100 | 100 | 2.7 s | 0 | 254 ms | 0 |
| mobile | `/about` | 93 (-1) | 100 | 100 | 100 | 2.2 s | 0 | 280 ms | 0 |
| mobile | `/blog` | 83 (-14) | 100 | 96 | 100 | 3.6 s | 0 | 331 ms | 0 |
| mobile | `/enquiries` | 92 (-2) | 100 | 100 | 100 | 2.5 s | 0 | 272 ms | 0 |
| mobile | `/videos` | 49 | 100 | 100 | 100 | 5.6 s | 0.511 | 376 ms | 0 |
