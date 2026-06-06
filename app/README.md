# Gulf Consult — Homepage (React)

Pixel-faithful implementation of `project/Gulf Consult - Homepage.html` from the design handoff bundle.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Project structure

| Path | Role |
|------|------|
| `src/components/home/` | Page sections (Hero, Cinema, Proof, CTA, Footer) |
| `src/components/cinema/` | Scroll centerpiece HUD + stage (via `CinemaSection`) |
| `src/hooks/useScrollStage.ts` | Port of `project/scroll-stage.js` scroll-driven SVG engine |
| `src/lib/towerGeometry.ts` | Shared tower silhouette geometry |
| `src/data/cinemaCaptions.ts` | Phase copy and impact stats |

Replace placeholder media in `TowerPhoto.tsx` and the video chip in `CinemaSection.tsx` with production assets.
