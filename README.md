# Tim Yau Cheng — Portfolio

Personal portfolio site for **Tim Yau Cheng**, electrical engineering undergraduate at **City University of Hong Kong** and junior member of **CityU UR** (underwater robotics team).

## Live Demo
Deployed on Vercel: [My webpage](https://projectx-pi-tan.vercel.app)

## Features

### 3D MacBook Hero Scene
- Full-viewport WebGL canvas behind a transparent navbar
- Scroll-driven animation: MacBook opens → spins 360° → zooms to interactive analog clock
- Dynamic camera framing using bounding sphere (1.35× margin) — no clipping at any aspect ratio
- Theme-aware MacBook screen (light/dark) while clock face stays consistent

### Theme System
- Light ↔ Dark toggle in navbar (Sun/Moon icons)
- No flash on load — theme initializes before React hydration
- Persists to `localStorage`
- MacBook screen background adapts; clock face/hands/bezel remain unchanged

### Projects Showcase
| Project | Status | Stack |
|---------|--------|-------|
| **Analog Time App** | Featured | Python 3.13, PySide6, pytz, darkdetect |
| **Global Flight Simulator** | Featured | TypeScript, React 19, Three.js r168, WebGL2 |
| **Monty Hall** | Shipped | Python, PySide6 |
| **CityU UR** | Upcoming | Underwater robotics team work |

### Mobile Optimized
- 30 FPS cap on mobile devices
- Pixel ratio capped at 1.5× (mobile) / 2× (desktop)
- Reduced shadow map resolution (512×512) on mobile
- Touch-friendly, no horizontal overflow at 390×844

## Tech Stack
- **Framework**: TanStack Start (React 19, SSR/SSG)
- **Routing**: TanStack Router (file-based)
- **Styling**: Tailwind v4 + CSS custom properties
- **3D**: Three.js (r168)
- **Build**: Vite + Nitro (Vercel preset)
- **Type Safety**: TypeScript + Zod

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:8080)
npm run dev

# Production build
npm run build

# Type check
npm run typecheck

# Preview production build locally (http://127.0.0.1:8081)
npm run preview:restart
```

## Project Structure
```
src/
├── components/portfolio/
│   ├── macbookScene.ts      # Three.js scene, camera, animation
│   ├── MacBook.tsx          # React wrapper, scroll sync
│   ├── Navbar.tsx           # Navigation + theme toggle
│   ├── Projects.tsx         # Project grid
│   └── ProjectCard.tsx      # Project card component
├── data/projects.ts         # Project data
├── lib/theme.ts             # Theme manager (Light/Dark cycle)
├── routes/
│   ├── __root.tsx           # Document shell, theme init
│   └── index.tsx            # Home page
└── styles.css               # Tailwind + design tokens
```

## Scripts
| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on `0.0.0.0:8080` |
| `npm run build` | Production build (client + SSR) |
| `npm run typecheck` | TypeScript compile check |
| `npm run preview` | Preview built output |
| `npm run preview:restart` | Restart preview server |
| `node scripts/browser-smoke.mjs <url> <out.png>` | Playwright QA (desktop + mobile) |

## License
MIT — feel free to use as reference for your own portfolio.