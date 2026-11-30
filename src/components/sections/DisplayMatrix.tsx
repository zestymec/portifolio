"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { IMAGES } from "@/lib/images";
import { SPRING_ORGANIC } from "@/lib/motion";

const PROFILE_DESCRIPTION =
  "Muhammad Umer Aziz is an Associate Front-End Developer (Contract) at Alkhidmat Foundation Pakistan. He shipped a Next.js fundraiser platform, contributes to production mobile apps, and is building a 29-screen React Native app. He is also rebuilding and operating Bazaura.pk's full-stack e-commerce architecture and workflows. Based in Lahore, Pakistan; available for remote roles and freelance projects.";

export function DisplayMatrix() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, rotate: 1.5 }}
      animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
      transition={{ ...SPRING_ORGANIC, delay: 0.2 }}
      className="hero-photo-frame mx-auto w-full max-w-md"
    >
      <span id="profile-card-description" className="sr-only">
        {PROFILE_DESCRIPTION}
      </span>
      <button
        type="button"
        aria-label={isFlipped ? "Show profile photo" : "Show profile details"}
        aria-describedby="profile-card-description"
        aria-pressed={isFlipped}
        onClick={() => setIsFlipped((flipped) => !flipped)}
        className={`profile-flip-button${isFlipped ? " is-flipped" : ""}`}
      >
        <span className="profile-flip-inner">
          <span className="profile-flip-face profile-flip-front" aria-hidden="true">
            <Image
              src={IMAGES.hero}
              alt=""
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 40vw, 420px"
              className="object-cover object-center"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0B0B1A]/85 via-transparent to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
              <span className="sticker-pill sticker-pill-green inline-block text-xs sm:text-sm">
                {PROFILE.signature}
              </span>
              <span className="mt-2 block text-sm font-semibold text-white sm:text-base">
                {PROFILE.name}
              </span>
              <span className="block text-xs text-white/75 sm:text-sm">
                {PROFILE.title}
              </span>
              <span className="mt-3 block text-[11px] font-medium text-white/80">
                Hover or tap to learn more
              </span>
            </span>
          </span>

          <span className="profile-flip-face profile-flip-back" aria-hidden="true">
            <span className="eyebrow">A little about me</span>
            <span className="mt-3 block text-xl font-semibold text-foreground sm:text-2xl">
              {PROFILE.name}
            </span>
            <span className="mt-1 block text-sm font-medium text-accent">
              Full-Stack Web &amp; Mobile App Developer
            </span>
            <span className="mt-5 block text-sm leading-relaxed text-muted">
              Associate Front-End Developer (Contract) at Alkhidmat Foundation
              Pakistan. I work on production web and mobile applications and am
              building a new 29-screen React Native app from Figma.
            </span>
            <span className="mt-4 block text-sm leading-relaxed text-muted">
              I&apos;m also rebuilding and operating Bazaura.pk&apos;s full-stack
              commerce architecture and workflows.
            </span>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-accent">
              <MapPin aria-hidden="true" size={15} />
              Lahore, Pakistan · Open to remote &amp; freelance work
            </span>
            <span className="mt-auto pt-5 text-xs text-muted">
              Tap to return to the photo
            </span>
          </span>
        </span>
      </button>
    </motion.div>
  );
}
