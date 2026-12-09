import { profile } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  const hasResume = profile.resumeUrl.trim().length > 0;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 border-t border-line"
    >
      <div className="mx-auto w-full max-w-container px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <div className="card overflow-hidden">
            <div className="grid gap-10 p-7 sm:p-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">Contact</p>
                <h2 id="contact-title" className="mt-3 text-3xl font-semibold sm:text-4xl">
                  Hiring for AI automation or agents? Let&apos;s talk.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                  I am looking for a full-time role where I can build AI products and automations. I
                  reply within a day. {profile.bio}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={`mailto:${profile.email}`} className="btn btn-primary px-5 py-3">
                    Email me
                  </a>
                  {hasResume ? (
                    <a
                      href={profile.resumeUrl}
                      download
                      className="btn btn-secondary px-5 py-3"
                    >
                      Download resume
                    </a>
                  ) : (
                    <span className="btn btn-disabled px-5 py-3" aria-disabled="true">
                      Resume — coming soon
                    </span>
                  )}
                </div>
              </div>

              <ul className="flex flex-col divide-y divide-line border-t border-line pt-2 lg:border-t-0 lg:pt-0">
                <ContactRow label="Email" value={profile.email} href={`mailto:${profile.email}`} />
                <ContactRow
                  label="LinkedIn"
                  value="linkedin.com/in/…"
                  href={profile.linkedinUrl}
                  external
                />
                <ContactRow
                  label="GitHub"
                  value="github.com/adithyakrish0"
                  href={profile.githubUrl}
                  external
                />
                <ContactRow label="Location" value={profile.location} />
              </ul>
            </div>
          </div>
        </Reveal>

        <footer className="mt-10 flex flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js. No trackers.
          </p>
          <p className="font-mono">Trivandrum, Kerala · IN</p>
        </footer>
      </div>
    </section>
  );
}

type ContactRowProps = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

function ContactRow({ label, value, href, external }: ContactRowProps) {
  return (
    <li className="flex items-baseline justify-between gap-4 py-4 first:pt-0">
      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-muted">{label}</span>
      {href ? (
        <a
          href={href}
          className="link-underline text-right text-sm"
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {value}
          {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
        </a>
      ) : (
        <span className="text-right text-sm text-muted">{value}</span>
      )}
    </li>
  );
}
