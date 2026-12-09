# Space Weather Alert Analyzer ☀️

**Space weather, translated.** A live dashboard that turns NOAA space-weather data into plain-language alerts about what it means for GPS, flights, power grids, radio — and whether you might see aurora tonight.

Built by **Swarnnim Agnihotri** for **PromptWars × 7Blocks** (Problem #4: Space Weather Alert Analyzer).

## Live demo
**https://swarnnim.github.io/space-weather-alert-analyzer/** (GitHub Pages, publicly accessible)

![Desktop hero — verdict, score and impact cards](screenshots/desktop-hero.png)
![3-day Kp timeline chart](screenshots/desktop-chart.png)

## The problem
Space-weather alerts exist (NOAA SWPC), but they speak in Kp indices, G-scales and Bz values. A traveller, pilot, farmer using GPS, or aurora-chaser cannot answer the only question that matters: **"Should I care today, and what does it change for me?"**

## What this app does
- **5-second verdict hero** — current Kp, G-scale (G0–G5), a 0–100 activity score, and a one-line plain-language verdict (quiet days are honestly reported as quiet).
- **Impact cards** — GPS/navigation, HF radio, power grids, polar flights, aurora tonight (Kp-based latitude estimate), satellites — each with a NOAA-grounded impact level.
- **3-day Kp timeline chart** — observed + forecast, with the Kp 5 (G1 storm) threshold marked.
- **Last-24-hours strip** + **"What would change this verdict?"** thresholds table, so a quiet day still tells a useful story.
- **Live NOAA alerts feed** and **R/S/G scales table** (today + 2 forecast days).
- **"Explain like I'm not a scientist" toggle** + glossary (Kp, CME, solar wind, Bz).
- IST timestamps, loading skeletons, mobile-first dark mission-control UI, accessible contrast, keyboard focus states.

## Data sources (free, keyless — NOAA SWPC)
All fetched live in the browser; every endpoint returns `Access-Control-Allow-Origin: *`:
- Kp observed: `products/noaa-planetary-k-index.json`
- Kp forecast: `products/noaa-planetary-k-index-forecast.json`
- Alerts: `products/alerts.json`
- R/S/G scales: `products/noaa-scales.json`
- Solar wind (RTSW): `json/rtsw/rtsw_wind_1m.json` (filtered `active=true`, max `time_tag`)
- IMF/Bz (RTSW): `json/rtsw/rtsw_mag_1m.json` (same filtering)

Base: `https://services.swpc.noaa.gov/`. If a feed is unreachable, a clearly-labelled baked-in sample is shown for that panel — the page never renders empty.

## How the score works
`score = Kp×8 + forecast-peak uplift + solar-wind term (above 350 km/s) + southward-Bz term`, clamped 0–100. G-scale: Kp 5→G1, 6→G2, 7→G3, 8→G4, 9→G5. Aurora latitude ≈ `67 − Kp×2.2` (rule-of-thumb equatorward boundary; visibility also needs darkness/clear skies).

## Tech
Vanilla HTML/CSS/JS + Chart.js (CDN). No build step, no API keys, no backend. Open `index.html` or serve statically.

## Prompts Used
See [PROMPTS.md](PROMPTS.md) — every build prompt logged verbatim, in sequence.

## Screenshots
See `screenshots/` — desktop hero, 3-day chart, and mobile hero, captured against live NOAA data on 9 Dec 2026.

## Honesty notes
Not an official NOAA product. For awareness only — not for operational, aviation or safety decisions. Aurora estimates are approximate. Risk is never exaggerated: thresholds are shown so users can see exactly what would change the verdict.

## Credits
Data: NOAA Space Weather Prediction Center. Built with AI assistance (PromptWars format) — prompts in PROMPTS.md.
