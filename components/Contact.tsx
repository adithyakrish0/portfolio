import { profile } from "@/lib/profile";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  const hasResume = profile.resumeUrl.trim().length > 0;

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto w-full max-w-container px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <h2 id="contact-title" className="font-display text-3xl font-semibold sm:text-4xl">
            Get in touch
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            I am looking for a full-time role building AI products and automations. I reply within a
            day.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <p className="text-base leading-relaxed text-muted">{profile.bio}</p>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                Email me
              </a>
              {hasResume ? (
                <a href={profile.resumeUrl} download className="btn btn-secondary">
                  Download resume
                </a>
              ) : (
                <span className="btn btn-disabled" aria-disabled="true">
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

        <footer className="mt-16 border-t border-line pt-6 text-sm text-muted">
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js. No trackers.
          </p>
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
    <li className="flex min-h-11 items-center justify-between gap-4 py-2">
      <span className="text-sm text-muted">{label}</span>
      {href ? (
        <a
          href={href}
          className="link-underline inline-flex min-h-11 items-center text-right text-sm active:opacity-70"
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