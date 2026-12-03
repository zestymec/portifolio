import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PROFILE, PROJECTS, SERVICES } from "@/data/profile";
import { buildFaqNode, buildPageGraph, buildServiceNode } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getService(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}

function clampDescription(text: string): string {
  const cta = " Request a quote.";
  const maxBase = 154 - cta.length;
  if (text.length <= maxBase) return `${text}${cta}`;
  return `${text.slice(0, maxBase - 1).trimEnd()}…${cta}`;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) {
    return { title: "Service Not Found | Muhammad Umer Aziz" };
  }

  const title = `${service.shortTitle} | Muhammad Umer Aziz`;
  return createPageMetadata({
    title,
    description: clampDescription(service.summary),
    path: `/services/${service.slug}`,
    ogType: service.slug,
    ogAlt: `${service.title} by Muhammad Umer Aziz (@zestymec)`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortTitle, path: `/services/${service.slug}` },
  ];

  const relatedProjects = PROJECTS.filter((project) =>
    service.relatedProjectSlugs.includes(project.slug)
  );

  const jsonLd = buildPageGraph({
    path: `/services/${service.slug}`,
    title: `${service.shortTitle} | Muhammad Umer Aziz`,
    description: clampDescription(service.summary),
    pageType: "ItemPage",
    breadcrumbs,
    extraNodes: [
      buildServiceNode(service),
      buildFaqNode(`/services/${service.slug}`, service.faqs),
    ],
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container max-w-4xl">
        <Breadcrumbs items={breadcrumbs} />

        <Link
          href="/services"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All services
        </Link>

        <header>
          <p className="eyebrow">
            Service · {PROFILE.name} ({PROFILE.signature})
          </p>
          <h1 className="section-title">{service.title}</h1>
          <p className="section-copy">{service.summary}</p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="glass-card rounded-2xl p-6" aria-labelledby="who-heading">
            <h2 id="who-heading" className="text-xl font-semibold text-foreground">
              Who this service is for
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {service.whoItIsFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="glass-card rounded-2xl p-6" aria-labelledby="included-heading">
            <h2 id="included-heading" className="text-xl font-semibold text-foreground">
              What is included
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {service.whatIsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-8 glass-card rounded-2xl p-6" aria-labelledby="process-heading">
          <h2 id="process-heading" className="text-xl font-semibold text-foreground">
            Delivery process
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {service.process.map((phase) => (
              <div
                key={phase.step}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <h3 className="text-sm font-semibold text-accent">{phase.step}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {phase.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8" aria-labelledby="service-stack-heading">
          <h2 id="service-stack-heading" className="text-xl font-semibold text-foreground">
            Core technologies
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {service.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        {relatedProjects.length > 0 && (
          <section className="mt-10" aria-labelledby="service-projects-heading">
            <h2 id="service-projects-heading" className="text-xl font-semibold text-foreground">
              Relevant projects &amp; proof of work
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="glass-card rounded-2xl p-5 transition-colors hover:border-accent/50"
                >
                  <span className="text-xs font-semibold uppercase text-accent">
                    {project.status}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted">{project.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    Read case study <ArrowUpRight aria-hidden="true" size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="mt-10" aria-labelledby="service-faq-heading">
          <h2 id="service-faq-heading" className="text-2xl font-semibold text-foreground">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-4">
            {service.faqs.map((faq) => (
              <article key={faq.question} className="glass-card rounded-2xl p-5">
                <h3 className="text-base font-semibold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </section>

        <div className="glass-card mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Ready to discuss {service.shortTitle}?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Email {PROFILE.email} or send your scope via the contact form.
            </p>
          </div>
          <Link href="/contact" className="button-primary shrink-0">
            Get in touch <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
