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
    meta: "In progress · Team",
    summary:
      "Electronics, pool tests, and software from CityU’s underwater robotics team. This card is reserved until that work is ready to share.",
    highlights: [],
    stack: ["Underwater robotics", "Electronics", "Software"],
  },
];

export const statusLabel: Record<ProjectStatus, string> = {
  featured: "Featured",
  shipped: "Shipped",
  upcoming: "Upcoming",
};
