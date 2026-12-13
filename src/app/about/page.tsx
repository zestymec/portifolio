import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { QuickFactsCard } from "@/components/ui/QuickFactsCard";
import {
  ACTIVE_LEARNING,
  EDUCATION_RECORDS,
  EXPERIENCE_ROLE,
  INTERNSHIP_ROLE,
  LANGUAGES,
  PROFILE,
} from "@/data/profile";
import { ALT, IMAGES } from "@/lib/images";
import { buildPageGraph } from "@/lib/schema";
import { LAST_UPDATED_DISPLAY, LAST_UPDATED_ISO, createPageMetadata } from "@/lib/site";

const ABOUT_TITLE = "About Muhammad Umer Aziz (@zestymec) | Developer";
const ABOUT_DESCRIPTION =
  "Learn about Muhammad Umer Aziz (@zestymec), Frontend Developer (Contract) at Alkhidmat Foundation Pakistan in Lahore. View background and skills.";

export const metadata: Metadata = createPageMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: "/about",
  ogType: "about",
  type: "profile",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export default function AboutPage() {
  const jsonLd = buildPageGraph({
    path: "/about",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    pageType: "ProfilePage",
    breadcrumbs: BREADCRUMBS,
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />

        <p className="eyebrow">About {PROFILE.signature}</p>
        <h1 className="section-title">
          About {PROFILE.name} ({PROFILE.signature})
        </h1>
        <p className="section-copy">
          I am {PROFILE.name} ({PROFILE.signature}), a {PROFILE.role} based in{" "}
          {PROFILE.location}. {PROFILE.summary}
        </p>
        <p className="mt-3 text-xs text-muted">
          Last updated:{" "}
          <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_DISPLAY}</time>
        </p>

        <div className="mt-8">
          <QuickFactsCard title="Key facts" />
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <article className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-foreground">
                What is my production engineering background?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Since September 2026, I have worked as an{" "}
                <strong className="text-foreground">{EXPERIENCE_ROLE.role}</strong>{" "}
                at{" "}
                <strong className="text-foreground">{EXPERIENCE_ROLE.company}</strong>.
                On the Next.js web platform, I built the Gaza Orphan Care
                sponsorship page, Gaza Winter Emergency 2026 appeal page, Procurement
                and Tenders portal, and am working on HTML sitemap and SEO slug restructuring.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                On mobile, I maintain Alkhidmat&apos;s production React Native iOS and
                Android app (deep linking, universal links, notification redirection,
                backend force-update popups, pledge swipe-to-delete, and TestFlight/App
                Store submissions) while building a restructured TypeScript React Native
                app from Figma.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                From 9 January to 8 September 2026, I worked as a{" "}
                {INTERNSHIP_ROLE.role} at {INTERNSHIP_ROLE.company}. There I built
                a Next.js and Tailwind fundraiser platform with multiple components,
                an AI-assisted campaign-writing workflow, inherited-code
                refactoring, and early React Native screens from Figma.
              </p>
            </article>

            <article className="glass-card rounded-2xl p-6">
              <h2 className="text-xl font-semibold text-foreground">
                How do I approach full-stack projects and delivery?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                I prioritize server-rendered clarity, clean backend API contracts,
                accessible responsive layouts, and maintainable TypeScript architecture.
                Alongside my contract work, I am building the{" "}
                <Link href="/projects/bazaura-pk-commerce-rebuild" className="text-accent hover:underline">
                  Bazaura.pk full-stack commerce rebuild
                </Link>{" "}
                across Next.js, React Native, and Python/SQL, delivering{" "}
                <Link href="/projects/client-wordpress-and-ecommerce-builds" className="text-accent hover:underline">
                  client WordPress and WooCommerce builds
                </Link>
                , and publishing{" "}
                <Link href="/projects/python-automation-and-api-portfolio" className="text-accent hover:underline">
                  open-source Python data and automation tools
                </Link>
                .
              </p>
            </article>
          </div>

          <figure className="glass-card overflow-hidden rounded-2xl p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
              <Image
                src={IMAGES.portrait}
                alt={ALT.portrait}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 px-1 text-xs text-muted">
              {PROFILE.name} ({PROFILE.signature}) — {PROFILE.role} in {PROFILE.location}.
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <article className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground">
              What languages do I speak?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Working across international remote teams requires clear written and spoken communication.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {LANGUAGES.map((item) => (
                <li
                  key={item.language}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm"
                >
                  <span className="font-medium text-foreground">{item.language}</span>
                  <span className="text-xs text-muted">{item.level}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground">
              Education &amp; Machine Learning path
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {EDUCATION_RECORDS.map((edu) => (
                <li key={edu.id}>
                  <strong className="text-foreground">{edu.program}</strong> —{" "}
                  {edu.institution} ({edu.period})
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              Active learning tracks include {ACTIVE_LEARNING.map((t) => t.title).join(", ")}.
            </p>
            <Link
              href="/education"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              View full education &amp; learning path
              <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </article>
        </div>

        <nav aria-label="Related profile pages" className="mt-10 flex flex-wrap gap-3">
          <Link href="/experience" className="button-primary">
            View Experience <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          <Link href="/skills" className="button-secondary">
            Explore Skills
          </Link>
          <Link href="/projects" className="button-secondary">
            Browse Projects
          </Link>
          <Link href="/contact" className="button-secondary">
            Contact Me
          </Link>
        </nav>
      </div>
    </section>
  );
}
