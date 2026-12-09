import { principles } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function HowIWork() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="scroll-mt-20 border-t border-line bg-panel/40"
    >
      <div className="mx-auto w-full max-w-container px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">How I work</p>
          <h2 id="process-title" className="mt-3 max-w-xl text-3xl font-semibold sm:text-4xl">
            Fast builds, honest checks.
          </h2>
        </Reveal>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 80} className="h-full">
              <li className="card h-full p-6">
                <span className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-semibold leading-snug">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{principle.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
