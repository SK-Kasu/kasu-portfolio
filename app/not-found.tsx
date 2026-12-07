import Link from "next/link";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-2xl px-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-gold">
          404 — Page Not Found
        </p>

        <h1
          id="not-found-heading"
          className="mt-3 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
        >
          That page isn&apos;t here.
        </h1>

        <p className="mt-4 text-base leading-relaxed text-muted">
          The link you followed may be outdated or the route may have moved. Head back to the portfolio overview or browse the featured projects.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-gold-hover"
          >
            <span>Back to Home</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center rounded-full border border-white/25 bg-transparent px-6 py-3 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-gold hover:text-gold"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}