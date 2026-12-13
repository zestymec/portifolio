"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/profile";

export function ProjectsGrid() {
  const featuredProjects = PROJECTS.filter((project) => project.featured).slice(0, 3);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-shell section-alt"
    >
      <div className="section-container">
        <p className="eyebrow">Featured engineering work</p>
        <h2 id="projects-heading" className="section-title">
          Selected production &amp; active projects
        </h2>
        <p className="section-copy">
          Production web and mobile work at Alkhidmat Foundation Pakistan alongside
          full-stack commerce architecture on Bazaura.pk.
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="glass-card flex h-full flex-col rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {project.categoryLabel}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-muted">
                  {project.status}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
                {project.stack.slice(0, 5).map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-white/10 pt-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  Read case study <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="/projects"
          className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          Explore all 7 case studies &amp; open-source projects
          <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </section>
  );
}
