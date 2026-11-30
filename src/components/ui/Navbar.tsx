"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileNav } from "@/components/ui/MobileNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useConnectDrawer } from "@/context/ConnectDrawerContext";
import { NAV_LINKS, PROFILE } from "@/data/profile";

export function Navbar() {
  const pathname = usePathname();
  const { openDrawer } = useConnectDrawer();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = NAV_LINKS.map((link) => link.href.split("#")[1]).filter(
      Boolean
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 py-3 md:px-6">
      <nav
        aria-label="Main navigation"
        className="glass-nav mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2 sm:px-5"
      >
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2"
          aria-label={`${PROFILE.name} home`}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-sm font-bold text-slate-950">
            UA
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-semibold text-foreground">
              {PROFILE.name}
            </span>
            <span className="block text-xs text-accent">{PROFILE.signature}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.split("#")[1];
            const isActive =
              pathname === "/"
                ? activeSection === sectionId
                : pathname === link.href.split("#")[0] &&
                  link.href.split("#")[0] !== "/";

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav"
                    className="absolute inset-0 -z-10 rounded-full bg-accent/10"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={openDrawer}
            className="button-primary hidden !px-4 !py-2 text-sm md:inline-flex"
          >
            Contact
          </button>
          <MobileNav
            isOpen={mobileOpen}
            onToggle={() => setMobileOpen((open) => !open)}
            onClose={closeMobile}
            onConnect={openDrawer}
          />
        </div>
      </nav>
    </header>
  );
}
