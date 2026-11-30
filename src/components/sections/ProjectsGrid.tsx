"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { CURATED_PROJECTS, PROJECT_FILTERS } from "@/data/projectsData";

export function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState<(typeof PROJECT_FILTERS)[number]["id"]>("all");
  const projects =
    activeFilter === "all"
      ? CURATED_PROJECTS
      : CURATED_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-shell section-alt"
    >
      <div className="section-container">
        <p className="eyebrow">Selected engineering work</p>
        <h2 id="projects-heading" className="section-title">
          Featured projects
        </h2>
        <p className="section-copy">
          Production work, projects in progress, and open-source learning work
          are labeled separately.
        </p>

        <div
          className="mt-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={activeFilter === filter.id}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                activeFilter === filter.id
                  ? "border-accent bg-accent text-slate-950"
                  : "border-white/10 bg-white/[0.03] text-muted hover:border-accent/50 hover:text-foreground"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="glass-card flex h-full flex-col rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {project.category === "web"
                    ? "Web & full-stack"
                    : project.category === "mobile"
                      ? "Mobile apps"
                      : "Python & data"}
                </span>
                {project.status && (
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-muted">
                    {project.status}
                  </span>
                )}
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {project.repos && (
                <div className="mt-4 border-t border-white/10 pt-3">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted">
                    <GitBranch aria-hidden="true" size={14} />
                    Related repositories
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {project.repos.map((repo) => (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        {repo.label}
                        <ArrowUpRight aria-hidden="true" size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {(project.slug || project.githubUrl) && (
                <div className="mt-4 border-t border-white/10 pt-3">
                  {project.slug ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                    >
                      Project details <ArrowUpRight aria-hidden="true" size={15} />
                    </Link>
                  ) : (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                    >
                      View repository <ArrowUpRight aria-hidden="true" size={15} />
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
