import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 left-0 select-none font-serif text-6xl font-bold tracking-tight text-white/[0.04] sm:text-7xl"
          >
            Resume
          </span>
          <h2
            id="experience-heading"
            className="relative font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Experience &amp; Education
          </h2>
        </div>

        <p className="mt-3 text-sm text-muted">
          Practical field exposure across network infrastructure, digital operations, and computer science.
        </p>

        <div className="mt-10 divide-y divide-line border-t border-b border-line">
          {items.map((item) => (
            <div
              key={item.id}
              className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-8"
            >
              <div className="sm:col-span-4">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-gold">
                  {item.period}
                </p>
                <h3 className="mt-1.5 text-base font-bold text-ink">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  {item.organization} &middot; {item.location}
                </p>
              </div>

              <ul className="space-y-2 text-sm leading-relaxed text-muted sm:col-span-8">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}