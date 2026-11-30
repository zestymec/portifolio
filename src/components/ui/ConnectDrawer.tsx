"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPinterest,
  FaXTwitter,
  FaKaggle,
  FaReddit,
  FaFacebook,
  FaTiktok,
} from "react-icons/fa6";
import { Mail } from "lucide-react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { useEffect, useRef } from "react";
import { useConnectDrawer } from "@/context/ConnectDrawerContext";
import { useScrollLock } from "@/hooks/useScrollLock";
import { PROFILE, SOCIAL_LINKS } from "@/data/profile";
import { ALT, IMAGES } from "@/lib/images";
import { SPRING_ORGANIC } from "@/lib/motion";
import type { SocialLink } from "@/types";

const SOCIAL_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  email: Mail,
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  twitter: FaXTwitter,
  x: FaXTwitter,
  kaggle: FaKaggle,
  reddit: FaReddit,
  facebook: FaFacebook,
  tiktok: FaTiktok,
  pinterest: FaPinterest,
};

function SocialIcon({ link }: { link: SocialLink }) {
  const Icon = SOCIAL_ICONS[link.id] ?? Mail;
  const isPlaceholder = Boolean(link.isPlaceholder || link.href === "#");

  if (isPlaceholder) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border-2 border-white/5 bg-white/[0.01] p-3 opacity-40">
        <Icon className="h-5 w-5 text-muted" />
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-medium text-foreground tracking-tighter">
            {link.name} (Coming Soon)
          </span>
          <span className="truncate text-xs text-muted">Awaiting handle</span>
        </div>
      </div>
    );
  }

  return (
    <motion.a
      href={link.href}
      target={link.id === "email" ? undefined : "_blank"}
      rel={link.id === "email" ? undefined : "noopener noreferrer"}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={SPRING_ORGANIC}
      className="connect-social-link group cursor-pointer hover:opacity-90"
      style={{ "--social-color": link.color } as React.CSSProperties}
      onClick={() => {
        confetti({
          particleCount: 40,
          spread: 50,
          origin: { y: 0.7 },
          colors: [link.color, "#C4F042", "#FF75A0"],
        });
      }}
    >
      <Icon className="h-5 w-5 transition-colors group-hover:text-[var(--social-color)]" />
      <div className="flex min-w-0 flex-col">
        <span className="text-sm font-medium text-foreground tracking-tighter">
          {link.name}
        </span>
        <span className="truncate text-xs text-muted">{link.username}</span>
      </div>
    </motion.a>
  );
}

export function ConnectDrawer() {
  const { isOpen, closeDrawer } = useConnectDrawer();
  const drawerRef = useRef<HTMLDivElement>(null);
  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    focusable?.[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen, closeDrawer]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="connect-overlay fixed inset-0 z-[100]"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Connect with Muhammad Umer Aziz"
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={SPRING_ORGANIC}
            className="connect-drawer fixed left-1/2 top-1/2 z-[101] max-h-[90vh] w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto overscroll-contain rounded-3xl p-6 pb-24 min-[400px]:p-8 min-[400px]:pb-24"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeDrawer}
              className="absolute right-4 top-4 cursor-pointer rounded-full p-2 text-muted transition-colors hover:bg-white/10 hover:text-foreground hover:opacity-80"
              aria-label="Close connect drawer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6 text-center sm:mb-8">
              <div className="relative mx-auto mb-4 h-14 w-14 overflow-hidden rounded-2xl border-2 border-[#C4F042] sm:h-16 sm:w-16">
                <Image
                  src={IMAGES.avatar}
                  alt={ALT.avatar}
                  fill
                  className="object-cover object-center"
                  sizes="64px"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-bold text-foreground tracking-tighter min-[400px]:text-xl">
                {PROFILE.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{PROFILE.signature}</p>
              <p className="mt-3 text-sm text-muted">
                Let&apos;s connect across platforms
              </p>
            </div>

            <div className="grid gap-2 min-[400px]:gap-3">
              {SOCIAL_LINKS.map((link, index) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...SPRING_ORGANIC, delay: index * 0.04 }}
                >
                  <SocialIcon link={link} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
