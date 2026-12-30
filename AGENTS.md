# Project Instructions — Tim Yau Cheng Portfolio

## Overview
Personal portfolio site for Tim Yau Cheng, electrical engineering undergraduate at City University of Hong Kong and junior member of CityU UR (underwater robotics team).

## Stack
- **Framework**: TanStack Start (React 19, SSR)
- **Styling**: Tailwind v4, CSS custom properties
- **3D**: Three.js (r168) for MacBook hero scene
- **Routing**: TanStack Router
- **Build**: Vite + Nitro (Vercel preset)

## Key Features
1. **3D MacBook Hero Scene** (`src/components/portfolio/macbookScene.ts`)
   - Full-viewport fixed canvas (`position: fixed; inset: 0; z-index: 0`) behind transparent navbar
   - Dynamic camera fit using bounding sphere of MacBook + table with 1.35× margin
   - Camera distance calculated from both vertical & horizontal FOV
   - Camera lookAt lowered by 0.15 to keep table in frame
   - Smooth camera lerp between base and close positions during zoom
   - Scroll-driven animation: laptop opens → spins → zooms to clock face

2. **Theme System** (`src/lib/theme.ts`)
   - Light ↔ Dark only (no System option)
   - Cycles via navbar Sun/Moon icons
   - Initializes before React hydration (no flash)
   - Persists to `localStorage` (`portfolio-theme`)
   - MacBook screen background adapts; clock face/bezel stays consistent

3. **Projects** (`src/data/projects.ts`)
   - Analog Time App (featured, PySide6 desktop)
   - Global Flight Simulator (featured, Three.js/WebGL browser sim)
   - Monty Hall (shipped, Python/PySide6)
   - CityU UR mentioned in About section (upcoming)

4. **Mobile Performance**
   - 30 FPS cap on mobile
   - Pixel ratio capped at 1.5× (mobile) / 2× (desktop)
   - PCFShadowMap with 512×512 shadow map on mobile

## Commands
```bash
npm run dev          # Start dev server on 0.0.0.0:8080
npm run build        # Production build (Vite + Nitro)
npm run typecheck    # TypeScript check
npm run preview      # Preview built output on 127.0.0.1:8081
npm run preview:restart  # Restart preview server
```

## QA
```bash
node scripts/browser-smoke.mjs "http://127.0.0.1:8080/" "screenshots/smoke.png"
# Run against dev, then against built output with --baseline
```

## File Structure Highlights
```
src/
├── components/portfolio/
│   ├── macbookScene.ts    # Three.js scene, camera, animation, theme
│   ├── MacBook.tsx        # React wrapper, scroll sync, theme subscription
│   ├── Navbar.tsx         # Theme toggle, navigation
│   ├── Projects.tsx       # Project grid
│   └── ProjectCard.tsx    # Individual project card
├── data/projects.ts       # Project data
├── lib/theme.ts           # Theme manager (Light/Dark cycle, localStorage)
├── routes/
│   ├── __root.tsx         # Document shell, initTheme() before hydration
│   └── index.tsx          # Home page composition
└── styles.css             # Tailwind + CSS custom properties (light/dark)
```

## Notes
- Auth & Database: **OFF** (no accounts, no migrations)
- Dev server must bind `0.0.0.0:8080` (see `startup.sh`)
- Never delete `public/__grok/`, `server/`, `scripts/grok-pwa-*`
- Branding pill ("Created with Grok") is injected by platform — do not remove