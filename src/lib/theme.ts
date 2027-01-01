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
let isInitialized = false;

/** Get the current stored mode (defaults to "system"). */
export function getThemeMode(): ThemeMode {
  if (typeof window === "undefined") return "system";
  return (localStorage.getItem(STORAGE_KEY) as ThemeMode) || "system";
}

/** Apply a mode: "system" | "light" | "dark". */
export function setThemeMode(mode: ThemeMode) {
  console.log('[theme.ts] setThemeMode called with:', mode, 'currentMode:', currentMode);
  currentMode = mode;
  localStorage.setItem(STORAGE_KEY, mode);
  applyResolved(resolveDark(mode));
  console.log('[theme.ts] Notifying', listeners.size, 'listeners');
  listeners.forEach((fn) => {
    console.log('[theme.ts] Calling listener');
    fn();
  });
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
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }
}

/** Initialize on client: read storage, apply, start watching. */
export function initTheme(): () => void {
  if (typeof window === "undefined") return () => {};

  if (isInitialized) {
    return () => {};
  }

  currentMode = getThemeMode();
  applyResolved(resolveDark(currentMode));
  isInitialized = true;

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
  console.log('[theme.ts] onThemeChange registered, total listeners:', listeners.size + 1);
  listeners.add(fn);
  return () => {
    console.log('[theme.ts] onThemeChange unregistered, remaining listeners:', listeners.size - 1);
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

/** Get the resolved dark state (for SSR/hydration). */
export function getResolvedDark(): boolean {
  return resolvedDark;
}

/** Cycle through Light → Dark. */
export function cycleTheme() {
  const resolved = isDarkNow() ? "dark" : "light";
  const next: ThemeMode = resolved === "dark" ? "light" : "dark";
  setThemeMode(next);
}
