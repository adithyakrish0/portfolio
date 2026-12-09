import { skills } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto w-full max-w-container px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent">Skills</p>
              <h2 id="skills-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                The tools I ship with.
              </h2>
            </div>

            <dl className="grid gap-6 sm:grid-cols-3">
              {skills.map((group) => (
                <div key={group.label}>
                  <dt className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">
                    {group.label}
                  </dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-line bg-panel px-2.5 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
