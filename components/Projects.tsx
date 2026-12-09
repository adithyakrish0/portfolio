import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-container px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <h2 id="projects-title" className="font-display text-3xl font-semibold sm:text-4xl">
            Projects
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Three products I built end to end. Each one takes a manual task and makes it run on its
            own.
          </p>
        </Reveal>

        <div className="mt-4">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 60}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}