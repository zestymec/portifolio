"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileDown } from "lucide-react";
import { FaGithub, FaLinkedin, FaKaggle } from "react-icons/fa6";
import { DisplayMatrix } from "@/components/sections/DisplayMatrix";
import { LivePulseBanner } from "@/components/sections/LivePulseBanner";
import { PROFILE } from "@/data/profile";
import { SPRING_ORGANIC } from "@/lib/motion";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/zestymec", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zestymec/", icon: FaLinkedin },
  { label: "Kaggle", href: "https://www.kaggle.com/zestymec", icon: FaKaggle },
];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[90svh] items-center overflow-hidden px-4 pb-20 pt-28 sm:px-6 md:pt-32"
    >
      <div className="section-container">
        <div className="mb-8 max-w-fit">
          <LivePulseBanner />
        </div>
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_ORGANIC}
            className="min-w-0"
          >
            <p className="eyebrow">Software engineering · Lahore, Pakistan</p>
            <h1
              id="hero-heading"
              className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {PROFILE.name}
              <span className="mt-2 block text-lg font-medium text-accent sm:text-xl">
                ({PROFILE.signature})
              </span>
              <span className="mt-3 block text-3xl sm:text-4xl lg:text-5xl">
                Full-Stack Web &amp; Mobile App Developer
              </span>
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              Engineering scalable web platforms (Next.js, React.js, TypeScript)
              and cross-platform iOS &amp; Android apps (React Native) for
              large-scale welfare organizations and growing businesses —
              actively building Python/SQL backends and advancing into Machine
              Learning.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="button-primary">
                View Production Work <ArrowDown aria-hidden="true" size={16} />
              </a>
              <a href="#contact" className="button-secondary">
                Hire / Collaborate <ArrowUpRight aria-hidden="true" size={16} />
              </a>
              <a
                href="/Muhammad_Umer_Aziz_CV.pdf"
                download="Muhammad_Umer_Aziz_CV.pdf"
                className="button-secondary"
              >
                <FileDown aria-hidden="true" size={16} />
                Download Resume
              </a>
            </div>

            <nav aria-label="Social profiles" className="mt-7 flex flex-wrap gap-4">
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
                Email
              </a>
            </nav>
          </motion.div>

          <div className="mx-auto w-full max-w-sm lg:max-w-md">
            <DisplayMatrix />
          </div>
        </div>
        <Link
          href="/experience"
          className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent"
        >
          View experience timeline <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </section>
  );
}
