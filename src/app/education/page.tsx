import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ACTIVE_LEARNING, EDUCATION_RECORDS, PROFILE } from "@/data/profile";
import { ALT, IMAGES } from "@/lib/images";
import { buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const EDUCATION_TITLE = "Education & Learning | Muhammad Umer Aziz";
const EDUCATION_DESCRIPTION =
  "BS Computer Science at Virtual University of Pakistan, FSc at Government College of Science Lahore, and active Python/ML/MLOps learning. Explore now.";

export const metadata: Metadata = createPageMetadata({
  title: EDUCATION_TITLE,
  description: EDUCATION_DESCRIPTION,
  path: "/education",
  ogType: "education",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Education", path: "/education" },
];

export default function EducationPage() {
  const jsonLd = buildPageGraph({
    path: "/education",
    title: EDUCATION_TITLE,
    description: EDUCATION_DESCRIPTION,
    pageType: "WebPage",
    breadcrumbs: BREADCRUMBS,
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />

        <p className="eyebrow">Academic &amp; continuous learning</p>
        <h1 className="section-title">
          Education and Continuous Learning
        </h1>
        <p className="section-copy">
          {PROFILE.name} ({PROFILE.signature}) is pursuing a BS in Computer Science
          at Virtual University of Pakistan (Fall 2026 to present) after completing
          FSc Pre-Engineering at Government College of Science, Lahore (2024 to
          2026), alongside structured Python, Machine Learning, and MLOps learning.
        </p>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-foreground">
              Formal Education
            </h2>
            {EDUCATION_RECORDS.map((record) => (
              <article key={record.id} className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent">
                    <GraduationCap aria-hidden="true" size={18} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {record.program}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {record.institution}
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {record.period} · {record.location}
                    </p>
                    <ul className="mt-3 space-y-1 text-sm text-muted">
                      {record.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <figure className="glass-card overflow-hidden rounded-2xl p-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src={IMAGES.education}
                alt={ALT.education}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="mt-3 px-1 text-xs text-muted">
              {ALT.education}.
            </figcaption>
          </figure>
        </div>

        <section className="mt-12" aria-labelledby="active-learning-heading">
          <h2 id="active-learning-heading" className="text-2xl font-semibold text-foreground">
            Active Learning Tracks (Python, Machine Learning &amp; MLOps)
          </h2>
          <p className="mt-2 text-sm text-muted">
            These coursework and community tracks represent ongoing skill expansion
            and are kept distinct from production software engineering roles.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {ACTIVE_LEARNING.map((track) => (
              <article key={track.id} className="glass-card rounded-2xl p-5">
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                  {track.period}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {track.title}
                </h3>
                <p className="mt-1 text-sm text-accent">{track.platform}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics covered">
                  {track.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-lg border border-border px-2.5 py-1 text-xs text-muted"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/projects/python-automation-and-api-portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            See Python &amp; Data projects <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
          <Link
            href="/skills"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-accent hover:underline"
          >
            View complete technical stack <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
