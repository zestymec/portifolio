import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  EXPERIENCE_ROLE,
  FREELANCE_ROLE,
  INTERNSHIP_ROLE,
  PROFILE,
} from "@/data/profile";
import { buildPageGraph } from "@/lib/schema";
import { LAST_UPDATED_DISPLAY, LAST_UPDATED_ISO, createPageMetadata } from "@/lib/site";

const EXPERIENCE_TITLE = "Experience | Muhammad Umer Aziz";
const EXPERIENCE_DESCRIPTION =
  "Full-Stack Developer experience in contract, internship and freelance work. Review Alkhidmat Foundation Pakistan and Bazaura.pk projects.";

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
        <h1 className="section-title">Engineering Experience</h1>
        <p className="section-copy">
          {PROFILE.name} builds Next.js and React Native applications in a
          contract role, learned through an 8-month Alkhidmat internship, and
          runs independent freelance and e-commerce work.
        </p>
        <p className="mt-3 text-xs text-muted">
          Last updated: <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_DISPLAY}</time>
        </p>

        <div className="mt-10 space-y-8">
          <article className="glass-card rounded-2xl p-6 sm:p-8">
            <RoleHeader role={EXPERIENCE_ROLE} />
            <h2 className="mt-6 text-lg font-semibold text-foreground">Completed work</h2>
            <ol className="mt-4 space-y-4">
              {EXPERIENCE_ROLE.achievements.map((item) => (
                <li key={item.id} className="rounded-2xl border border-border p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">
                      {"status" in item ? item.status : "Live"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                  <TechTags tags={item.tags} />
                  {"liveUrl" in item && item.liveUrl && (
                    <a href={item.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                      Open live page <ExternalLink aria-hidden="true" size={13} />
                    </a>
                  )}
                  {"projectSlug" in item && item.projectSlug && (
                    <Link href={`/projects/${item.projectSlug}`} className="mt-3 ml-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                      Read case study <ArrowUpRight aria-hidden="true" size={13} />
                    </Link>
                  )}
                </li>
              ))}
            </ol>
            <section className="mt-6" aria-labelledby="currently-working-heading">
              <h2 id="currently-working-heading" className="text-lg font-semibold text-foreground">Currently working on</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">
                <li><strong className="text-foreground">HTML sitemap and slug restructuring:</strong> In progress. <span className="text-accent">In progress</span></li>
                <li><strong className="text-foreground">New React Native app:</strong> Campaign, checkout and payment flows are in progress with Jest and typed navigation. <span className="text-accent">In progress</span></li>
              </ul>
            </section>
          </article>

          <article className="glass-card rounded-2xl p-6 sm:p-8">
            <RoleHeader role={INTERNSHIP_ROLE} />
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Internship work was conducted before the September 2026 contract role.
            </p>
            <ol className="mt-6 space-y-4">
              {INTERNSHIP_ROLE.achievements.map((item) => (
                <li key={item.id} className="rounded-2xl border border-border p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">{item.status}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.detail}</p>
                  <TechTags tags={item.tags} />
                </li>
              ))}
            </ol>
          </article>

          <article className="glass-card rounded-2xl p-6 sm:p-8">
            <RoleHeader role={{ ...FREELANCE_ROLE, companyUrl: undefined }} />
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {FREELANCE_ROLE.clients.map((client) => (
                <li key={client.name} className="rounded-2xl border border-border p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-foreground">{client.name}</h3>
                    <span className="text-[11px] font-semibold text-accent">{client.status}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{client.detail}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/resume" className="button-primary">View resume</Link>
          <Link href="/projects" className="button-secondary">View projects</Link>
          <Link href="/contact" className="button-secondary">Contact for opportunities</Link>
        </div>
      </div>
    </section>
  );
}

function RoleHeader({ role }: { role: { role: string; company: string; period: string; location: string; companyUrl?: string } }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent">
          <Briefcase aria-hidden="true" size={20} />
        </span>
        <div>
          <h2 className="text-2xl font-semibold text-foreground">{role.role}</h2>
          <p className="mt-1 text-sm font-medium text-accent">{role.company} · {role.period}</p>
          <p className="mt-1 text-sm text-muted">{role.location}</p>
        </div>
      </div>
      {role.companyUrl && (
        <a href={role.companyUrl} target="_blank" rel="noopener noreferrer" className="button-secondary !min-h-9 !px-4 !py-1.5 text-xs">
          Visit organization <ExternalLink aria-hidden="true" size={14} />
        </a>
      )}
    </div>
  );
}

function TechTags({ tags }: { tags: readonly string[] }) {
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
      {tags.map((tag) => (
        <li key={tag} className="rounded-md border border-border px-2 py-1 text-[11px] text-muted">{tag}</li>
      ))}
    </ul>
  );
}
