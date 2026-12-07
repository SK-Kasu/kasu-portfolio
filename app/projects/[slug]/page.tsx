import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioService } from "@/server/services/portfolio.service";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await portfolioService.getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await portfolioService.getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await portfolioService.getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-gold-hover"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to projects</span>
        </Link>

        <header className="mt-8 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-muted">
              {project.category}
            </span>
            <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-mono text-xs font-medium text-gold">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-muted">
            {project.summary}
          </p>
        </header>

        <div className="mt-8 space-y-8">
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-gold"
            >
              Technical Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {project.details}
            </p>
          </section>

          <section aria-labelledby="stack-heading">
            <h2
              id="stack-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-gold"
            >
              Technology Stack
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded border border-line bg-surface px-3 py-1 font-mono text-xs text-ink"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {(project.repoUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center gap-4 border-t border-line pt-8">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-gold-hover"
                >
                  <span>View Source Repository</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-gold hover:text-gold"
                >
                  Live Deployment
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}