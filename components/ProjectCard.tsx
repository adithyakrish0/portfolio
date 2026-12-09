import type { Project } from "@/lib/projects";
import { ProjectMock } from "@/components/ProjectMock";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const hasLive = project.liveUrl.trim().length > 0;
  const hasRepo = project.repoUrl.trim().length > 0;

  return (
    <article className="row py-12 sm:py-16">
      <div
        className={`mx-auto flex w-full max-w-container flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:gap-12 ${
          index % 2 === 1 ? "md:flex-row-reverse" : ""
        }`}
      >
        <div className="flex-1">
          <p className="font-display text-5xl font-semibold text-muted/40 sm:text-6xl">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{project.title}</h3>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-muted">{project.problem}</p>

          <ul className="mt-5 flex flex-col gap-2">
            {project.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-2.5 text-base leading-relaxed">
                <CheckIcon />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <ul aria-label={`Tech stack for ${project.title}`} className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="badge">
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Live demo
                <span className="sr-only"> for {project.title} (opens in a new tab)</span>
                <ExternalIcon />
              </a>
            ) : (
              <span className="btn btn-disabled btn-sm" aria-disabled="true">
                Live demo — coming soon
              </span>
            )}

            {hasRepo ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                GitHub
                <span className="sr-only"> repository for {project.title} (opens in a new tab)</span>
              </a>
            ) : (
              <span className="btn btn-disabled btn-sm" aria-disabled="true">
                Code — coming soon
              </span>
            )}
          </div>
        </div>

        <div className="flex-1">
          <div className="overflow-hidden rounded-xl border border-line bg-panel shadow-sm">
            <MediaSlot project={project} index={index} />
          </div>
        </div>
      </div>
    </article>
  );
}

function MediaSlot({ project }: { project: Project; index: number }) {
  const { media } = project;

  if (media?.type === "video") {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-black">
        <video
          className="h-full w-full object-cover"
          controls
          muted
          loop
          playsInline
          preload="metadata"
          poster={media.poster}
          aria-label={media.alt}
        >
          <source src={media.src} />
        </video>
      </div>
    );
  }

  if (media?.type === "gif") {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden bg-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.src}
          alt={media.alt}
          width={960}
          height={720}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full">
      <ProjectMock slug={project.slug} />
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-1 shrink-0 text-accent"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}