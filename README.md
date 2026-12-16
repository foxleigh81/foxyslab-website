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

Recorded Wed, 16 Dec 2026 17:16:41 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 (+8) | 100 | 100 | 100 | 716 ms | 0 | 9 ms | 0 |
| desktop | `/about` | 90 (-10) | 100 | 100 | 100 | 2.1 s | 0 | 2 ms | 0 |
| desktop | `/blog` | 100 (+8) | 100 | 100 | 100 | 525 ms | 0 | 3 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 540 ms | 0 | 1 ms | 0 |
| desktop | `/videos` | 66 (-8) | 100 | 100 | 100 | 2.1 s | 0.926 | 0 ms | 0 |
| mobile | `/` | 92 (+5) | 100 | 100 | 100 | 2.6 s | 0 | 244 ms | 0 |
| mobile | `/about` | 92 (+8) | 100 | 100 | 100 | 2.5 s | 0 | 278 ms | 0 |
| mobile | `/blog` | 70 (-8) | 100 | 100 | 100 | 10.9 s | 0 | 252 ms | 0 |
| mobile | `/enquiries` | 93 (+11) | 100 | 100 | 100 | 1.8 s | 0 | 321 ms | 0 |
| mobile | `/videos` | 56 (+7) | 100 | 100 | 100 | 5.1 s | 0.511 | 213 ms | 0 |
