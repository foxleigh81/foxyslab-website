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

Recorded Mon, 28 Dec 2026 16:38:41 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 85 (-15) | 100 | 100 | 100 | 2.7 s | 0 | 0 ms | 0 |
| desktop | `/about` | 88 (-12) | 100 | 100 | 100 | 2.3 s | 0 | 0 ms | 0 |
| desktop | `/blog` | 100 | 100 | 100 | 100 | 818 ms | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 530 ms | 0 | 0 ms | 0 |
| desktop | `/videos` | 74 (+2) | 100 | 100 | 100 | 1.1 s | 0.926 | 0 ms | 0 |
| mobile | `/` | 73 (-19) | 100 | 100 | 100 | 11.6 s | 0 | 148 ms | 0 |
| mobile | `/about` | 95 (+4) | 100 | 100 | 100 | 1.7 s | 0 | 238 ms | 0 |
| mobile | `/blog` | 94 (+1) | 100 | 100 | 100 | 2.6 s | 0 | 184 ms | 0 |
| mobile | `/enquiries` | 94 (+3) | 100 | 100 | 100 | 2.5 s | 0 | 205 ms | 0 |
| mobile | `/videos` | 58 (+1) | 100 | 100 | 100 | 5.2 s | 0.511 | 129 ms | 0 |
