# Mapping the Nakba

A web-based interactive map documenting the ongoing Nakba through a cartographic archive of dispossession, occupation, and erasure from 1947 to the present.

- **Live Map**: [mapping-the-nakba.vercel.app](https://mapping-the-nakba.vercel.app)
- **Project Write-up**: [dmxsan.dev/projects/mapping-the-nakba](https://dmxsan.dev/projects/mapping-the-nakba/)

## Features

- **Historical map tiles** — 6 layers from Palestine Open Maps spanning the 1870s–1950s, including the 1871–77 Palestine Exploration Fund survey (pub. 1880), 1940s British Survey of Palestine sheets, 1940s RAF aerial photography, and 1951 surveys
- **Depopulated villages & site taxonomy** — 615 clustered point features in `data/villages.geojson` (532 villages, 29 cities, 22 camps, 17 neighborhoods, 8 infrastructure sites, and 7 evacuated settlements) with popups, plus 25 cities in `vue/src/data/cities.ts`
- **Interactive timeline** — 17 historical events from the Nakba (1947–49) through the First & Second Intifadas, Oslo Accords, Separation Wall, Great March of Return, and the ongoing war on Gaza & West Bank escalation (2023–26)
- **Geographic boundaries & overlays** — 14 regional boundary polygons (including Mandatory Palestine, Gaza Strip, and West Bank) and toggleable layers for the 1947 UN Partition Plan, 1949 Armistice (Green Line), East Jerusalem municipal boundary (1967), Oslo Areas (A/B/C), Separation Wall, UNRWA Refugee Camps, and overlay labels
- **Fuzzy search** — Search across events, cities, and sites with `Fuse.js` filtering
- **Region highlighting** — Selecting an event highlights and frames the relevant geographic area
- **Satellite overlay** — Esri World Imagery layer for present-day reference
- **English & Arabic labels** — English interface with Arabic event titles, site names, and Palestine basemap labeling
- **Layer controls** — Compact control panel to toggle visibility and adjust opacity per map layer

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vue 3 (Composition API) |
| Language | TypeScript |
| Map engine | MapLibre GL |
| State | Pinia |
| Search | Fuse.js |
| Build | Vite |
| Styling | Tailwind CSS |
| Analytics | Vercel Analytics |

## Data Sources

- **Historical map tiles**: [Palestine Open Maps](https://palopenmaps.org)
- **Vector basemap**: [OpenFreeMap Positron](https://openfreemap.org)
- **Satellite imagery**: Esri World Imagery
- **Events, sites, & casualty figures**: UN OCHA OPT, UN Commission of Inquiry, B'Tselem, Human Rights Watch, Amnesty International, Palestinian Ministry of Health, ICJ, ICC, UNRWA, and the UN Goldstone Report

## Project Structure

- `data/` — Source GeoJSON files (`villages.geojson`, `layers/`, and `regions/`)
- `scripts/generate-overlay-labels.py` — Script to regenerate `data/layers/overlay-labels.geojson`
- `vue/` — Vue 3 + Vite frontend application

> GeoJSON files in `data/` are automatically synced into `vue/public/data/` via `npm run sync:data` (`predev` / `prebuild`) and watched during `npm run dev`.

## Run Locally

```bash
cd vue
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build

```bash
cd vue
npm run build
npm run preview
```

Output goes to `vue/dist/`.

## Deploy

Deployed on [Vercel](https://mapping-the-nakba.vercel.app). Configuration in `vue/vercel.json`.

## License

MIT

## Read a timeline event

Advance the timeline and open the selected event. Check that its title, description and source link match the reader view. Repeat with regional data requests returning HTTP 503.

Use Node.js 22.22.1 or later and npm 10.8.2 or later in a disposable checkout. Run from the repository root.

```sh
cd vue
npm ci
npx playwright install chromium --only-shell
npm run build
npx playwright test tests/workflow.spec.mjs
```

Playwright uses local files in a fresh Chromium context and blocks external requests. A failure identifies the action or assertion in the terminal. Inspect the page snapshot in `test-results/` when available. Count skipped tests separately.
