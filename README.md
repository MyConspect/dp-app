# DevPrimer

Browse-only developer study and interview handbook. Markdown notes become static pages at build time: tracks, topics, and concepts with search and a collapsible sidebar.

**Live:** [devprimer-host.vercel.app](https://devprimer-host.vercel.app)

Study content is maintained in **[dp-content](https://github.com/MyConspect/dp-content)** (`en/` and `ru/`). This repo is the Next.js app; `resources/` is populated locally or at build time from that notes repo (see `.env.example`).

## Routes

- `/` — handbook home (same as `/conspect`)
- `/conspect`, `/interviews` — section hubs
- `/conspect/frontend`, … — track and topic trails
- `/en/...` and `/ru/...` — redirect to the locale-less path

## Local development

Clone **dp-content** next to this repo (or set `DEVPRIMER_NOTES_ROOT` / `MYCONSPECT_NOTES_ROOT` in `.env.local` — copy from `.env.example`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

## Content model

Published topics come from `lib/catalog`. Files under `resources/<locale>/` that are not in the catalog are not shipped. Structure: **track** → optional **subject** → **cluster** → **topic** (one markdown file) → **concept** (accordion sections). Editing rules live at `/instructions` in the app.

## Checks

Nav tests, catalog audits, and smoke URLs: **[docs/verify.md](docs/verify.md)**.