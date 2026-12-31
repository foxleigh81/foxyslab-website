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

Recorded Thu, 31 Dec 2026 14:33:12 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 89 (-11) | 100 | 100 | 100 | 2.2 s | 0 | 0 ms | 0 |
| desktop | `/about` | 100 | 100 | 100 | 100 | 610 ms | 0 | 0 ms | 0 |
| desktop | `/blog` | 99 (-1) | 100 | 100 | 100 | 1.0 s | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 634 ms | 0 | 2 ms | 0 |
| desktop | `/videos` | 73 (+1) | 100 | 100 | 100 | 1.2 s | 0.926 | 2 ms | 0 |
| mobile | `/` | 95 (+7) | 100 | 100 | 100 | 2.6 s | 0 | 140 ms | 0 |
| mobile | `/about` | 94 (+5) | 100 | 100 | 100 | 2.5 s | 0 | 211 ms | 0 |
| mobile | `/blog` | 84 (-7) | 100 | 100 | 100 | 3.9 s | 0 | 240 ms | 0 |
| mobile | `/enquiries` | 93 (+4) | 100 | 100 | 100 | 2.5 s | 0 | 228 ms | 0 |
| mobile | `/videos` | 57 (+3) | 100 | 100 | 100 | 5.2 s | 0.511 | 169 ms | 0 |
