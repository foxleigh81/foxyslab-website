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

Recorded Tue, 15 Dec 2026 01:39:33 GMT. The number in brackets is the
change in performance score since the previous run.

| Device | Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Failed images |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop | `/` | 100 | 100 | 100 | 100 | 605 ms | 0 | 1 ms | 0 |
| desktop | `/about` | 100 (+1) | 100 | 100 | 100 | 554 ms | 0 | 0 ms | 0 |
| desktop | `/blog` | 90 (-10) | 100 | 100 | 100 | 2.1 s | 0 | 0 ms | 0 |
| desktop | `/enquiries` | 100 | 100 | 100 | 100 | 533 ms | 0 | 0 ms | 0 |
| desktop | `/videos` | 72 | 100 | 100 | 100 | 1.4 s | 0.926 | 0 ms | 0 |
| mobile | `/` | 73 (-23) | 100 | 100 | 100 | 10.9 s | 0 | 144 ms | 0 |
| mobile | `/about` | 96 (+1) | 100 | 100 | 100 | 2.3 s | 0 | 164 ms | 0 |
| mobile | `/blog` | 87 (-1) | 100 | 100 | 100 | 3.9 s | 0 | 147 ms | 0 |
| mobile | `/enquiries` | 96 | 100 | 100 | 100 | 2.5 s | 0 | 139 ms | 0 |
| mobile | `/videos` | 60 (+4) | 100 | 100 | 100 | 5.0 s | 0.511 | 102 ms | 0 |
