import { ArrowUpRight } from "lucide-react";
import { statusLabel, type Project } from "@/data/projects";
import { AnalogClock } from "@/components/portfolio/AnalogClock";
import { cn } from "@/lib/cn";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const featured = project.status === "featured";

  return (
    <article className={cn("panel flex h-full flex-col", featured && "md:grid md:grid-cols-[11.5rem_minmax(0,1fr)] md:items-center md:gap-8")}>
      {featured ? (
        <div className="panel-inset mb-6 flex items-center justify-center px-4 py-6 md:mb-0">
          {project.id === "global-flight-simulator" ? (
            <div className="flex size-28 items-center justify-center rounded-2xl border border-line bg-bg/60 text-accent">
              <img
                src="/gfs.svg"
                alt="Global Flight Simulator"
                className="size-20"
                aria-hidden="true"
              />
            </div>
          ) : (
            <AnalogClock variant="compact" />
          )}
        </div>
      ) : null}
      <div className="flex h-full min-w-0 flex-col">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-subtle">
          <span className={project.status === "upcoming" ? "text-muted" : "text-accent"}>
            {statusLabel[project.status]}
          </span>
          <span aria-hidden="true">/</span>
          <span>{project.meta}</span>
        </div>
        <h3 className={cn("mt-3 font-medium tracking-tight text-fg", featured ? "text-2xl" : "text-xl")}>
          {project.title}
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-normal text-muted">
          {featured ? (project.overview ?? project.summary) : project.summary}
        </p>
        {!featured && project.highlights.length > 0 ? (
          <ul className="mt-5 space-y-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-normal text-fg">
                <span className="mt-2 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {project.stack.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:flex-wrap">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
              className={project.liveUrl ? "press primary-action" : "press primary-action"}
            >
              Repository
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : (
            <p className="font-mono text-xs text-subtle">
              {project.status === "upcoming"
                ? "Project will be updated soon"
                : "Repository to be added"}
            </p>
          )}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="press secondary-action"
            >
              Try it
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
