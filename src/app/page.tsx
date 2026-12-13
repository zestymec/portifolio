import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, HelpCircle } from "lucide-react";
import { ContactGateway } from "@/components/contact/ContactGateway";
import { JsonLd } from "@/components/seo/JsonLd";
import { LegacyHashRedirect } from "@/components/seo/LegacyHashRedirect";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { QuickFactsCard } from "@/components/ui/QuickFactsCard";
import { NOTES } from "@/data/notes";
import { PROFILE, SERVICES } from "@/data/profile";
import { buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const HOME_TITLE = "Muhammad Umer Aziz | Full-Stack & Mobile Dev, Lahore";
const HOME_DESCRIPTION =
  "Muhammad Umer Aziz (@zestymec), Full-Stack Web & React Native Developer in Lahore, Pakistan. Explore projects, services, and hire for remote roles.";

export const metadata: Metadata = createPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  ogType: "home",
  ogAlt: "Muhammad Umer Aziz (@zestymec) — Full-Stack Developer",
  type: "profile",
  keywords: [
    "Muhammad Umer Aziz",
    "zestymec",
    "Full-Stack Developer Lahore",
    "React Native Developer Pakistan",
    "Next.js Developer",
    "Alkhidmat Foundation Pakistan",
  ],
});

export default function HomePage() {
  const jsonLd = buildPageGraph({
    path: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    pageType: "ProfilePage",
    includeOccupationStartDate: true,
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <LegacyHashRedirect />

      <HeroSection />

      <section
        aria-label="Quick facts about Muhammad Umer Aziz"
        className="px-4 pb-16 sm:px-6"
      >
        <div className="section-container">
          <QuickFactsCard title="Quick facts" />
        </div>
      </section>

      <section aria-labelledby="python-preview-heading" className="section-shell section-alt">
        <div className="section-container flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Python learning portfolio</p>
            <h2 id="python-preview-heading" className="text-2xl font-semibold text-foreground">
              Python practice, with Pandas and automation
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Explore verified practice projects using CSV/Pandas, REST APIs,
              Selenium, Beautiful Soup and Tkinter. Production Python work is
              kept separate and marked honestly.
            </p>
          </div>
          <Link href="/python" className="button-secondary shrink-0">
            View Python work <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <ProjectsGrid />

      <section
        id="services"
        aria-labelledby="services-preview-heading"
        className="section-shell"
      >
        <div className="section-container">
          <p className="eyebrow">Services</p>
          <h2 id="services-preview-heading" className="section-title">
            How I help teams and businesses ship
          </h2>
          <p className="section-copy">
            Available from {PROFILE.location} for remote engineering roles,
            contract builds, and international freelance collaboration.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="glass-card flex flex-col rounded-2xl p-5"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.summary}
                </p>
                <div className="mt-4 pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                  >
                    Explore {service.shortTitle}
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            Compare all services and FAQs
            <ArrowRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </section>

      <section
        id="notes"
        aria-labelledby="notes-preview-heading"
        className="section-shell section-alt"
      >
        <div className="section-container">
          <p className="eyebrow">Engineering notes</p>
          <h2 id="notes-preview-heading" className="section-title">
            Latest technical notes from production work
          </h2>
          <p className="section-copy">
            Practical guides on React Native deep linking, Next.js procurement
            portals, and mobile version management.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {NOTES.map((note) => (
              <article
                key={note.slug}
                className="glass-card flex flex-col rounded-2xl p-5"
              >
                <div className="flex items-center gap-2 text-xs text-muted">
                  <BookOpen aria-hidden="true" size={14} className="text-accent" />
                  {note.dateModified ? <time dateTime={note.dateModified}>{note.dateModified}</time> : <span>Publish date: TODO(confirm)</span>}
                  <span>·</span>
                  <span>{note.readingTime}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground">
                  <Link
                    href={`/notes/${note.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {note.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {note.summary}
                </p>
                <Link
                  href={`/notes/${note.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  Read technical note
                  <ArrowUpRight aria-hidden="true" size={15} />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-6">
            <Link
              href="/notes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              Browse all technical notes
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent hover:underline"
            >
              <HelpCircle aria-hidden="true" size={15} />
              Read recruiter &amp; client FAQ
            </Link>
          </div>
        </div>
      </section>

      <ContactGateway />
    </>
  );
}
