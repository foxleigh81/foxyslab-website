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

Recorded Sun, 27 Dec 2026 13:17:03 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 (+1) | 100 | 100 | 100 | 648 ms | 0 | 6 ms | 0 |
| desktop | `/about` | 100 | 100 | 100 | 100 | 657 ms | 0 | 2 ms | 0 |
| desktop | `/blog` | 100 (+1) | 100 | 100 | 100 | 628 ms | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 (+1) | 100 | 100 | 100 | 633 ms | 0 | 1 ms | 0 |
| desktop | `/videos` | 72 (-2) | 100 | 100 | 100 | 1.4 s | 0.926 | 0 ms | 0 |
| mobile | `/` | 92 (+24) | 100 | 100 | 100 | 2.7 s | 0 | 239 ms | 0 |
| mobile | `/about` | 91 (+2) | 100 | 100 | 100 | 2.6 s | 0 | 284 ms | 0 |
| mobile | `/blog` | 93 (+5) | 100 | 100 | 100 | 2.6 s | 0 | 239 ms | 0 |
| mobile | `/enquiries` | 91 (+3) | 100 | 100 | 100 | 2.6 s | 0 | 274 ms | 0 |
| mobile | `/videos` | 57 (+4) | 100 | 100 | 100 | 5.4 s | 0.511 | 136 ms | 0 |
