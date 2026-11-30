import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ContactGateway } from "@/components/contact/ContactGateway";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsGridClient } from "@/components/sections/ProjectsGridClient";
import { SkillsGrid } from "@/components/sections/SkillsGrid";
import { EDUCATION_DATA } from "@/data/education";
import { LEARNING_TRACKS } from "@/data/learning";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "Muhammad Umer Aziz (@zestymec) | Full-Stack Web & React Native Developer",
  description: PROFILE.tagline,
  alternates: {
    canonical: "https://zestymec.netlify.app/",
  },
  openGraph: {
    title: "Muhammad Umer Aziz (@zestymec) | Full-Stack Web & React Native Developer",
    description: PROFILE.tagline,
    type: "website",
    url: "https://zestymec.netlify.app/",
    siteName: "Muhammad Umer Aziz Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Muhammad Umer Aziz — Full-Stack Web & Mobile App Developer",
      },
    ],
  },
};

const SERVICES = [
  {
    title: "Full-Stack Web Applications",
    description:
      "Custom Next.js and React applications with clean UI, API integration, and SEO-aware architecture.",
  },
  {
    title: "Cross-Platform Mobile Apps",
    description:
      "React Native iOS and Android applications, from Figma implementation through device QA and release workflows.",
  },
  {
    title: "WordPress & E-Commerce",
    description:
      "WordPress/ACF website work, WooCommerce stores, and e-commerce workflow support.",
  },
  {
    title: "Python Scripting & API Workflows",
    description:
      "Python data processing with Pandas/CSV, REST API integrations, and task automation.",
  },
];

const LANGUAGES = [
  "English — Professional Working",
  "Urdu — Native",
  "Punjabi — Native",
  "Japanese — Learning",
  "German — Elementary",
  "Arabic — Elementary",
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ExperienceTimeline />
      <ProjectsGridClient />
      <SkillsGrid />

      <section
        id="services"
        aria-labelledby="services-heading"
        className="section-shell section-alt"
      >
        <div className="section-container">
          <p className="eyebrow">Services</p>
          <h2 id="services-heading" className="section-title">
            How I can help
          </h2>
          <p className="section-copy">
            Available for remote roles and freelance work from Lahore, Pakistan,
            including international freelance collaborations.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.title}
                className="glass-card rounded-2xl p-5"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="education"
        aria-labelledby="education-heading"
        className="section-shell"
      >
        <div className="section-container">
          <p className="eyebrow">Education & continuous learning</p>
          <h2 id="education-heading" className="section-title">
            Building foundations alongside production work
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">
                Education
              </h3>
              {EDUCATION_DATA.map((record) => (
                <article
                  key={record.id}
                  className="glass-card rounded-2xl p-5"
                >
                  <h4 className="font-semibold text-foreground">
                    {record.program}
                  </h4>
                  <p className="mt-1 text-sm text-accent">
                    {record.institution}
                  </p>
                  <p className="mt-1 text-sm text-muted">{record.period}</p>
                </article>
              ))}
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">
                Active learning
              </h3>
              <ul className="space-y-3">
                {LEARNING_TRACKS.map((track) => (
                  <li
                    key={track.id}
                    className="glass-card rounded-xl p-4"
                  >
                    <p className="font-medium text-foreground">{track.title}</p>
                    <p className="mt-1 text-sm text-muted">
                      {track.platform} · {track.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-foreground">Languages</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {LANGUAGES.map((language) => (
                <li
                  key={language}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-muted"
                >
                  {language}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
          >
            Discuss a role or project <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </section>

      <ContactGateway />
    </>
  );
}
