import { skills } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto w-full max-w-container px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <h2 id="skills-title" className="font-display text-3xl font-semibold sm:text-4xl">
            Tools I use
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            The stack I reach for on every project.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {skills.map((group) => (
            <Reveal key={group.label}>
              <div>
                <h3 className="text-sm font-semibold text-muted">
                  {group.label}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-panel px-3 py-1.5 text-sm transition-colors hover:border-accent hover:text-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}