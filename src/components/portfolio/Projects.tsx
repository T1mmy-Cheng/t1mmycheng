import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Reveal } from "@/components/portfolio/Reveal";

export function Projects() {
  const featured = projects.filter((project) => project.status === "featured");
  const rest = projects.filter((project) => project.status !== "featured");

  return (
    <section id="projects" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="section-title text-fg">Projects</h2>
            <span className="font-mono text-xs text-subtle">02</span>
          </div>
          <p className="mt-4 max-w-xl text-sm leading-normal text-muted">
            The analog timing suite is the project to open first. Other software sits beside it,
            and CityU UR work will join this grid when it is ready to show.
          </p>
        </Reveal>
        <div className="mt-10 space-y-4">
          {featured.map((project) => (
            <Reveal key={project.id}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
          <div className="grid gap-4 md:grid-cols-2">
            {rest.map((project, index) => (
              <Reveal key={project.id} delay={index * 70} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
