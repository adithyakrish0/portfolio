import { profile } from "@/lib/profile";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="mx-auto w-full max-w-container px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <p className="hero-in text-sm font-medium text-muted" style={{ animationDelay: "0ms" }}>
          {profile.status} · {profile.location}
        </p>

        <h1
          id="hero-title"
          className="hero-in mt-6 font-display text-[clamp(1.75rem,11vw,7.5rem)] font-semibold leading-[0.95] tracking-tight"
          style={{ animationDelay: "60ms" }}
        >
          {profile.name}
        </h1>

        <p
          className="hero-in mt-8 max-w-2xl text-xl leading-relaxed sm:text-2xl"
          style={{ animationDelay: "120ms" }}
        >
          {profile.pitch}
        </p>

        <p
          className="hero-in mt-4 max-w-2xl text-base leading-relaxed text-muted"
          style={{ animationDelay: "160ms" }}
        >
          Final-year B.Tech AI &amp; ML student. I build with agentic IDEs — Google Antigravity,
          Claude and Freebuff — then review and test the code before it ships.
        </p>

        <div
          className="hero-in mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          style={{ animationDelay: "200ms" }}
        >
          <a href="#projects" className="btn btn-primary px-6 py-3.5 text-base">
            View projects
            <span aria-hidden="true">→</span>
          </a>
          <a href="#contact" className="btn btn-secondary px-6 py-3.5 text-base">
            Contact me
          </a>
        </div>

        <dl
          className="hero-in mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-line pt-6"
          style={{ animationDelay: "260ms" }}
        >
          <div>
            <dt className="text-xs text-muted">Focus</dt>
            <dd className="mt-1 text-sm font-medium">Agents and automation</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Stack</dt>
            <dd className="mt-1 text-sm font-medium">Next.js, Supabase, Gemini</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Study</dt>
            <dd className="mt-1 text-sm font-medium">B.Tech AI &amp; ML, final year</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}