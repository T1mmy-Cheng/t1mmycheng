import { useEffect, useRef } from "react";

type AnalogClockProps = {
  variant?: "full" | "compact" | "screen";
};

const MARKS = Array.from({ length: 12 }, (_, i) => i);
const NUMERALS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function round2(value: number) {
  return Math.round(value * 100) / 100;
}

function handAngle(hours: number, minutes: number, seconds: number) {
  const minute = minutes + seconds / 60;
  const hour = (hours % 12) + minute / 60;
  return {
    hour: hour * 30,
    minute: minute * 6,
    second: seconds * 6,
  };
}

export function AnalogClock({ variant = "full" }: AnalogClockProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const hourRef = useRef<SVGGElement>(null);
  const minuteRef = useRef<SVGGElement>(null);
  const secondRef = useRef<SVGGElement>(null);
  const digitalRef = useRef<HTMLParagraphElement>(null);
  const dateRef = useRef<HTMLParagraphElement>(null);
  const showChrome = variant === "full";
  const showReadout = variant !== "compact";

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let timer = 0;
    let lastLabel = "";

    const paint = () => {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Hong_Kong",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      }).formatToParts(now);
      const read = (type: Intl.DateTimeFormatPartTypes) =>
        Number(parts.find((part) => part.type === type)?.value ?? 0);
      const hours = read("hour");
      const minutes = read("minute");
      const wholeSeconds = read("second");
      const seconds = reduce ? wholeSeconds : wholeSeconds + now.getMilliseconds() / 1000;
      const angle = handAngle(hours, minutes, seconds);
      const turn = (node: SVGGElement | null, degrees: number) => {
        node?.setAttribute("transform", `rotate(${degrees.toFixed(3)} 100 100)`);
      };

      turn(hourRef.current, angle.hour);
      turn(minuteRef.current, angle.minute);
      turn(secondRef.current, angle.second);

      const label = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(wholeSeconds).padStart(2, "0")}`;
      if (label !== lastLabel) {
        lastLabel = label;
        if (digitalRef.current) digitalRef.current.textContent = label;
        if (dateRef.current) {
          dateRef.current.textContent = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Hong_Kong",
            weekday: "short",
            day: "numeric",
            month: "short",
          }).format(now);
        }
        rootRef.current?.setAttribute("aria-label", `Hong Kong time ${label}`);
      }
    };

    paint();
    if (reduce) {
      timer = window.setInterval(paint, 1000);
      return () => window.clearInterval(timer);
    }
    const loop = () => {
      paint();
      frame = window.requestAnimationFrame(loop);
    };
    frame = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const dial = (
    <div className={variant === "compact" ? "mx-auto w-40" : variant === "screen" ? "dial-fit" : "mx-auto w-full max-w-64"}>
      <div className="dial-plate aspect-square">
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
          <circle className="dial-face" cx="100" cy="100" r="98" />
          {MARKS.map((mark) => {
            const major = mark % 3 === 0;
            const angle = (mark * Math.PI) / 6;
            const inner = major ? 78 : 84;
            const outer = 93;
            return (
              <line
                key={mark}
                x1={round2(100 + Math.sin(angle) * inner)}
                y1={round2(100 - Math.cos(angle) * inner)}
                x2={round2(100 + Math.sin(angle) * outer)}
                y2={round2(100 - Math.cos(angle) * outer)}
                stroke="#1a1a1a"
                strokeWidth={major ? 2.6 : 1.3}
                strokeLinecap="round"
              />
            );
          })}
          {NUMERALS.map((numeral) => {
            const index = numeral === 12 ? 0 : numeral;
            const angle = (index * Math.PI) / 6;
            return (
              <text
                key={numeral}
                x={round2(100 + Math.sin(angle) * 64)}
                y={round2(100 - Math.cos(angle) * 64)}
                textAnchor="middle"
                dominantBaseline="central"
                className="dial-num"
              >
                {numeral}
              </text>
            );
          })}
          <g ref={hourRef} transform="rotate(0 100 100)">
            <line x1="100" y1="100" x2="100" y2="58" stroke="#1a1a1a" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g ref={minuteRef} transform="rotate(0 100 100)">
            <line x1="100" y1="100" x2="100" y2="36" stroke="#1a1a1a" strokeWidth="3.4" strokeLinecap="round" />
          </g>
          <g ref={secondRef} transform="rotate(0 100 100)">
            <line className="dial-second" x1="100" y1="100" x2="100" y2="24" strokeWidth="2" strokeLinecap="round" />
          </g>
          <circle className="dial-hub" cx="100" cy="100" r="5.2" />
          <circle cx="100" cy="100" r="2" fill="#1a1a1a" />
        </svg>
      </div>
    </div>
  );

  return (
    <div
      ref={rootRef}
      role="timer"
      aria-label="Hong Kong time"
      className={showChrome ? "panel" : undefined}
    >
      {showChrome ? (
        <div className="mb-5 flex items-center justify-between font-mono text-xs text-muted">
          <span>Clock</span>
          <span>Asia/Hong_Kong</span>
        </div>
      ) : null}
      {dial}
      {showReadout ? (
        <div className={variant === "screen" ? "mt-2 text-center" : "mt-6 text-center"}>
          <p
            ref={digitalRef}
            className={
              variant === "screen"
                ? "font-mono text-sm font-medium tabular-nums tracking-tight text-fg"
                : "readout mx-auto font-mono text-fg"
            }
          >
            --:--:--
          </p>
          {variant === "screen" ? null : (
            <p ref={dateRef} className="mt-2 font-mono text-xs text-muted">
              Hong Kong
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
