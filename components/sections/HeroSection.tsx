import type { Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-line py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Hello!
          </p>

          <h1
            id="hero-heading"
            className="mt-3 font-serif text-4xl font-bold tracking-tight text-ink sm:text-6xl sm:leading-[1.1]"
          >
            I&apos;m <span className="text-gold">{profile.displayName}</span>
            <span className="mt-3 block font-sans text-xl font-normal text-ink/90 sm:text-2xl">
              {profile.headline}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.bio}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-gold-hover"
            >
              <span>View My Work</span>
              <span aria-hidden="true">&rarr;</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/25 bg-transparent px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-gold hover:text-gold"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}