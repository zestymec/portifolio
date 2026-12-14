"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, GitBranch } from "lucide-react";
import {
  EARLY_AND_ADDITIONAL_PROJECTS,
  PROJECTS,
  SERVICES,
  type ProjectCategoryKey,
  type ProjectRecord,
} from "@/data/profile";

type FilterOption = "all" | ProjectCategoryKey;

const FILTERS: { id: FilterOption; label: string; anchor: string }[] = [
  { id: "all", label: "All Projects", anchor: "#all-projects" },
  { id: "web", label: "Web & Full-Stack", anchor: "#web-projects" },
  { id: "mobile", label: "Mobile Apps", anchor: "#mobile-projects" },
  { id: "python", label: "Python & Data", anchor: "#python-projects" },
];

const CATEGORY_SECTIONS: {
  id: ProjectCategoryKey;
  anchorId: string;
  title: string;
  description: string;
}[] = [
  {
    id: "web",
    anchorId: "web-projects",
    title: "Web & Full-Stack Projects",
    description:
      "Production Next.js pages on alkhidmat.org, Bazaura.pk's commerce rebuild, and client WordPress/WooCommerce builds.",
  },
  {
    id: "mobile",
    anchorId: "mobile-projects",
    title: "Mobile Applications (React Native)",
    description:
      "React Native feature work for iOS and Android alongside a new TypeScript app built from Figma.",
  },
  {
    id: "python",
    anchorId: "python-projects",
    title: "Python, Data & Automation",
    description:
      "Open-source Pandas, CSV/JSON, REST API, SMTP, and Tkinter utilities alongside shared backend work.",
  },
];

function ProjectCard({ project }: { project: ProjectRecord }) {
  const service = SERVICES.find((s) => s.slug === project.relatedServiceSlug);

  return (
    <article className="glass-card flex h-full flex-col rounded-2xl p-5">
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
        {project.stack.map((tag) => (
          <li
            key={tag}
            className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>

      {project.codeRepositories && project.codeRepositories.length > 0 && (
        <div className="mt-4 border-t border-white/10 pt-3">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted">
            <GitBranch aria-hidden="true" size={14} />
            Public repositories
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5">
            {project.links
              .filter((link) => link.external)
              .map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              ))}
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          Read case study
          <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
        {service && (
          <Link
            href={`/services/${service.slug}`}
            className="text-xs text-muted hover:text-foreground hover:underline"
          >
            {service.shortTitle}
          </Link>
        )}
      </div>
    </article>
  );
}

export function ProjectsDirectory() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const visibleSections =
    activeFilter === "all"
      ? CATEGORY_SECTIONS
      : CATEGORY_SECTIONS.filter((sec) => sec.id === activeFilter);

  return (
    <div id="all-projects" className="mt-8">
      <nav
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <a
              key={filter.id}
              href={filter.anchor}
              onClick={(event) => {
                event.preventDefault();
                setActiveFilter(filter.id);
              }}
              aria-current={isActive ? "true" : undefined}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-accent bg-accent text-slate-950"
                  : "border-white/10 bg-white/[0.03] text-muted hover:border-accent/50 hover:text-foreground"
              }`}
            >
              {filter.label}
            </a>
          );
        })}
        <a
          href="#early-projects"
          className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-accent/50 hover:text-foreground"
        >
          Early &amp; Coursework Builds
        </a>
      </nav>

      <div className="mt-10 space-y-14">
        {visibleSections.map((section) => {
          const sectionProjects = PROJECTS.filter(
            (project) => project.category === section.id
          );
          return (
            <section
              key={section.id}
              id={section.anchorId}
              aria-labelledby={`${section.anchorId}-heading`}
            >
              <div className="mb-5">
                <h2
                  id={`${section.anchorId}-heading`}
                  className="text-2xl font-semibold text-foreground"
                >
                  {section.title}
                </h2>
                <p className="mt-1 text-sm text-muted">{section.description}</p>
              </div>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {sectionProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          );
        })}

        <section
          id="early-projects"
          aria-labelledby="early-projects-heading"
          className="border-t border-border pt-10"
        >
          <h2
            id="early-projects-heading"
            className="text-2xl font-semibold text-foreground"
          >
            Additional &amp; Early Projects
          </h2>
          <p className="mt-1 text-sm text-muted">
            Foundational JavaScript and Python projects built while studying computer science and automation.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {EARLY_AND_ADDITIONAL_PROJECTS.map((item) => (
              <article key={item.id} className="glass-card rounded-2xl p-5">
                <h3 className="text-base font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {item.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                  >
                    View GitHub repository
                    <ArrowUpRight aria-hidden="true" size={13} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
