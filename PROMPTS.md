# Prompts Used — Space Weather Alert Analyzer

PromptWars × 7Blocks build log. Prompts executed in sequence on 9 Dec 2026 (organizer "Start building NOW" update, 08:52 IST; submission window 10 Dec 08:00–17:00 IST). Logged verbatim.

## Prompt 1 — Data layer
> Build a single-page app that fetches NOAA SWPC JSON feeds (Kp index, solar wind, alerts) with fetch(), handles CORS/failure with a baked-in sample fallback clearly labelled, and normalizes everything into one state object. No frameworks beyond vanilla JS + Chart.js via CDN.

Implementation notes: six SWPC feeds wired (Kp, Kp forecast, alerts, R/S/G scales, RTSW wind, RTSW mag). RTSW arrays filtered `active == true` then max `time_tag` (arrays are not time-sorted). Per-feed fallback to labelled sample; banner appears only when a sample is actually used.

## Prompt 2 — Severity engine
> Add a severity model: map Kp 0–9 to G-scale (G0–G5) with plain-language labels (Quiet / Unsettled / Storm…), compute a 0–100 'space weather score', and derive impact cards: GPS accuracy, HF radio, power grid, flights, aurora visibility (latitude estimate from Kp).

Implementation notes: G mapping Kp5→G1 … Kp9→G5. Score = Kp×8 + forecast-peak uplift + wind term + southward-Bz term, clamped 0–100 (unit-checked: quiet day ≈19, G3 storm scenario ≈82). Six impact cards incl. satellites; aurora latitude ≈ 67 − Kp×2.2 with India-specific honesty note.

## Prompt 3 — UI
> Design a dark mission-control dashboard: big status hero (score + G-scale + one-line verdict), impact cards grid, 3-day Kp timeline chart, alerts feed, 'what changed in the last 24h' strip. Mobile-first, accessible contrast, no stock photos.

Implementation notes: hero verdict + SVG score ring, 4 KPI tiles, impact grid, Chart.js timeline with Kp-5 threshold line, 24h strip, alerts feed, R/S/G table, "What would change this verdict?" thresholds (quiet-day storytelling).

## Prompt 4 — Explainer
> Add a 'Explain like I'm not a scientist' toggle that rewrites every technical term into one plain sentence, plus a glossary drawer (Kp, CME, solar wind, Bz).

Implementation notes: toggle rewrites verdict + all impact cards into one-sentence plain versions; glossary table covers Kp, G-scale, solar wind, Bz, CME, R/S scales.

## Prompt 5 — Polish
> Add loading skeletons, last-updated timestamps with IST conversion, share-card meta tags, and a README with screenshots, problem statement, prompts used, and data-source credits.

Implementation notes: skeleton shimmer on load, IST (Asia/Kolkata) timestamps everywhere, OG/Twitter meta, README.md + this file, screenshots/ folder for submission captures. Auto-refresh every 15 min + manual refresh button.

## Verification performed
- All six SWPC endpoints re-verified HTTP 200 on 9 Dec 2026.
- Severity/score functions unit-checked (G boundaries 0/0/1/2/3/4/5 at Kp 0/4.9/5/6/7/8/9).
- Strict-judge flaw pass: see submission notes (quiet-day honesty, no exaggerated risk, sample-data labelling, aurora-estimate caveats, not-for-operational-use disclaimer).
