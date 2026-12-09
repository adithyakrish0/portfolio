import { profile } from "@/lib/profile";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 page-grid" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 accent-glow blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-container px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
        <p
          className="hero-in inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs font-medium text-muted"
          style={{ animationDelay: "0ms" }}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          {profile.status} · {profile.location}
        </p>

        <h1
          className="hero-in mt-6 max-w-5xl text-[clamp(2.5rem,5.6vw,4.25rem)] font-semibold leading-[1.02]"
          style={{ animationDelay: "60ms" }}
        >
          {profile.name}
          <span className="mt-3 block text-muted">{profile.firstLine}</span>
        </h1>

        <p
          className="hero-in mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl"
          style={{ animationDelay: "120ms" }}
        >
          {profile.pitch}
        </p>

        <p
          className="hero-in mt-4 max-w-2xl text-[0.95rem] leading-relaxed text-muted"
          style={{ animationDelay: "160ms" }}
        >
          Final-year B.Tech AI &amp; ML student. I build with agentic IDEs — Google Antigravity, Claude
          and Freebuff — then test and review every step before it ships.
        </p>

        <div
          className="hero-in mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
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
          className="hero-in mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-7 sm:grid-cols-3"
          style={{ animationDelay: "260ms" }}
        >
          <div>
            <dt className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">Focus</dt>
            <dd className="mt-1.5 text-sm font-medium">Agents &amp; automation</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">Stack</dt>
            <dd className="mt-1.5 text-sm font-medium">Next.js · Supabase · Gemini</dd>
          </div>
          <div>
            <dt className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">Study</dt>
            <dd className="mt-1.5 text-sm font-medium">B.Tech AI &amp; ML, final year</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
