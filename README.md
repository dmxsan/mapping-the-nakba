# Mapping the Nakba

A web-based interactive map documenting the ongoing Nakba through a cartographic archive of dispossession, occupation, and erasure from 1947 to present.

## Features

- **Historical map tiles** — 6 layers from Palestine Open Maps spanning the 1870s–1950s, including the 1871–77 Palestine Exploration Fund survey (pub. 1880), British Survey of Palestine sheets, 1944–48 RAF aerial photography, and early Israeli surveys/overprints
- **Interactive timeline** — 17 key historical events from the Nakba (1947–49) through the First & Second Intifadas, Oslo Accords, Separation Wall, Great March of Return, and the ongoing war on Gaza & West Bank escalation (2023–26)
- **Geographic boundaries & overlays** — Mandatory Palestine, Gaza Strip, and West Bank polygons, plus toggleable layers for the 1947 UN Partition Plan, 1949 Armistice (Green Line), East Jerusalem municipal boundary declared by Israel in 1967, Oslo Areas (A/B/C), Separation Wall, and UNRWA Refugee Camps
- **Region highlighting** — Selecting an event highlights the relevant geographic area (Gaza Strip, West Bank, Jerusalem, etc.)
- **Satellite overlay** — Esri World Imagery layer for present-day reference
- **English & Arabic labels** — English interface with Arabic event titles and Palestine basemap labeling
- **Layer controls** — Toggle visibility and adjust opacity per map layer

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vue 3 (Composition API) |
| Language | TypeScript |
| Map engine | MapLibre GL |
| State | Pinia |
| Build | Vite |
| Styling | Tailwind CSS |

## Data Sources

Historical map tiles from [Palestine Open Maps](https://palopenmaps.org) and vector basemap from [OpenFreeMap Positron](https://openfreemap.org).  
Event data and casualty figures sourced from UN OCHA OPT, UN Commission of Inquiry, B'Tselem, Human Rights Watch, Amnesty International, Palestinian Ministry of Health, ICJ, ICC, UNRWA, and the UN Goldstone Report.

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
