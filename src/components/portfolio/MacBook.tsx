import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { githubProfile } from "@/data/projects";
import { createMacBookScene } from "@/components/portfolio/macbookScene";
import { resetScrollToTop, resetScrollToTopIfIdle } from "@/lib/scroll-reset";
import { isDarkNow, onThemeChange } from "@/lib/theme";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smooth(value: number) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

/** Scroll progress where the display dive (and the dissolve) begins. */
const HANDOFF_START = 0.62;
/** Scroll progress where the zoom lands and the canvas is fully dissolved. */
const CANVAS_GONE = 0.85;

export function MacBook() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const gradeRef = useRef<HTMLDivElement>(null);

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
    const stage = stageRef.current;
    const host = canvasRef.current;
    if (!stage || !host) return;

    const content = document.querySelector<HTMLElement>(".page-content");
    const gradeEl = gradeRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

    let isLight = !isDarkNow();

    const scene = createMacBookScene(host, reduce, isLight);
    if (!scene) {
      // A missing WebGL context must not leave the page body invisible.
      return;
    }

    // Update theme when it changes
    const unsubscribeTheme = onThemeChange(() => {
      const newIsLight = !isDarkNow();
      if (newIsLight !== isLight) {
        isLight = newIsLight;
        scene.setTheme(newIsLight);
      }
    });

    const activeScene = scene;

    const applyCopy = (progress: number, passed: number) => {
      const t = clamp(progress, 0, 1);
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

    let revealFrame = 0;

    const syncReveal = (progress: number) => {
      if (!content) return;

      const t = clamp(progress, 0, 1);

      // The dissolve traces the zoom exactly: it starts on the first frame of
      // the display dive and reaches zero on the frame the camera lands on the
      // glass, so the laptop never lingers past its own zoom or cuts away.
      const canvasFade = smooth(clamp((t - HANDOFF_START) / (CANVAS_GONE - HANDOFF_START), 0, 1));
      // The page itself arrives over a slightly longer window so it is fully
      // opaque exactly when its top edge reaches the top of the viewport.
      const handoff = clamp((t - HANDOFF_START) / (1 - HANDOFF_START), 0, 1);
      const eased = smooth(handoff);

      // Let the page scroll up into place instead of parking it at the top:
      // a small extra offset keeps the first section rising as it fades in,
      // then resolves to its natural position at progress 1 (no jump, no gap).
      const slide = (1 - eased) * window.innerHeight * 0.12;

      content.style.opacity = eased.toFixed(3);
      content.style.transform = handoff > 0 ? `translate3d(0, ${slide.toFixed(2)}px, 0)` : "";
      content.style.pointerEvents = eased >= 0.999 ? "auto" : "none";
      content.toggleAttribute("inert", eased < 0.999);
      content.setAttribute("data-revealed", eased >= 0.999 ? "true" : "false");

      // Force the About reveals on while the page rises over the dissolving
      // canvas, so the crossfade never lands on empty spacing. Only About is
      // forced: sections below keep their own observers and still animate.
      if (handoff > 0) {
        content.setAttribute("data-handoff", "true");
      } else {
        content.removeAttribute("data-handoff");
      }

      // Colour grade: a cool, darkened scrim with a light desaturation sits
      // over the incoming page and resolves as the content settles, so the
      // takeover feels graded rather than a flat opacity fade.
      if (gradeEl) {
        const grade = Math.sin(Math.PI * handoff) * 0.62;
        gradeEl.style.opacity = grade.toFixed(3);
        gradeEl.style.visibility = grade > 0.002 ? "visible" : "hidden";
      }

      host.style.opacity = (1 - canvasFade).toFixed(3);
      // Once the dissolve is complete the laptop must be truly gone: hiding
      // the host also stops the colour-grade scrim's backdrop filter from
      // sampling the (now transparent) WebGL layer and leaving a ghost clock.
      host.style.visibility = canvasFade >= 0.999 ? "hidden" : "";
    };

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const total = Math.max(1, stage.offsetHeight - window.innerHeight);
      const passed = clamp(-rect.top, 0, total);
      const progress = passed / total;
      activeScene.setProgress(progress);
      applyCopy(progress, passed);
      syncReveal(progress);
      revealFrame = window.requestAnimationFrame(measure);
    };
    measure();

    return () => {
      unsubscribeTheme();
      window.cancelAnimationFrame(revealFrame);
      if (settleFrame) window.cancelAnimationFrame(settleFrame);
      window.clearTimeout(settleTimer);
      scene.dispose();
      host.style.opacity = "";
      host.style.visibility = "";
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
  }, []);

  return (
    <section id="home" ref={stageRef} className="mb-stage" aria-label="MacBook opening">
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

        <div className="mb-scene">
          <div ref={canvasRef} className="mb-canvas" aria-hidden="true" />
          <div className="mb-scene-vignette" aria-hidden="true" />
        </div>
      </div>
      <div ref={gradeRef} className="mb-grade" aria-hidden="true" />
    </section>
  );
}
