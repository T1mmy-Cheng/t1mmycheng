/**
 * Tiny theme helper: reads localStorage, watches system preference,
 * applies [data-theme] on <html>, and notifies subscribers.
 */

export type ThemeMode = "system" | "light" | "dark";

const STORAGE_KEY = "portfolio-theme";
const MEDIA_QUERY = "(prefers-color-scheme: dark)";
const listeners = new Set<() => void>();

let currentMode: ThemeMode = "system";
let resolvedDark = false;

/** Get the current stored mode (defaults to "system"). */
export function getThemeMode(): ThemeMode {
  if (typeof window === "undefined") return "system";
  return (localStorage.getItem(STORAGE_KEY) as ThemeMode) || "system";
}

/** Apply a mode: "system" | "light" | "dark". */
export function setThemeMode(mode: ThemeMode) {
  currentMode = mode;
  localStorage.setItem(STORAGE_KEY, mode);
  applyResolved(resolveDark(mode));
  listeners.forEach((fn) => fn());
}

/** Resolve a mode to a boolean (true = dark). */
function resolveDark(mode: ThemeMode): boolean {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia(MEDIA_QUERY).matches;
}

/** Apply the resolved dark/light state to the document. */
function applyResolved(isDark: boolean) {
  resolvedDark = isDark;
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
}

/** Initialize on client: read storage, apply, start watching. */
export function initTheme() {
  if (typeof window === "undefined") return;

  currentMode = getThemeMode();
  applyResolved(resolveDark(currentMode));

  // Watch system preference when in "system" mode.
  const mql = window.matchMedia(MEDIA_QUERY);
  const handler = () => {
    if (currentMode === "system") {
      applyResolved(mql.matches);
      listeners.forEach((fn) => fn());
    }
  };
  mql.addEventListener?.("change", handler);

  // Expose cleanup (not strictly needed for SPA).
  return () => mql.removeEventListener?.("change", handler);
}

/** Subscribe to theme changes. */
export function onThemeChange(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** Current resolved state. */
export function isDarkNow(): boolean {
  return resolvedDark;
}

/** Current mode (not resolved). */
export function getCurrentMode(): ThemeMode {
  return currentMode;
}

/** Cycle through Light → Dark. */
export function cycleTheme() {
  const resolved = isDarkNow() ? "dark" : "light";
  const next: ThemeMode = resolved === "dark" ? "light" : "dark";
  setThemeMode(next);
}
