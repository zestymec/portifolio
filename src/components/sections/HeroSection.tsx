"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileDown } from "lucide-react";
import { FaGithub, FaInstagram, FaKaggle, FaLinkedin } from "react-icons/fa6";
import { DisplayMatrix } from "@/components/sections/DisplayMatrix";
import { LivePulseBanner } from "@/components/sections/LivePulseBanner";
import { PROFILE } from "@/data/profile";
import { SPRING_ORGANIC } from "@/lib/motion";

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
      className="relative flex min-h-[82svh] items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 md:pt-32"
    >
      <div className="section-container">
        <div className="mb-8 max-w-fit">
          <LivePulseBanner />
        </div>
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_ORGANIC}
            className="min-w-0"
          >
            <p className="eyebrow">
              {PROFILE.signature} · {PROFILE.location}
            </p>
            <h1
              id="hero-heading"
              className="mt-2 max-w-4xl text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]"
            >
              Muhammad Umer Aziz, Full-Stack Web and Mobile App Developer in Lahore, Pakistan
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className="button-primary">
                Explore Case Studies <ArrowRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/contact" className="button-secondary">
                Hire / Collaborate <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <Link href="/resume" className="button-secondary">
                <FileDown aria-hidden="true" size={16} />
                View Resume
              </Link>
            </div>

            <nav aria-label="Social profiles" className="mt-7 flex flex-wrap items-center gap-4">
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
          </motion.div>

          <div className="mx-auto w-full max-w-sm lg:max-w-md">
            <DisplayMatrix />
          </div>
        </div>
      </div>
    </section>
  );
}
