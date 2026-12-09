import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-20 border-t border-line"
    >
      <div className="mx-auto w-full max-w-container px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Projects</p>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="projects-title" className="max-w-xl text-3xl font-semibold sm:text-4xl">
              Three builds, one pattern: take manual work and make it run itself.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Each one runs on Next.js, Supabase and Gemini, built end to end with agentic IDEs.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80} className="h-full">
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
