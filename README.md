# EcoCharge AI — EV Charging Station Finder (Static Website)

EcoCharge AI helps an EV driver find a good charging station in Tamil Nadu.
Five agents work together and rank the stations:

1. **Location Agent** — finds stations within your chosen radius (Haversine distance)
2. **Cost Agent** — energy needed and estimated charging cost in ₹
3. **Availability Agent** — free charging points; status older than 60 minutes counts as *Unknown*, never as free
4. **Eco Agent** — solar-supported stations
5. **Recommendation Agent** — EcoScore out of 100 (distance, cost, availability, renewable) with reasons

**Views:** Find stations · AI assistant (plain-language questions) · Cost calculator · Availability

> **Sample data:** the 34 stations, prices and charger status are illustrative
> records for Tamil Nadu, not live information.

## Why this version hosts without errors

The first version was a single **Python file** (`ecocharge_web.py`) that starts a
local server on your own computer. GitHub only *stores* files, and Vercel's static
hosting looks for an `index.html` in the root — there was none, so the deploy failed.

This pack is the **same app rebuilt as a static website**: all five agents now run
in the browser in JavaScript. No Python, no server, no database, no API key, no
build step. That is why it deploys on Vercel (or GitHub Pages / Netlify) with no errors.

## Files (all in the root — no folders)

| File | What it does |
| --- | --- |
| `index.html` | Root file. Full page markup; links `style.css` and `script.js` |
| `style.css` | All design: layout, colours, dark mode, phone layout |
| `script.js` | Sample data + the five agents + all page logic |
| `README.md` | This file (project description for GitHub) |

## Upload to GitHub from your phone

1. Extract this zip first. **Do not upload the zip itself** — upload the 4 files inside.
2. Open github.com in your phone browser → **+** → **New repository**.
   Name it e.g. `EcoCharge-AI`, keep it **Public**, then **Create repository**.
   (Or open your existing repo if you already made one.)
3. Tap **Add file → Upload files**.
4. Select all 4 files (`index.html`, `style.css`, `script.js`, `README.md`) together.
   They must sit in the **root** of the repo — not inside any folder.
5. Tap **Commit changes**. If an old `.py` file is in the repo, delete it so only
   these files remain (open the file → trash icon → commit).

## Deploy on Vercel from your phone

1. Open vercel.com → **Add New → Project** → **Import** your `EcoCharge-AI` GitHub repo.
2. Settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** leave empty / off
   - **Output Directory:** leave empty / off
3. Tap **Deploy**. In about a minute you get a live link like
   `https://ecocharge-ai.vercel.app`.

If you deployed this repo before with wrong settings and still see an error:
Vercel project → **Settings → General** → set Framework Preset to `Other`, clear
Build Command and Output Directory, save, then **Deployments → ⋯ → Redeploy**.

After that, every time you upload changed files to GitHub, Vercel redeploys automatically.

## Run it on your own computer (optional)

Just double-click `index.html` — it works offline in the browser.
(Keep `style.css` and `script.js` in the same folder, or the design/logic won't load.)

## Tech

HTML · CSS · JavaScript (no libraries, no build tools) · GitHub · Vercel
