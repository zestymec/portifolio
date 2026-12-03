"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { ALT, IMAGES } from "@/lib/images";
import { SPRING_ORGANIC } from "@/lib/motion";

const PROFILE_DESCRIPTION =
  "Muhammad Umer Aziz (zestymec) is a Full-Stack Web and Mobile App Developer in Lahore, Pakistan and Associate Front-End Developer (Contract) at Alkhidmat Foundation Pakistan.";

export function DisplayMatrix() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, scale: 1, rotate: 1.5 }}
      transition={{ ...SPRING_ORGANIC, delay: 0.1 }}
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
          <span className="profile-flip-face profile-flip-front">
            <Image
              src={IMAGES.hero}
              alt={ALT.hero}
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
                {PROFILE.role}
              </span>
              <span className="mt-3 block text-[11px] font-medium text-white/80">
                Hover or tap for quick bio
              </span>
            </span>
          </span>

          <span className="profile-flip-face profile-flip-back">
            <span className="eyebrow">A little about me</span>
            <span className="mt-3 block text-xl font-semibold text-foreground sm:text-2xl">
              {PROFILE.name}
            </span>
            <span className="mt-1 block text-sm font-medium text-accent">
              {PROFILE.role}
            </span>
            <span className="mt-5 block text-sm leading-relaxed text-muted">
              Associate Front-End Developer (Contract) at Alkhidmat Foundation
              Pakistan since September 2026, shipping Next.js web platforms and
              React Native iOS and Android apps.
            </span>
            <span className="mt-4 block text-sm leading-relaxed text-muted">
              Also rebuilding Bazaura.pk across Next.js, React Native, and Python/SQL
              while advancing into Machine Learning and MLOps.
            </span>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-accent">
              <MapPin aria-hidden="true" size={15} />
              {PROFILE.location} · Open to remote &amp; freelance work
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
