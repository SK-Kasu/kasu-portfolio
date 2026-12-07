import Link from "next/link";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="py-24 sm:py-32"
    >
      <div className="mx-auto max-w-2xl px-6">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-royal">
          404 — Page Not Found
        </p>

        <h1
          id="not-found-heading"
          className="mt-3 font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl"
        >
          That page isn&apos;t here.
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-body">
          The link you followed may be outdated or the route may have moved. Head back to the portfolio overview or browse the featured projects.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-royal"
          >
            <span>Back to Home</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center rounded-full border border-slate-300 bg-surface px-6 py-3 text-sm font-medium text-navy transition-colors hover:border-navy hover:bg-pale-blue/50"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  );
}