# LinkedIn post draft — PromptWars × 7Blocks (post 10 Dec, before submitting)

Post from Swarnnim Agnihotri's LinkedIn. Tag @7BLOCKS and @Hack2skill (use LinkedIn's @-mention picker so the tags resolve). Attach: hero screenshot (desktop) + mobile screenshot. Replace [LIVE LINK] and [REPO LINK] before posting; check tonight's live Kp/aurora line on the deployed page and update the second paragraph to match reality — never post a stale verdict.

---

☀️ Space weather, translated.

NOAA publishes space-weather alerts every day — but they speak in Kp indices and Bz values. So for PromptWars × 7Blocks (Problem #4: Space Weather Alert Analyzer), I built a dashboard that answers one question in 5 seconds: **should you care today?**

Tonight's verdict from the live page: [UPDATE AT POST TIME — e.g. "Quiet space weather (Kp ~2, G0) — GPS, flights and power grids all normal; aurora stays far north. The app also shows exactly what Kp would have to reach before that changes."]

What it does:
• Live NOAA SWPC data (Kp, 3-day forecast, solar wind, Bz, R/S/G scales, official alerts) — free, keyless, fetched in-browser
• A 0–100 activity score + G-scale with a plain-language verdict — quiet days reported honestly as quiet
• Impact cards for GPS, HF radio, power grids, polar flights, satellites and aurora tonight
• "Explain like I'm not a scientist" mode + glossary, so anyone can read it
• 3-day Kp chart, last-24-hours strip, and a "what would change this verdict?" thresholds table

Built solo with AI prompting (every prompt logged in the repo), vanilla JS + Chart.js, deployed as a static site.

🔗 Live: https://swarnnim.github.io/space-weather-alert-analyzer/
💻 Repo + prompts: https://github.com/swarnnim/space-weather-alert-analyzer

@7BLOCKS × @Hack2skill

#PromptWarsX7Blocks #BuildWithAI #Hack2skill #SpaceWeather #NOAA

---

## Pre-post checklist (10 Dec run)
- [ ] Deployed link opens publicly (incognito check), live data loads (not sample banner)
- [ ] Repo is public, README renders, screenshots committed
- [ ] Tonight's Kp/aurora sentence matches the live page at post time
- [ ] @7BLOCKS and @Hack2skill resolve as real mentions; hashtags exact: #PromptWarsX7Blocks #BuildWithAI #Hack2skill
- [ ] Post is public; copy the post URL for the submission form
- [ ] Submit ONCE, only when final (no edits after final submission)
