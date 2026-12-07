import type { Profile } from "@/types/portfolio";
import { SocialIcon } from "@/components/ui/SocialIcon";

interface ContactSectionProps {
  profile: Profile;
  whatsappUrl: string;
}

export function ContactSection({ profile, whatsappUrl }: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-royal">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl"
          >
            Let&apos;s discuss a project or role.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-body">
            Available for junior software engineering opportunities, IT support and networking roles, and practical web development builds.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-royal"
            >
              <span>Email Me</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-slate-300 bg-surface px-6 py-3 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-pale-blue/50"
            >
              WhatsApp
            </a>
          </div>

          {profile.socials.length > 0 && (
            <div className="mt-10 border-t border-slate-200 pt-6">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-body">
                Elsewhere online
              </p>
              <ul
                aria-label="Social profiles"
                className="mt-4 flex flex-wrap items-center gap-3"
              >
                {profile.socials.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      title={social.platform}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-surface text-navy transition-colors hover:border-navy hover:bg-pale-blue/50 hover:text-royal"
                    >
                      <SocialIcon platform={social.platform} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}