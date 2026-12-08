# Timmy Cheng (`t1mmycheng`)

Personal website and interactive portfolio introducing **Timmy Cheng**—built with **React 19**, **Three.js**, **TanStack Start**, and **Tailwind CSS v4**[cite: 3].

## Highlights

* **Interactive 3D Experience:** Custom 3D scenes and device mockups powered by Three.js (including an interactive MacBook clock/timer display with light and dark theme support)[cite: 1, 3].
* **Personal Introduction & Showcase:** Highlights background, projects, technical skills, and interactive widgets[cite: 3].
* **Modern Full-Stack Architecture:** Built on TanStack Start, TanStack Router, and TanStack Query with Nitro and Vercel deployment support[cite: 3, 4].
* **Built-in Persistence & Auth:** Backed by Kysely, PGlite / PostgreSQL, and Better Auth for dynamic content and protected routes[cite: 3].

## Tech Stack

* **Frontend & UI:** React 19, TypeScript, Tailwind CSS v4, Radix UI, Lucide React, Recharts, Sonner, Zustand[cite: 3]
* **3D Graphics:** Three.js (`three`, `@types/three`)[cite: 3]
* **Routing & Data:** TanStack Start, TanStack Router, TanStack Query, TanStack Table[cite: 3]
* **Database & Auth:** Kysely, PGlite (`@electric-sql/pglite`), PostgreSQL (`pg`), Better Auth, `jose`[cite: 3]
* **Build & Deployment:** Vite, Nitro, Vercel (`vercel.json`)[cite: 3, 4]
* **Testing & Tooling:** Node Test Runner (`node --test`), Playwright, ESLint, Prettier[cite: 3]

## Project Structure

```text
├── migrations/       # Database schema migrations
├── public/           # Static assets, models, and textures
├── scripts/          # Environment setup, migration, preview, and test scripts
├── server/           # Server middleware and backend utilities
├── src/              # Routes, 3D components, UI components, and library modules
├── AGENTS.md         # AI agent coding guidelines
├── package.json      # Dependencies and npm scripts
├── tsconfig.json     # TypeScript configuration
├── vercel.json       # Vercel deployment configuration
└── vite.config.ts    # Vite configuration
```[cite: 3, 4]

## Getting Started

### Prerequisites

* **Node.js** (v22+ recommended)
* **npm**

### Installation

```bash
npm install
```[cite: 3]

### Local Development

Start the development server on `http://localhost:8080`:

```bash
npm run dev
```[cite: 3]

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server on port `8080` |
| `npm run build` | Build the production bundle and apply database migrations |
| `npm run preview` | Preview the production build locally |
| `npm run db:migrate` | Run database migrations |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run check:auth` | Verify authentication configuration invariants |
| `npm test` | Run unit tests for scripts and core libraries |
| `npm run lint` | Lint the codebase with ESLint |
| `npm run format` | Format code with Prettier |[cite: 3]

## License

Personal project by **Timmy Cheng** ([@T1mmy-Cheng](https://github.com/T1mmy-Cheng)).
