import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuickFactsCard } from "@/components/ui/QuickFactsCard";
import { EXPERIENCE_ROLE, PROFILE, PROJECTS } from "@/data/profile";
import { buildPageGraph } from "@/lib/schema";
import { LAST_UPDATED_DISPLAY, LAST_UPDATED_ISO, createPageMetadata } from "@/lib/site";

const EXPERIENCE_TITLE = "Experience | Muhammad Umer Aziz at Alkhidmat";
const EXPERIENCE_DESCRIPTION =
  "Associate Front-End Developer (Contract) at Alkhidmat Foundation Pakistan since September 2026. Explore live Next.js and React Native deliverables.";

export const metadata: Metadata = createPageMetadata({
  title: EXPERIENCE_TITLE,
  description: EXPERIENCE_DESCRIPTION,
  path: "/experience",
  ogType: "experience",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Experience", path: "/experience" },
];

export default function ExperiencePage() {
  const jsonLd = buildPageGraph({
    path: "/experience",
    title: EXPERIENCE_TITLE,
    description: EXPERIENCE_DESCRIPTION,
    pageType: "WebPage",
    breadcrumbs: BREADCRUMBS,
    includeOccupationStartDate: true,
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />

        <p className="eyebrow">Work experience</p>
        <h1 className="section-title">
          Engineering Experience — {EXPERIENCE_ROLE.company}
        </h1>
        <p className="section-copy">
          {PROFILE.name} ({PROFILE.signature}) works as an{" "}
          {EXPERIENCE_ROLE.role} at {EXPERIENCE_ROLE.company} (
          {EXPERIENCE_ROLE.period}) in {EXPERIENCE_ROLE.location}, shipping
          production Next.js web platforms and React Native iOS/Android apps.
        </p>
        <p className="mt-3 text-xs text-muted">
          Last updated:{" "}
          <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_DISPLAY}</time>
        </p>

        <div className="mt-8">
          <QuickFactsCard
            title="Key facts"
            facts={[
              { label: "Organization", value: EXPERIENCE_ROLE.company },
              { label: "Role", value: EXPERIENCE_ROLE.role },
              { label: "Tenure", value: EXPERIENCE_ROLE.period },
              { label: "Location", value: EXPERIENCE_ROLE.location },
              {
                label: "Core platforms",
                value: "alkhidmat.org (Next.js) & React Native (iOS and Android)",
              },
              {
                label: "Availability",
                value: PROFILE.availability,
              },
            ]}
          />
        </div>

        <article className="glass-card mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent">
                <Briefcase aria-hidden="true" size={20} />
              </span>
              <div>
                <h2 className="text-2xl font-semibold text-foreground">
                  {EXPERIENCE_ROLE.role}
                </h2>
                <p className="mt-1 text-sm font-medium text-accent">
                  {EXPERIENCE_ROLE.company} · {EXPERIENCE_ROLE.period}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {EXPERIENCE_ROLE.location}
                </p>
              </div>
            </div>
            <a
              href={EXPERIENCE_ROLE.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-secondary !min-h-9 !px-4 !py-1.5 text-xs"
            >
              Visit alkhidmat.org
              <ExternalLink aria-hidden="true" size={14} />
            </a>
          </div>

          <h3 className="mt-6 text-lg font-semibold text-foreground">
            What have I shipped at Alkhidmat Foundation Pakistan?
          </h3>
          <p className="mt-2 text-sm text-muted">
            Every deliverable below was built for production web users or iOS and
            Android mobile releases:
          </p>

          <ol className="mt-6 space-y-4">
            {EXPERIENCE_ROLE.achievements.map((item, idx) => (
              <li
                key={item.id}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="text-base font-semibold text-foreground">
                    {idx + 1}. {item.title}
                  </h4>
                  <div className="flex flex-wrap gap-3 text-xs font-semibold">
                    {"liveUrl" in item && item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent hover:underline"
                      >
                        Live page
                        <ExternalLink aria-hidden="true" size={13} />
                      </a>
                    )}
                    {"projectSlug" in item && item.projectSlug && (
                      <Link
                        href={`/projects/${item.projectSlug}`}
                        className="inline-flex items-center gap-1 text-accent hover:underline"
                      >
                        Case study
                        <ArrowUpRight aria-hidden="true" size={13} />
                      </Link>
                    )}
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </article>

        <section className="mt-12" aria-labelledby="independent-work-heading">
          <h2 id="independent-work-heading" className="text-2xl font-semibold text-foreground">
            Independent Full-Stack, WordPress, and Python Work
          </h2>
          <p className="mt-2 text-sm text-muted">
            Alongside contract work, I build full-stack e-commerce platforms,
            WordPress/WooCommerce client sites, and open-source Python tools.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {PROJECTS.filter(
              (p) =>
                p.slug === "bazaara-pk-commerce-rebuild" ||
                p.slug === "client-wordpress-and-ecommerce-builds" ||
                p.slug === "python-automation-and-api-portfolio"
            ).map((project) => (
              <article key={project.slug} className="glass-card rounded-2xl p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {project.status}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-foreground">
                  <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-muted">{project.summary}</p>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                >
                  View project details <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/resume" className="button-primary">
            View Full Resume (HTML &amp; PDF)
          </Link>
          <Link href="/services" className="button-secondary">
            Explore Services
          </Link>
          <Link href="/contact" className="button-secondary">
            Contact for Opportunities
          </Link>
        </div>
      </div>
    </section>
  );
}
