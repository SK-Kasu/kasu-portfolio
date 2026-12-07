import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-slate-200/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <h2
          id="experience-heading"
          className="font-serif text-3xl font-bold tracking-tight text-navy"
        >
          Experience &amp; Education
        </h2>
        <p className="mt-2 text-sm text-slate-body">
          Practical field exposure across network infrastructure, digital operations, and computer science.
        </p>

        <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
          {items.map((item) => (
            <div
              key={item.id}
              className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-8"
            >
              <div className="sm:col-span-4">
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-royal">
                  {item.period}
                </p>
                <h3 className="mt-1 text-base font-bold text-navy">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-sm text-slate-body">
                  {item.organization} · {item.location}
                </p>
              </div>

              <ul className="space-y-2 text-sm leading-relaxed text-slate-body sm:col-span-8">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-royal"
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