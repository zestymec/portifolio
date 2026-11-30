import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FLAGSHIP_PROJECTS } from "@/data/projectsData";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return FLAGSHIP_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = FLAGSHIP_PROJECTS.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} | Muhammad Umer Aziz`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = FLAGSHIP_PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="section-shell">
      <div className="section-container max-w-4xl">
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-accent"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All projects
        </Link>

        <header>
          <p className="eyebrow">{project.category} · {project.period}</p>
          <h1 className="section-title">{project.title}</h1>
          <p className="mt-3 text-lg font-medium text-accent">
            {project.subtitle}
          </p>
          <p className="section-copy">{project.summary}</p>
          <p className="mt-4 text-sm text-muted">
            Role: {project.role} · Status: {project.status}
          </p>
        </header>

        <section className="mt-10" aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="text-xl font-semibold text-foreground">
            Technologies
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="text-xl font-semibold text-foreground">
            Work overview
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.context}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.solution}
          </p>
        </section>

        <section className="mt-10" aria-labelledby="highlights-heading">
          <h2 id="highlights-heading" className="text-xl font-semibold text-foreground">
            Project details
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {project.keyFeatures.map((feature) => (
              <li key={feature.title} className="glass-card rounded-2xl p-4">
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="status-heading">
          <h2 id="status-heading" className="text-xl font-semibold text-foreground">
            Status detail
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-2xl p-4">
              <h3 className="font-semibold text-foreground">Shipped / production work</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {project.shippedVsInProgress.shipped.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
                {!project.shippedVsInProgress.shipped.length && (
                  <li>No completed rebuild milestones are listed here.</li>
                )}
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-4">
              <h3 className="font-semibold text-foreground">In progress</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {project.shippedVsInProgress.inProgress.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {project.repos && (
          <nav aria-label="Project repositories" className="mt-8 flex flex-wrap gap-4">
            {project.repos.map((repository) => (
              <a
                key={repository.url}
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                {repository.label}
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            ))}
          </nav>
        )}
      </div>
    </article>
  );
}
