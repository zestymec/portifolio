import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PROFILE, SERVICES } from "@/data/profile";
import { buildPageGraph, buildServiceNode } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const SERVICES_TITLE = "Web, Mobile & E-Commerce Services | Muhammad Umer Aziz (@zestymec)";
const SERVICES_DESCRIPTION =
  "Development services by Muhammad Umer Aziz (@zestymec): Next.js web apps, React Native, WordPress/WooCommerce, technical SEO, and Python automation.";

export const metadata: Metadata = createPageMetadata({
  title: SERVICES_TITLE,
  description: SERVICES_DESCRIPTION,
  path: "/services",
  ogType: "services",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  const jsonLd = buildPageGraph({
    path: "/services",
    title: SERVICES_TITLE,
    description: SERVICES_DESCRIPTION,
    pageType: "CollectionPage",
    breadcrumbs: BREADCRUMBS,
    extraNodes: SERVICES.map((service) => buildServiceNode(service)),
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />

        <p className="eyebrow">Freelance &amp; contract services</p>
        <h1 className="section-title">
          Web, Mobile, WordPress &amp; Python Development Services
        </h1>
        <p className="section-copy">
          {PROFILE.name} ({PROFILE.signature}) provides remote software
          development services from {PROFILE.location} for welfare organizations,
          growing businesses, and international product teams.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.slug}
              className="glass-card flex flex-col rounded-2xl p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                {service.serviceType}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground">
                <Link
                  href={`/services/${service.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {service.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.summary}
              </p>

              <h3 className="mt-5 text-xs font-semibold uppercase tracking-wide text-foreground">
                What is included
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-muted">
                {service.whatIsIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology stack">
                {service.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-4">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  View process, projects &amp; FAQ
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="glass-card mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Need a developer for your web or mobile roadmap?
            </h2>
            <p className="mt-1 text-sm text-muted">
              {PROFILE.availability}
            </p>
          </div>
          <Link href="/contact" className="button-primary shrink-0">
            Start a conversation <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
