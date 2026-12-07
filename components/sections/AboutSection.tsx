import type { Profile, FocusArea } from "@/types/portfolio";

interface AboutSectionProps {
  profile: Profile;
  focusAreas: FocusArea[];
}

function FocusIcon({ id }: { id: string }) {
  if (id === "web-dev") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-gold"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }

  if (id === "networking") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 text-gold"
      >
        <rect x="2" y="3" width="20" height="8" rx="2" />
        <rect x="2" y="13" width="20" height="8" rx="2" />
        <line x1="6" y1="7" x2="6.01" y2="7" />
        <line x1="6" y1="17" x2="6.01" y2="17" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 text-gold"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

export function AboutSection({ profile, focusAreas }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <div className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-0 select-none font-serif text-6xl font-bold tracking-tight text-white/[0.04] sm:text-7xl"
              >
                About
              </span>
              <h2
                id="about-heading"
                className="relative font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                About Me
              </h2>
            </div>

            <p className="mt-5 text-base leading-relaxed text-ink/90">
              {profile.aboutLead}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {profile.aboutBody}
            </p>

            <a
              href="#experience"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-gold-hover"
            >
              <span>Experience &amp; background</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          {/* Right 3-Column Capabilities Strip */}
          <div className="grid gap-8 border-t border-line pt-8 sm:grid-cols-3 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            {focusAreas.map((area) => (
              <div key={area.id} className="space-y-2.5">
                <FocusIcon id={area.id} />
                <h3 className="text-base font-bold text-ink">{area.title}</h3>
                <p className="font-mono text-xs font-medium text-gold">
                  {area.subtitle}
                </p>
                <p className="text-sm leading-relaxed text-muted">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}