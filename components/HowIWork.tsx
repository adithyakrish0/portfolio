import { principles } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function HowIWork() {
  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-20 border-t border-line bg-panel/60">
      <div className="mx-auto w-full max-w-container px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <h2 id="process-title" className="font-display text-3xl font-semibold sm:text-4xl">
            How I work
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            I plan the work, build with agents, test against real services, and ship with safeguards.
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {principles.map((principle) => (
            <Reveal key={principle.title}>
              <li className="flex flex-col gap-3">
                <h3 className="font-display text-xl font-semibold">{principle.title}</h3>
                <p className="text-base leading-relaxed text-muted">{principle.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}