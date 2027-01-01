import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight } from "lucide-react";
import { githubProfile } from "@/data/projects";
import { createMacBookScene } from "@/components/portfolio/macbookScene";
import { resetScrollToTop, resetScrollToTopIfIdle } from "@/lib/scroll-reset";
import { isDarkNow, onThemeChange, getResolvedDark } from "@/lib/theme";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smooth(value: number) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

/** Scroll progress where the monitor starts zooming in and scrolling up
 *  together with the About section below it. */
const HANDOFF_START = 0.5;

/** Scroll progress where the monitor finishes its full-bleed zoom (matches ZOOM_END in macbookScene.ts). */
const ZOOM_END = 0.72;

/** Scroll progress where the intro zoom phase ends (matches INTRO_END in macbookScene.ts). */
const INTRO_END = 0.22;

/** Scroll progress where the spin/lid-open phase ends (matches OPEN_END in macbookScene.ts). */
const OPEN_END = 0.5;

// Subscribe to theme changes using a synchronous store for SSR compatibility
function useTheme() {
  const isDark = useSyncExternalStore(
    (callback) => onThemeChange(callback),
    () => isDarkNow(),
    () => false // SSR fallback - assume dark
  );
  return !isDark;
}

export function MacBook() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const gradeRef = useRef<HTMLDivElement>(null);
  const fadeOverlayRef = useRef<HTMLDivElement>(null);
  const isLight = useTheme();
  const isLightRef = useRef(isLight);
  const [mounted, setMounted] = useState(false);

  // Keep ref in sync with theme for use in callbacks
  useEffect(() => {
    isLightRef.current = isLight;
  }, [isLight]);

  // Mark as mounted after hydration so we use the correct theme value
  useEffect(() => {
    setMounted(true);
  }, []);

  // Runs before paint: stop the browser from restoring a previous scroll
  // offset, then put the page at y=0 before the 3D canvas exists. Retries
  // yield to the visitor if they have already started scrolling.
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) return;

    // Retries only cover the boot/layout window. If the main thread stalls
    // (software WebGL), they are dropped instead of firing seconds later and
    // yanking the page to the top under the visitor.
    const deadline = performance.now() + 1200;
    const retry = () => {
      if (performance.now() > deadline) return;
      resetScrollToTopIfIdle();
    };

    resetScrollToTop();
    let first = 0;
    let second = 0;
    first = window.requestAnimationFrame(() => {
      retry();
      second = window.requestAnimationFrame(retry);
    });
    const timer = window.setTimeout(retry, 120);

    return () => {
      window.cancelAnimationFrame(first);
      window.cancelAnimationFrame(second);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    // Wait for hydration to complete so useTheme() returns the correct client-side value
    if (!mounted) return;

    const stage = stageRef.current;
    const host = canvasRef.current;
    if (!stage || !host) return;

    const content = document.querySelector<HTMLElement>(".page-content");
    const gradeEl = gradeRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile =
      window.innerWidth < 768 || window.matchMedia("(pointer: coarse)").matches;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // Reset again before and after the scene is built: the canvas/layout can
    // change height on slower devices and trigger a late scroll adjustment.
    // These deferred passes never override an intentional user scroll, and
    // they expire so a stalled frame can't reset the page much later.
    const settleDeadline = performance.now() + 1400;
    let settleFrame = 0;
    const settleScroll = () => {
      if (performance.now() > settleDeadline) return;
      resetScrollToTopIfIdle();
      settleFrame = window.requestAnimationFrame(() => {
        if (performance.now() <= settleDeadline) resetScrollToTopIfIdle();
      });
    };
    settleScroll();
    const settleTimer = window.setTimeout(settleScroll, 180);

    const canvasContainer = host.parentElement;
    let revealFrame = 0;

    const syncReveal = (progress: number) => {
      if (!content) return;

      const t = clamp(progress, 0, 1);

      // Phase 1: Intro zoom (0 to INTRO_END = 0.14) - MacBook scales up, translates up to sit under SCROLL
      const introProgress = clamp(t / INTRO_END, 0, 1);
      
      // Phase 2: Spin/lid-open (INTRO_END to OPEN_END = 0.5)
      const spinProgress = clamp((t - INTRO_END) / (OPEN_END - INTRO_END), 0, 1);
      
      // Phase 3: Final zoom into screen (OPEN_END to ZOOM_END = 0.72)
      const handoffZoom = clamp((t - OPEN_END) / (ZOOM_END - OPEN_END), 0, 1);
      
      // Overall handoff for content reveal: continues past zoom end to 1.0
      const handoff = clamp((t - HANDOFF_START) / (1 - HANDOFF_START), 0, 1);

      // Keep canvas container pinned at inset: 0 - no translation
      // Camera handles the zoom; container stays fixed in viewport
      if (canvasContainer) {
        canvasContainer.style.top = "";
        canvasContainer.style.bottom = "";
        canvasContainer.style.height = "";
      }

      // Fade-to-black overlay during final zoom phase
      // Starts fading in ONLY at the very end of zoom (handoffZoom > 0.8), 
      // reaches full opacity at ~0.95 - this creates a seamless dissolve
      // from the 3D canvas into black before About section reveals
      const fadeOverlayProgress = smooth(clamp((handoffZoom - 0.8) / 0.15, 0, 1));
      if (fadeOverlayRef.current) {
        fadeOverlayRef.current.style.opacity = fadeOverlayProgress.toFixed(3);
      }

      // Fade out canvas when zoom is near complete (handoffZoom > 0.55)
      const canvasFade = smooth(clamp((handoffZoom - 0.55) / 0.45, 0, 1));
      host.style.opacity = (1 - canvasFade).toFixed(3);
      host.style.visibility = handoffZoom >= 0.999 ? "hidden" : "";

      // Content fades in during zoom phase
      const contentOpacity = smooth(clamp(handoffZoom / 0.45, 0, 1));
      content.style.opacity = contentOpacity.toFixed(3);
      content.style.transform = "";
      content.style.pointerEvents = handoffZoom >= 0.45 ? "auto" : "none";
      content.toggleAttribute("inert", handoffZoom < 0.45);
      content.setAttribute("data-revealed", handoff >= 0.999 ? "true" : "false");

      // Set handoff attribute earlier so gradient appears during zoom
      if (handoffZoom > 0.15) {
        content.setAttribute("data-handoff", "true");
      } else {
        content.removeAttribute("data-handoff");
      }

      if (gradeEl) {
        gradeEl.style.opacity = "0";
        gradeEl.style.visibility = "hidden";
      }
    };

    const scene = createMacBookScene(host, reduce, isLight, {
      isMobile,
      onProgress: syncReveal,
    });
    if (!scene) {
      // A missing WebGL context must not leave the page body invisible.
      return;
    }

    // Update theme when it changes
    const unsubscribeTheme = onThemeChange(() => {
      console.log("[MacBook] onThemeChange callback fired");
      const newIsLight = !isDarkNow();
      console.log("[MacBook] newIsLight:", newIsLight, "current isLight:", isLightRef.current);
      if (newIsLight !== isLightRef.current) {
        console.log("[MacBook] Calling scene.setTheme with:", newIsLight);
        scene.setTheme(newIsLight);
        console.log("[MacBook] scene.setTheme returned");
      }
    });

    const activeScene = scene;

    const applyCopy = (progress: number, passed: number) => {
      const t = clamp(progress, 0, 1);
      const introProgress = clamp(t / INTRO_END, 0, 1);
      
      // The hero copy travels with the page instead of being pinned by the
      // stage: shift it up by exactly the scroll distance so the wordmark and
      // buttons scroll away naturally while the MacBook stays in place.
      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${(-passed).toFixed(2)}px, 0)`;
        copyRef.current.style.opacity = "1";
        copyRef.current.style.pointerEvents = passed > window.innerHeight * 0.6 ? "none" : "auto";
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = (1 - smooth(clamp(t / 0.16, 0, 1))).toFixed(3);
      }
      // The drafting grid scrolls with the copy and fades out just below the
      // buttons, so the squares leave together with the hero text.
      stage.style.setProperty("--mb-shift", `${(-passed).toFixed(2)}px`);
      
      // Pass intro progress to scene for MacBook upward translation during intro phase
      if (activeScene.setIntroProgress) {
        activeScene.setIntroProgress(introProgress);
      }
    };

    const showContent = () => {
      if (!content) return;
      content.style.opacity = "1";
      content.style.transform = "";
      content.style.pointerEvents = "auto";
      content.removeAttribute("inert");
      content.removeAttribute("data-handoff");
      content.setAttribute("data-revealed", "true");
    };

    if (reduce || !scene) {
      stage.dataset.static = "true";
      applyCopy(0, 0);
      host.style.opacity = scene ? "1" : "0";
      if (gradeEl) {
        gradeEl.style.opacity = "0";
        gradeEl.style.visibility = "hidden";
      }
      showContent();
      return () => {
        if (settleFrame) window.cancelAnimationFrame(settleFrame);
        window.clearTimeout(settleTimer);
        scene.dispose();
      };
    }

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const total = Math.max(1, stage.offsetHeight - window.innerHeight);
      const passed = clamp(-rect.top, 0, total);
      const progress = passed / total;
      activeScene.setProgress(progress);
      applyCopy(progress, passed);
    };

    const scheduleMeasure = () => {
      if (revealFrame) return;
      revealFrame = window.requestAnimationFrame(() => {
        revealFrame = 0;
        measure();
      });
    };

    measure();
    window.addEventListener("scroll", scheduleMeasure, { passive: true });
    window.addEventListener("resize", scheduleMeasure);
    const stageObserver = new ResizeObserver(scheduleMeasure);
    stageObserver.observe(stage);

    return () => {
      unsubscribeTheme();
      window.cancelAnimationFrame(revealFrame);
      window.removeEventListener("scroll", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      stageObserver.disconnect();
      if (settleFrame) window.cancelAnimationFrame(settleFrame);
      window.clearTimeout(settleTimer);
      scene.dispose();
      host.style.opacity = "";
      host.style.visibility = "";
      if (canvasContainer) {
        canvasContainer.style.top = "";
        canvasContainer.style.bottom = "";
        canvasContainer.style.height = "";
      }
      if (fadeOverlayRef.current) {
        fadeOverlayRef.current.style.opacity = "";
      }
      stage.style.removeProperty("--mb-shift");
      if (copyRef.current) {
        copyRef.current.style.transform = "";
        copyRef.current.style.opacity = "";
        copyRef.current.style.pointerEvents = "";
      }
      if (gradeEl) {
        gradeEl.style.opacity = "";
        gradeEl.style.visibility = "";
      }
      if (content) {
        content.style.opacity = "";
        content.style.transform = "";
        content.style.pointerEvents = "";
        content.removeAttribute("inert");
        content.removeAttribute("data-handoff");
        content.removeAttribute("data-revealed");
      }
    };
  }, [mounted]);

  return (
    <section id="home" ref={stageRef} className="mb-stage" aria-label="MacBook opening">
      <div className="mb-canvas-container" aria-hidden="true">
        <div ref={canvasRef} className="mb-canvas" aria-hidden="true" />
      </div>
      {/* Fade overlay for final zoom transition - theme-aware color */}
      <div
        ref={fadeOverlayRef}
        className="mb-fade-overlay"
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          opacity: 0,
          pointerEvents: "none",
          zIndex: 15, // Above canvas container (z-index: 0), below navbar (z-index: 40)
          transition: "opacity 0.4s ease-out, background 0.3s ease",
          background: isLight ? "#f0f1f3" : "#0b0d10",
        }}
      />
      <div className="mb-sticky">
        <div ref={copyRef} className="mb-copy">
          <p className="font-mono text-xs tracking-wide text-accent">
            Electrical Engineering · CityUHK
          </p>
          <h1 className="display mt-3 text-fg">Tim Yau Cheng</h1>
          <p className="mt-4 max-w-xl text-sm leading-normal text-muted sm:text-base">
            Undergraduate at City University of Hong Kong and a junior member of CityU&nbsp;UR, the
            underwater robotics team. I work across electrical engineering, hardware and robotics
            systems, and the software that sits next to them.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#projects" className="press primary-action">
              View projects
            </a>
            <a
              href={githubProfile}
              target="_blank"
              rel="noreferrer noopener"
              className="press secondary-action"
            >
              GitHub
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
          <p ref={hintRef} className="mb-hint">
            Scroll
          </p>
        </div>
      </div>
      <div ref={gradeRef} className="mb-grade" aria-hidden="true" />
    </section>
  );
}
