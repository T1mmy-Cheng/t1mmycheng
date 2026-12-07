/**
 * Scroll helpers shared by the initial page reset and the router-level reset.
 *
 * A page refresh can leave the browser at a restored offset, so the app forces
 * y=0 on mount. Those resets are retried across a few frames/timers because
 * the 3D canvas changes layout while it boots — but a retry must never snatch
 * the page back to the top after the visitor has already started scrolling.
 */

const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "]);

let lastIntent = Number.NEGATIVE_INFINITY;

if (typeof window !== "undefined") {
  const markIntent = () => {
    lastIntent = performance.now();
  };
  window.addEventListener("wheel", markIntent, { passive: true });
  window.addEventListener("touchmove", markIntent, { passive: true });
  window.addEventListener("pointerdown", markIntent, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (SCROLL_KEYS.has(event.key)) markIntent();
  });
}

/** True while the visitor has scrolled very recently (or is mid-gesture). */
export function userIsScrolling(windowMs = 1200) {
  if (typeof window === "undefined") return false;
  return performance.now() - lastIntent < windowMs;
}

/**
 * Jump the document to the very top without letting the global
 * `scroll-behavior: smooth` rule animate the reset. A deliberate hash
 * navigation is left untouched so in-page anchor links still work.
 */
export function resetScrollToTop() {
  if (typeof window === "undefined" || window.location.hash) return;
  const html = document.documentElement;
  const previousBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  html.scrollTop = 0;
  if (document.body) document.body.scrollTop = 0;
  html.style.scrollBehavior = previousBehavior;
}

/** A deferred reset that yields to the visitor instead of fighting them. */
export function resetScrollToTopIfIdle() {
  if (userIsScrolling()) return;
  resetScrollToTop();
}
