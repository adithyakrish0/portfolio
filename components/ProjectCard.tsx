import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const hasLive = project.liveUrl.trim().length > 0;
  const hasRepo = project.repoUrl.trim().length > 0;

  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      <MediaSlot project={project} index={index} />

      <div className="flex grow flex-col gap-4 p-6">
        <div>
          <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</p>
        </div>

        <ul className="flex flex-col gap-2">
          {project.bullets.map((bullet) => (
            <li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-fg/90">
              <CheckIcon />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <ul aria-label={`Tech stack for ${project.title}`} className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech} className="badge font-mono">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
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
    </article>
  );
}

function MediaSlot({ project, index }: { project: Project; index: number }) {
  const { media } = project;

  if (media?.type === "video") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-black">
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
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.src}
          alt={media.alt}
          width={960}
          height={600}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-line bg-accent-soft">
      <div aria-hidden="true" className="absolute inset-0 page-grid opacity-40" />
      <div className="relative flex flex-col items-center gap-2 text-center">
        <span
          aria-hidden="true"
          className="grid h-10 w-10 place-items-center rounded-full border border-line bg-panel text-accent"
        >
          <PlayIcon />
        </span>
        <span className="text-xs font-medium text-muted">Demo video / GIF slot</span>
        <span className="font-mono text-[0.65rem] uppercase tracking-widest text-muted/80">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 shrink-0 text-accent"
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

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="ml-0.5"
    >
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}
