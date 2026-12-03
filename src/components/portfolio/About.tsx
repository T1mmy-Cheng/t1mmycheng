import { ArrowUpRight, CircuitBoard, Code2, Cpu } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { githubProfile } from "@/data/projects";
import { Reveal } from "@/components/portfolio/Reveal";

const interests: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Electrical engineering",
    body: "Circuits, signals, and how a design behaves once it leaves the schematic.",
    icon: Cpu,
  },
  {
    title: "Hardware and robotics",
    body: "Vehicle electronics and the underwater systems we work on with CityU UR.",
    icon: CircuitBoard,
  },
  {
    title: "Software",
    body: "Desktop tools and the interfaces that make hardware usable day to day.",
    icon: Code2,
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="section-title text-fg">About</h2>
            <span className="font-mono text-xs text-subtle">01</span>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <Reveal delay={60}>
            <div className="max-w-xl space-y-5 text-base leading-normal text-muted">
              <p>
                I am an electrical engineering undergraduate at City University of Hong Kong, and a
                junior member of CityU&nbsp;UR. The team builds underwater robots, so the work is as much
                about power, sensing, and control in the water as it is about what is drawn on a
                bench.
              </p>
              <p>
                Alongside that I write software. The Analog Time App is a desktop clock and timing
                suite — analog face, digital precision, and tools I actually use. Source for that,
                and for smaller experiments, is on GitHub.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <ul className="border-y border-line">
              {interests.map((interest) => {
                const Icon = interest.icon;
                return (
                  <li key={interest.title} className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-3 border-b border-line py-5 last:border-b-0">
                    <Icon className="mt-0.5 size-5 text-accent" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-medium text-fg">{interest.title}</h3>
                      <p className="mt-1 text-sm leading-normal text-muted">{interest.body}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={80}>
          <div className="panel mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs text-accent">GitHub</p>
              <p className="mt-2 font-mono text-base text-fg">github.com/T1mmy-Cheng</p>
              <p className="mt-1 text-sm text-muted">Profile, repositories, and project source.</p>
            </div>
            <a
              href={githubProfile}
              target="_blank"
              rel="noreferrer noopener"
              className="press primary-action w-full sm:w-auto"
            >
              Open GitHub
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
