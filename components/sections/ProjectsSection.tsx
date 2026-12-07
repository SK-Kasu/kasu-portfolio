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
      className="border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 left-0 select-none font-serif text-6xl font-bold tracking-tight text-white/[0.04] sm:text-7xl"
            >
              Projects
            </span>
            <h2
              id="projects-heading"
              className="relative font-serif text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              Featured Projects
            </h2>
            <p className="mt-3 text-sm text-muted">
              A selection of practical applications and technical builds.
            </p>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gold transition-colors hover:text-gold-hover"
          >
            <span>View GitHub profile</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors hover:border-gold/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-muted">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-gold/30 bg-gold/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-gold">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold text-ink">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-gold"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-muted/85">
                  {project.details}
                </p>
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <ul
                  aria-label={`${project.title} tech stack`}
                  className="flex flex-wrap gap-1.5"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex items-center justify-between text-xs font-medium">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-gold transition-colors hover:text-gold-hover"
                  >
                    Read case study &rarr;
                  </Link>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-muted transition-colors hover:text-ink"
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