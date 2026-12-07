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
          className="inline-flex items-center gap-1.5 text-sm font-medium text-royal transition-colors hover:text-navy"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to projects</span>
        </Link>

        <header className="mt-8 border-b border-slate-200 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-slate-body">
              {project.category}
            </span>
            <span className="bg-pale-blue px-2.5 py-0.5 font-mono text-xs font-medium text-navy">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            {project.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-slate-body">
            {project.summary}
          </p>
        </header>

        <div className="mt-8 space-y-8">
          <section aria-labelledby="overview-heading">
            <h2
              id="overview-heading"
              className="font-mono text-xs font-semibold uppercase tracking-wider text-royal"
            >
              Technical Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-body">
              {project.details}
            </p>
          </section>

          <section aria-labelledby="stack-heading">
            <h2
              id="stack-heading"
              className="font-mono text-xs font-semibold uppercase tracking-wider text-royal"
            >
              Technology Stack
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-slate-200 px-3 py-1 font-mono text-xs text-navy"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {(project.repoUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 pt-8">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-royal"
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
                  className="inline-flex items-center rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-navy"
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