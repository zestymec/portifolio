import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileDown } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  ACTIVE_LEARNING,
  EARLY_AND_ADDITIONAL_PROJECTS,
  EDUCATION_RECORDS,
  EXPERIENCE_ROLE,
  INTERNSHIP_ROLE,
  FREELANCE_ROLE,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/profile";
import { buildPageGraph } from "@/lib/schema";
import { LAST_UPDATED_DISPLAY, LAST_UPDATED_ISO, createPageMetadata } from "@/lib/site";

const RESUME_TITLE = "Resume & CV | Muhammad Umer Aziz (@zestymec)";
const RESUME_DESCRIPTION =
  "HTML resume and PDF CV of Muhammad Umer Aziz (@zestymec), Full-Stack & React Native Developer at Alkhidmat Foundation Pakistan. Download CV now.";

export const metadata: Metadata = createPageMetadata({
  title: RESUME_TITLE,
  description: RESUME_DESCRIPTION,
  path: "/resume",
  ogType: "resume",
  type: "profile",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Resume", path: "/resume" },
];

export default function ResumePage() {
  const jsonLd = buildPageGraph({
    path: "/resume",
    title: RESUME_TITLE,
    description: RESUME_DESCRIPTION,
    pageType: "ProfilePage",
    breadcrumbs: BREADCRUMBS,
    includeOccupationStartDate: true,
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container max-w-4xl">
        <Breadcrumbs items={BREADCRUMBS} />

        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
          <div>
            <p className="eyebrow">Curriculum Vitae</p>
            <h1 className="section-title">
              {PROFILE.name} ({PROFILE.signature})
            </h1>
            <p className="mt-2 text-base font-medium text-accent">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <p className="mt-2 text-xs text-muted">
              Last updated:{" "}
              <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_DISPLAY}</time>
            </p>
          </div>
          <a
            href={PROFILE.resumePdfUrl}
            download="Muhammad_Umer_Aziz_CV.pdf"
            className="button-primary shrink-0"
          >
            <FileDown aria-hidden="true" size={16} />
            Download PDF Resume
          </a>
        </div>

        <section className="mt-8" aria-labelledby="resume-summary-heading">
          <h2 id="resume-summary-heading" className="text-xl font-semibold text-foreground">
            Professional Summary
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {PROFILE.summary} {PROFILE.availability}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            <li>
              <strong className="text-foreground">Email:</strong>{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-accent hover:underline">
                {PROFILE.email}
              </a>
            </li>
            <li>
              <strong className="text-foreground">GitHub:</strong>{" "}
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                github.com/zestymec
              </a>
            </li>
            <li>
              <strong className="text-foreground">LinkedIn:</strong>{" "}
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                linkedin.com/in/zestymec
              </a>
            </li>
            <li>
              <strong className="text-foreground">Kaggle:</strong>{" "}
              <a
                href={PROFILE.links.kaggle}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                kaggle.com/zestymec
              </a>
            </li>
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="resume-experience-heading">
          <h2 id="resume-experience-heading" className="text-xl font-semibold text-foreground">
            Experience
          </h2>
          <article className="glass-card mt-4 rounded-2xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-foreground">
                {EXPERIENCE_ROLE.role} — {EXPERIENCE_ROLE.company}
              </h3>
              <span className="text-xs font-medium text-accent">
                {EXPERIENCE_ROLE.period}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">{EXPERIENCE_ROLE.location}</p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {EXPERIENCE_ROLE.achievements.map((item) => (
                <li key={item.id} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>
                    <strong className="text-foreground">{item.title}:</strong>{" "}
                    {item.detail}
                  </span>
                </li>
              ))}
            </ul>
          </article>
          <article className="glass-card mt-4 rounded-2xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-foreground">
                {INTERNSHIP_ROLE.role} — {INTERNSHIP_ROLE.company}
              </h3>
              <span className="text-xs font-medium text-accent">{INTERNSHIP_ROLE.period}</span>
            </div>
            <p className="mt-1 text-xs text-muted">{INTERNSHIP_ROLE.location}</p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
              {INTERNSHIP_ROLE.achievements.map((item) => (
                <li key={item.id} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span><strong className="text-foreground">{item.title}:</strong> {item.detail}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="glass-card mt-4 rounded-2xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-foreground">{FREELANCE_ROLE.role}</h3>
              <span className="text-xs font-medium text-accent">{FREELANCE_ROLE.period}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {FREELANCE_ROLE.clients.map((client) => `${client.name}: ${client.detail}`).join(" · ")}
            </p>
          </article>
        </section>

        <section className="mt-10" aria-labelledby="resume-projects-heading">
          <h2 id="resume-projects-heading" className="text-xl font-semibold text-foreground">
            Selected Projects
          </h2>
          <div className="mt-4 space-y-3">
            {PROJECTS.filter(
              (p) =>
                p.slug === "bazaura-pk-commerce-rebuild" ||
                p.slug === "python-automation-and-api-portfolio" ||
                p.slug === "client-wordpress-and-ecommerce-builds"
            ).map((project) => (
              <article key={project.slug} className="glass-card rounded-2xl p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                      {project.title}
                    </Link>
                  </h3>
                  <span className="text-xs text-accent">{project.status}</span>
                </div>
                <p className="mt-1.5 text-sm text-muted">{project.summary}</p>
              </article>
            ))}
            <article className="glass-card rounded-2xl p-5">
              <h3 className="text-base font-semibold text-foreground">
                Early &amp; Coursework Projects
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                {EARLY_AND_ADDITIONAL_PROJECTS.map((item) => item.title).join(" · ")}
              </p>
            </article>
          </div>
        </section>

        <section className="mt-10" aria-labelledby="resume-skills-heading">
          <h2 id="resume-skills-heading" className="text-xl font-semibold text-foreground">
            Technical Skills
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="glass-card rounded-2xl p-4">
                <h3 className="text-sm font-semibold text-accent">{group.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {group.skills.map((s) => s.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section aria-labelledby="resume-edu-heading">
            <h2 id="resume-edu-heading" className="text-xl font-semibold text-foreground">
              Education &amp; Active Learning
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {EDUCATION_RECORDS.map((edu) => (
                <li key={edu.id}>
                  <strong className="text-foreground">{edu.program}</strong>,{" "}
                  {edu.institution} ({edu.period})
                </li>
              ))}
              {ACTIVE_LEARNING.map((track) => (
                <li key={track.id}>
                  <strong className="text-foreground">{track.title}</strong> —{" "}
                  {track.platform}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="resume-lang-heading">
            <h2 id="resume-lang-heading" className="text-xl font-semibold text-foreground">
              Languages
            </h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-sm text-muted">
              {LANGUAGES.map((item) => (
                <li key={item.language}>
                  <strong className="text-foreground">{item.language}:</strong>{" "}
                  {item.level}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-6">
          <Link href="/contact" className="button-primary">
            Hire or Contact Umer <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
          <a
            href={PROFILE.resumePdfUrl}
            download="Muhammad_Umer_Aziz_CV.pdf"
            className="button-secondary"
          >
            <FileDown aria-hidden="true" size={16} />
            Download PDF CV
          </a>
        </div>
      </div>
    </section>
  );
}
