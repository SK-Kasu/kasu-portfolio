import type { Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-slate-200/80 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <p className="text-lg font-medium text-royal sm:text-xl">
            Hi, I&apos;m {profile.displayName}.
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-serif text-4xl font-bold tracking-tight text-navy sm:text-5xl sm:leading-[1.15]"
          >
            {profile.headline}
          </h1>

          <p className="mt-6 text-base leading-relaxed text-slate-body sm:text-lg">
            {profile.bio}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-royal"
            >
              <span>View My Work</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-slate-300 bg-surface px-6 py-3 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-pale-blue/50"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}