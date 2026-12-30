export const githubProfile = "https://github.com/T1mmy-Cheng";

export type ProjectStatus = "featured" | "shipped" | "upcoming";

export type Project = {
  id: string;
  title: string;
  status: ProjectStatus;
  meta: string;
  summary: string;
  overview?: string;
  highlights: string[];
  stack: string[];
  repo?: string;
  /** Optional live demo URL ("Try it" button). */
  liveUrl?: string;
  /** Shown on featured work, next to the repository link. */
  profile?: string;
};

/**
 * Append an object to add a project. Use status "upcoming" until a repo exists,
 * then set `repo` to the public URL.
 */
export const projects: Project[] = [
  {
    id: "analog-time",
    title: "Analog Time App",
    status: "featured",
    meta: "v3.1 · 2025–2026",
    summary: "Desktop analog clock with a countdown, a lap stopwatch, and a world clock.",
    overview:
      "A PySide6 application with a smooth analog face beside a precise digital readout. It combines a countdown timer, a stopwatch that records laps, and a world clock that detects the local timezone — Hong Kong included — and can show time anywhere else. Light and dark themes follow the system setting.",
    highlights: [
      "Smooth-motion analog dial next to a clear digital time",
      "Countdown, lap stopwatch, and a timezone-aware world clock",
      "Light and dark themes that follow the system preference",
    ],
    stack: ["Python 3.13", "PySide6", "pytz", "darkdetect", "PyInstaller"],
    repo: "https://github.com/T1mmy-Cheng/Timer-with-Clock-made-by-python",
    profile: githubProfile,
  },
  {
    id: "global-flight-simulator",
    title: "Global Flight Simulator",
    status: "featured",
    meta: "v1.0 · 2026–2027",
    summary:
      "A web-based global flight simulator with realistic flight physics, global terrain, and multiplayer support.",
    overview:
      "A browser-based flight simulator built with Three.js and WebGL, featuring realistic flight physics, global terrain rendering using real-world elevation data, dynamic weather systems, and multiplayer support. Built with React, Three.js, and WebGL for high-performance rendering in the browser.",
    highlights: [
      "Realistic flight physics with accurate aerodynamics",
      "Global terrain using real-world elevation data (SRTM/ASTER)",
      "Dynamic weather system with clouds, wind, and turbulence",
      "Multiplayer support with real-time position sync",
      "Runs entirely in the browser with WebGL2",
    ],
    stack: ["TypeScript", "React 19", "Three.js r168", "WebGL2", "Vite"],
    repo: "https://github.com/T1mmy-Cheng/Global-Flight-Simulator",
    liveUrl: "https://global-flight-simulator.vercel.app",
  },
  {
    id: "monty-hall",
    title: "Monty Hall",
    status: "shipped",
    meta: "2026 · Solo",
    summary:
      "A desktop simulation of the Monty Hall problem that tracks stick and switch win rates.",
    highlights: [
      "Choose a door, then stick or switch after the host reveals one",
      "Overall, stick, and switch win rates update as you play",
      "Decisions are kept locally between sessions",
    ],
    stack: ["Python", "PySide6"],
    repo: "https://github.com/T1mmy-Cheng/Monty-Hall-Game-by-Python",
  },
  {
    id: "cityu-ur",
    title: "CityU UR",
    status: "upcoming",
    meta: "2026-2027 · Underwater Robotics",
    summary:
      "Underwater robotics systems and vehicle electronics with CityU UR. This project will be updated as work progresses.",
    highlights: [
      "Power distribution, sensing, and control hardware for underwater vehicles",
      "Project details and documentation will be updated soon",
    ],
    stack: ["Underwater Robotics", "Embedded Systems", "Hardware"],
  },
];

export const statusLabel: Record<ProjectStatus, string> = {
  featured: "Featured",
  shipped: "Shipped",
  upcoming: "Upcoming",
};
