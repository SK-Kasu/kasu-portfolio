import Link from "next/link";
import type { Project } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: Project[];
  githubUrl: string;
}

export function ProjectsSection({ projects, githubUrl }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-200/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="projects-heading"
              className="font-serif text-3xl font-bold tracking-tight text-navy"
            >
              Featured Projects
            </h2>
            <p className="mt-2 text-sm text-slate-body">
              A selection of practical applications and technical builds.
            </p>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-royal transition-colors hover:text-navy"
          >
            <span>View GitHub profile</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between border border-slate-200 bg-surface p-6 transition-colors hover:border-navy/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-slate-body">
                    {project.category}
                  </span>
                  <span className="bg-pale-blue px-2.5 py-0.5 font-mono text-[11px] font-medium text-navy">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-navy">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-royal"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-body">
                  {project.summary}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-slate-body/90">
                  {project.details}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <ul
                  aria-label={`${project.title} tech stack`}
                  className="flex flex-wrap gap-1.5"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-body"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between text-xs font-medium">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-royal transition-colors hover:text-navy"
                  >
                    Read case study &rarr;
                  </Link>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-slate-body transition-colors hover:text-navy"
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}