"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileNav } from "@/components/ui/MobileNav";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { NAV_LINKS, PROFILE } from "@/data/profile";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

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
            <span className="block text-xs text-accent">
              {PROFILE.signature}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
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
          <Link
            href="/contact"
            className="button-primary !min-h-11 !px-3 !py-2 text-xs sm:!px-4 sm:text-sm"
          >
            Hire me
          </Link>
          <MobileNav
            isOpen={mobileOpen}
            onToggle={() => setMobileOpen((open) => !open)}
            onClose={closeMobile}
          />
        </div>
      </nav>
    </header>
  );
}
