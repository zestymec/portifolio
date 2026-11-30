import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: "About | Muhammad Umer Aziz",
  description:
    "About Muhammad Umer Aziz, an Associate Front-End Developer at Alkhidmat Foundation Pakistan and freelance full-stack and WordPress developer in Lahore.",
};

const LANGUAGES = [
  "English — Professional Working",
  "Urdu — Native",
  "Punjabi — Native",
  "Japanese — Learning",
  "German — Elementary",
  "Arabic — Elementary",
];

export default function AboutPage() {
  return (
    <section className="section-shell">
      <div className="section-container">
        <SectionHeading
          eyebrow="About"
          title={PROFILE.name}
          description="Full-Stack Web & Mobile App Developer based in Lahore, Punjab, Pakistan. Available for local, remote, and international opportunities."
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="glass-card rounded-2xl p-5">
            <h2 className="text-xl font-semibold text-foreground">
              Production experience
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Associate Front-End Developer (Contract) at Alkhidmat Foundation
              Pakistan, promoted from a Web Development Internship. Shipped a
              Next.js fundraiser platform and contribute to production mobile
              applications, a new React Native app, and API-driven web pages.
            </p>
          </article>
          <article className="glass-card rounded-2xl p-5">
            <h2 className="text-xl font-semibold text-foreground">
              Freelance & learning
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Rebuilding and operating Bazaura.pk&apos;s full-stack e-commerce
              architecture and workflows, with WordPress/ACF client work.
              Python, SQL, FastAPI, machine learning, and MLOps remain active
              learning and development tracks.
            </p>
          </article>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold text-foreground">Languages</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {LANGUAGES.map((language) => (
              <li
                key={language}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-muted"
              >
                {language}
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="More about Umer" className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/about/education"
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            Education <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
          <Link
            href="/about/learning-tracks"
            className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
          >
            Learning tracks <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </nav>
      </div>
    </section>
  );
}
