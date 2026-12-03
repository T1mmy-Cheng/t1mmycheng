import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { githubProfile } from "@/data/projects";
import { AnalogClock } from "@/components/portfolio/AnalogClock";

const KEY_ROWS = [14, 13, 13, 12, 10];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smooth(value: number) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

export function MacBook() {
  const stageRef = useRef<HTMLElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const rig = rigRef.current;
    if (!stage || !rig) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!window.location.hash) {
      history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
    }

    const apply = (progress: number) => {
      const t = clamp(progress, 0, 1);
      const cam = smooth(t);
      const lid = smooth(clamp((t - 0.06) / 0.88, 0, 1));
      const glow = smooth(clamp((t - 0.4) / 0.22, 0, 1));
      rig.style.setProperty("--rx", `${(50 - cam * 26).toFixed(2)}deg`);
      rig.style.setProperty("--ry", `${(-14 - cam * 18).toFixed(2)}deg`);
      rig.style.setProperty("--lid", `${(lid * 100).toFixed(2)}deg`);
      rig.style.setProperty("--glow", glow.toFixed(3));
      if (copyRef.current) {
        const fade = 1 - smooth(clamp(t / 0.28, 0, 1));
        copyRef.current.style.opacity = fade.toFixed(3);
        copyRef.current.style.pointerEvents = fade < 0.05 ? "none" : "auto";
      }
      if (hintRef.current) hintRef.current.style.opacity = (1 - smooth(clamp(t / 0.18, 0, 1))).toFixed(3);
    };

    if (reduce) {
      stage.dataset.static = "true";
      apply(1);
      return;
    }

    apply(0);
    let frame = 0;
    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const total = stage.offsetHeight - window.innerHeight;
      const passed = clamp(-rect.top, 0, Math.max(total, 1));
      apply(total > 0 ? passed / total : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="home" ref={stageRef} className="mb-stage" aria-label="MacBook opening">
      <div className="mb-sticky">
        <div ref={copyRef} className="mb-copy">
          <p className="font-mono text-xs tracking-wide text-accent">Electrical Engineering · CityUHK</p>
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
            <a href={githubProfile} target="_blank" rel="noreferrer noopener" className="press secondary-action">
              GitHub
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mb-scene">
          <div ref={rigRef} className="mb-rig">
            <div className="mb-base">
              <div className="mb-deck">
                <div className="mb-keys" aria-hidden="true">
                  {KEY_ROWS.map((count, row) => (
                    <div className="mb-key-row" key={row}>
                      {Array.from({ length: count }, (_, key) => (
                        <span
                          key={key}
                          className={row === KEY_ROWS.length - 1 && key === 4 ? "mb-key mb-key-space" : "mb-key"}
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <div className="mb-trackpad" />
              </div>
            </div>
            <div className="mb-lid">
              <div className="mb-shell" />
              <div className="mb-bezel">
                <div className="mb-notch" />
                <div className="mb-screen">
                  <div className="mb-titlebar">
                    <span className="mb-mark" aria-hidden="true" />
                    <span>Timer</span>
                  </div>
                  <div className="mb-app">
                    <AnalogClock variant="screen" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mb-shadow" aria-hidden="true" />
        </div>
        <p ref={hintRef} className="mb-hint">
          Scroll
        </p>
      </div>
    </section>
  );
}
