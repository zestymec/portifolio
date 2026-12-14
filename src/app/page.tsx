import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, HelpCircle } from "lucide-react";
import { ContactGateway } from "@/components/contact/ContactGateway";
import { JsonLd } from "@/components/seo/JsonLd";
import { LegacyHashRedirect } from "@/components/seo/LegacyHashRedirect";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { QuickFactsCard } from "@/components/ui/QuickFactsCard";
import { NOTES } from "@/data/notes";
import { HOME_FAQS, PROFILE, SERVICES } from "@/data/profile";
import { buildFaqNode, buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const HOME_TITLE = `${PROFILE.name} (${PROFILE.signature}) | ${PROFILE.headline}`;
const HOME_DESCRIPTION =
  "Muhammad Umer Aziz (@zestymec) builds Next.js web platforms and React Native apps for Alkhidmat Foundation Pakistan and e-commerce clients.";

export const metadata: Metadata = createPageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
  ogType: "home",
  ogAlt: `Muhammad Umer Aziz (@zestymec) — ${PROFILE.headline}`,
  type: "profile",
  keywords: [
    "Muhammad Umer Aziz",
    "zestymec",
    PROFILE.headline,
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
    extraNodes: [buildFaqNode("/", HOME_FAQS)],
  });

  return (
    <>
      <JsonLd data={jsonLd} />
      <LegacyHashRedirect />

      <HeroSection />

      <section aria-label="Quick answer" className="px-4 pb-12 sm:px-6">
        <div className="section-container rounded-2xl border border-border bg-surface p-5 sm:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">
            Quick answer
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
            {PROFILE.name} (@zestymec) is a web and mobile developer based in{" "}
            {PROFILE.location}. He works with Next.js, React, TypeScript, and
            React Native at Alkhidmat Foundation Pakistan and is available for
            remote roles and freelance projects. {PROFILE.timezone}.
          </p>
        </div>
      </section>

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
            <p className="eyebrow">Advancing Python</p>
            <h2 id="python-preview-heading" className="text-2xl font-semibold text-foreground">
              Python projects in data, APIs and automation
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              I’m advancing my Python skills with projects using Pandas, CSV data,
              REST APIs, Selenium, Beautiful Soup, and Tkinter. In-progress client
              work is listed separately.
            </p>
          </div>
          <Link href="/python" className="button-secondary shrink-0">
            View Python work <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <ProjectsGrid />
      <TestimonialsSection />

      <section
        id="services"
        aria-labelledby="services-preview-heading"
        className="section-shell"
      >
        <div className="section-container">
          <p className="eyebrow">Services</p>
          <h2 id="services-preview-heading" className="section-title">
          Web, mobile and e-commerce services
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
                  {note.datePublished && (
                    <>
                      <time dateTime={note.datePublished}>{note.datePublished}</time>
                      <span>·</span>
                    </>
                  )}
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

      <section aria-labelledby="home-faq-heading" className="section-shell">
        <div className="section-container">
          <p className="eyebrow">Recruiter and client FAQ</p>
          <h2 id="home-faq-heading" className="section-title">
            Common questions
          </h2>
          <div className="mt-6 space-y-3">
            {HOME_FAQS.map((faq) => (
              <details key={faq.id} className="glass-card rounded-xl p-4">
                <summary className="cursor-pointer font-semibold text-foreground">
                  {faq.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactGateway />
    </>
  );
}
