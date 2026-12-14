import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  PROFILE,
  PROJECTS,
  SERVICES,
  SKILL_GROUPS,
} from "@/data/profile";
import { buildPageGraph, buildProjectNode } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Project Not Found | Muhammad Umer Aziz (@zestymec)" };
  }

  const title = `${project.title}: case study | Muhammad Umer Aziz (@zestymec)`;

  return createPageMetadata({
    title,
    description: project.summary,
    path: `/projects/${project.slug}`,
    ogType: project.slug,
    ogAlt: `${project.title} — Case study by Muhammad Umer Aziz`,
    modifiedTime: project.lastUpdated,
  });
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Projects", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ];

  const relatedService = SERVICES.find(
    (service) => service.slug === project.relatedServiceSlug
  );
  const relatedSkillGroups = SKILL_GROUPS.filter((group) =>
    project.relatedSkillGroupIds.includes(group.id)
  );
  const relatedProjects = PROJECTS.filter((item) =>
    project.relatedProjectSlugs.includes(item.slug)
  );

  const jsonLd = buildPageGraph({
    path: `/projects/${project.slug}`,
    title: `${project.title}: case study | Muhammad Umer Aziz (@zestymec)`,
    description: project.summary,
    pageType: "ItemPage",
    breadcrumbs,
    dateModified: project.lastUpdated,
    extraNodes: [buildProjectNode(project)],
  });

  return (
    <article className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container max-w-4xl">
        <Breadcrumbs items={breadcrumbs} />

        <Link
          href="/projects"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All projects
        </Link>

        <header>
          <p className="eyebrow">
            {project.categoryLabel} · {project.status}
          </p>
          <h1 className="section-title">{project.title}</h1>
          <p className="section-copy">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
            <span>
              <strong className="text-foreground">Role:</strong> {project.role}
            </span>
            {project.period && (
              <span>
                <strong className="text-foreground">Timeline:</strong> {project.period}
              </span>
            )}
            {project.lastUpdated && (
              <span>
                <strong className="text-foreground">Last updated:</strong>{" "}
                <time dateTime={project.lastUpdated}>{project.lastUpdated}</time>
              </span>
            )}
          </div>
        </header>

        <section className="mt-10 glass-card rounded-2xl p-6" aria-labelledby="problem-heading">
          <h2 id="problem-heading" className="text-xl font-semibold text-foreground">
            What problem did this project solve?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.problem}
          </p>
        </section>

        <section className="mt-6 glass-card rounded-2xl p-6" aria-labelledby="built-heading">
          <h2 id="built-heading" className="text-xl font-semibold text-foreground">
            What I built
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
            {project.whatIBuilt.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {(project.keyDecisions?.length || project.teamContribution) && (
          <section className="mt-6 glass-card rounded-2xl p-6" aria-labelledby="decisions-heading">
            <h2 id="decisions-heading" className="text-xl font-semibold text-foreground">
              Implementation decisions and team roles
            </h2>
            {project.teamContribution && (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                <strong className="text-foreground">Team/backend:</strong>{" "}
                {project.teamContribution}
              </p>
            )}
            {project.keyDecisions && (
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                {project.keyDecisions.map((decision) => (
                  <li key={decision}>{decision}</li>
                ))}
              </ul>
            )}
          </section>
        )}

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section className="glass-card rounded-2xl p-6" aria-labelledby="stack-heading">
            <h2 id="stack-heading" className="text-xl font-semibold text-foreground">
              Technology stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <section className="glass-card rounded-2xl p-6" aria-labelledby="outcome-heading">
            <h2 id="outcome-heading" className="text-xl font-semibold text-foreground">
              Outcome &amp; status
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {project.outcome}
            </p>
            <p className="mt-3 text-xs text-muted">
              Delivered by {PROFILE.name} ({PROFILE.signature}).
            </p>
          </section>
        </div>

        {project.links.length > 0 && (
          <section className="mt-8" aria-labelledby="links-heading">
            <h2 id="links-heading" className="text-lg font-semibold text-foreground">
              Live URLs, repositories, and related notes
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {project.links.map((link) =>
                link.external ? (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-primary !min-h-10 !px-4 !py-2 text-xs"
                  >
                    {link.label}
                    <ExternalLink aria-hidden="true" size={14} />
                  </a>
                ) : (
                  <Link
                    key={link.url}
                    href={link.url}
                    className="button-secondary !min-h-10 !px-4 !py-2 text-xs"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" size={14} />
                  </Link>
                )
              )}
            </div>
          </section>
        )}

        <section
          className="mt-10 grid gap-4 border-t border-border pt-8 md:grid-cols-2"
          aria-label="Related service and skill areas"
        >
          {relatedService && (
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                Related service
              </p>
              <h2 className="mt-2 text-lg font-semibold text-foreground">
                <Link href={`/services/${relatedService.slug}`} className="hover:text-accent">
                  {relatedService.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm text-muted">{relatedService.summary}</p>
              <Link
                href={`/services/${relatedService.slug}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                Explore {relatedService.shortTitle} service
                <ArrowUpRight aria-hidden="true" size={13} />
              </Link>
            </div>
          )}

          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">
              Related skill groups
            </p>
            <ul className="mt-3 space-y-2">
              {relatedSkillGroups.map((group) => (
                <li key={group.id}>
                  <Link
                    href={`/skills#${group.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-accent"
                  >
                    {group.title}
                    <ArrowUpRight aria-hidden="true" size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="mt-10" aria-labelledby="related-projects-heading">
            <h2 id="related-projects-heading" className="text-xl font-semibold text-foreground">
              Related projects
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {relatedProjects.map((related) => (
                <Link
                  key={related.slug}
                  href={`/projects/${related.slug}`}
                  className="glass-card rounded-2xl p-4 transition-colors hover:border-accent/50"
                >
                  <span className="text-xs text-accent">{related.categoryLabel}</span>
                  <span className="mt-1 block text-sm font-semibold text-foreground">
                    {related.shortTitle}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
