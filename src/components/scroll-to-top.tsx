import { useLayoutEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { resetScrollToTop, resetScrollToTopIfIdle } from "@/lib/scroll-reset";

/**
 * Router-level companion to the reset inside the hero. Every path change and
 * initial mount starts at y=0; an explicit hash is left to the browser so
 * anchor links (e.g. #projects) keep working. Deferred retries step aside if
 * the visitor is already scrolling.
 */
export function ScrollToTop() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hash = useRouterState({ select: (state) => state.location.hash });

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (hash) return;

    resetScrollToTop();
    const deadline = performance.now() + 1200;
    const retry = () => {
      if (performance.now() > deadline) return;
      resetScrollToTopIfIdle();
    };
    let inner = 0;
    const outer = window.requestAnimationFrame(() => {
      retry();
      inner = window.requestAnimationFrame(retry);
    });
    const timer = window.setTimeout(retry, 120);

    return () => {
      window.cancelAnimationFrame(outer);
      window.cancelAnimationFrame(inner);
      window.clearTimeout(timer);
    };
  }, [pathname, hash]);

  return null;
}
