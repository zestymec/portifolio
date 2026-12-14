import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaGithub, FaInstagram, FaKaggle, FaLinkedin } from "react-icons/fa6";
import { DisplayMatrix } from "@/components/sections/DisplayMatrix";
import { PROFILE } from "@/data/profile";

const SOCIALS = [
  { label: "GitHub", href: PROFILE.links.github, icon: FaGithub },
  { label: "LinkedIn", href: PROFILE.links.linkedin, icon: FaLinkedin },
  { label: "Kaggle", href: PROFILE.links.kaggle, icon: FaKaggle },
  { label: "Instagram", href: PROFILE.links.instagram, icon: FaInstagram },
];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 md:pb-20 md:pt-32"
    >
      <div className="section-container grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.75fr)] lg:gap-20">
        <div className="min-w-0">
          <p className="text-base font-semibold tracking-wide text-foreground">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            {PROFILE.signature} · {PROFILE.location}
          </p>
          <div className="mt-5 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-accent/25 bg-accent/5 px-3.5 py-2 text-sm text-foreground">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{PROFILE.availabilityBadge}</span>
            <span className="text-muted" aria-hidden="true">·</span>
            <span className="text-muted">{PROFILE.timezone}</span>
          </div>
          <h1
            id="hero-heading"
            className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]"
          >
            {PROFILE.headline}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {PROFILE.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" className="button-primary !min-h-11">
              Hire me <ArrowRight aria-hidden="true" size={16} />
            </Link>
            <Link href="/projects" className="button-secondary !min-h-11">
              View projects
            </Link>
          </div>

          <nav aria-label="Social profiles" className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <Icon aria-hidden="true" size={16} />
                {label}
              </a>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {PROFILE.email}
            </a>
          </nav>
        </div>
        <DisplayMatrix />
      </div>
    </section>
  );
}
