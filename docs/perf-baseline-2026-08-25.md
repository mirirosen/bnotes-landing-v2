# Performance Baseline — pre-redesign (P2 / M1 first task)

**Date:** 2026-08-25 · **URL:** https://bnotes.ai (live, Firebase site `bnotes-live`) · **Profile:** Lighthouse mobile, simulated Slow-4G, headless Chrome (canonical profile per sealed PerformanceBudget) · **Lineage:** decision_revision_hash `0857d43e…c852c522`

## Results vs sealed budget (P1)

| Metric | Budget | Baseline | Status |
|---|---|---|---|
| Performance score | — | 94 | ℹ |
| LCP (mobile) | ≤ 2200 ms | **2571 ms** | ❌ +371 ms |
| Total transfer | ≤ 1.2 MB | 637 KB | ✅ 53% |
| JS transfer | ≤ 120 KB | **138.5 KB** | ❌ +15.6 KB |
| Eager video | 0 | **1** (`/media/hero/hero-motion-portrait.mp4`, 186 KB) | ❌ |
| CLS | — | 0 | ✅ |
| TBT | — | 27 ms | ✅ |
| FCP / Speed Index | — | 1146 ms / 4676 ms | ℹ |

## Findings
1. **Eager hero video** `hero-motion-portrait.mp4` (186 KB, autoloaded) — direct violation of the 0-eager-video budget; the T2 redesign replaces the hero with DOM/SVG, removing it structurally.
2. **JS 138.5 KB > 120 KB** — main chunk 61 KB + 9 more; redesign should tree-shake/split to get under budget.
3. **LCP 2571 ms > 2200 ms** — hero media + font chain; expected to pass once (1) lands and LCP element becomes text/DOM.
4. Fonts: 6 woff2 files, 126 KB total — candidate for subsetting/preload of the LCP-critical face only.

## Tooling added (this commit)
- `budgets.json` — Lighthouse resource budgets (total 1200 KB, script 120 KB, media count 0).
- `lighthouserc.json` — LHCI: 3 mobile runs vs https://bnotes.ai, assertions for LCP ≤2200 ms / total ≤1.2 MB / script ≤120 KB, filesystem report output.
- `package.json`: `npm run perf:baseline` (one-off report) · `npm run perf:ci` (LHCI autorun).
- Raw reports: session scratchpad `baseline-bnotes.report.{json,html}` (this run); future runs land in `.lighthouseci/` (gitignored).

## Incident (25.8, evening): "the old design came back" — root cause
Next 16 static-export **CSS chunk filenames are stable across builds while
their content changes** (verified: two consecutive builds, identical names,
different bytes), and the local `serve` sent no Cache-Control — so browsers
kept applying a cached old stylesheet to fresh markup, collapsing pages to
base styles ("old design"). Fix: `public/serve.json` now ships
`Cache-Control: no-store` into every build for local preview.
**Production landmine:** firebase.json must send `no-cache` (revalidate) for
`/_next/static/chunks/*.css` — they are NOT content-hashed, so immutable
caching there would reproduce this bug for real users on every deploy.
