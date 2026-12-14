"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { useScrollLock } from "@/hooks/useScrollLock";
import { NAV_LINKS } from "@/data/profile";
import { SPRING_ORGANIC } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

export function MobileNav({
  isOpen,
  onToggle,
  onClose,
}: MobileNavProps) {
  const pathname = usePathname();
  useScrollLock(isOpen);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      "a[href], button:not([disabled])"
    );
    focusable?.[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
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
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={onToggle}
        className="relative z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-foreground transition-colors hover:bg-white/10 hover:opacity-80"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={SPRING_ORGANIC}
            >
              <X className="h-5 w-5" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={SPRING_ORGANIC}
            >
              <Menu className="h-5 w-5" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[999] flex min-h-[100dvh] flex-col bg-[#0B0B1A] backdrop-blur-xl"
            onClick={onClose}
          >
            <div
              className="flex h-full flex-col"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))]">
                <span className="font-display text-xs font-semibold tracking-wide text-accent">
                  menu.exe
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/10 text-foreground transition-colors hover:bg-white/15 hover:opacity-80"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav
                aria-label="Mobile links"
                className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto overscroll-contain px-5 pb-24 text-center"
              >
                {NAV_LINKS.map((link, index) => {
                  const isActive =
                    pathname === link.href || pathname.startsWith(`${link.href}/`);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ...SPRING_ORGANIC, delay: index * 0.03 }}
                    >
                      <Link
                        href={link.href}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "block cursor-pointer rounded-xl px-4 py-3 text-base font-medium transition-colors hover:opacity-80 sm:text-lg",
                          isActive
                            ? "bg-[#C4F042]/15 text-[#C4F042]"
                            : "text-muted hover:bg-white/5 hover:text-foreground"
                        )}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}

                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/education"
                    onClick={onClose}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-muted hover:bg-white/5 hover:text-foreground"
                  >
                    Education &amp; Learning
                  </Link>
                  <Link
                    href="/resume"
                    onClick={onClose}
                    className="rounded-xl px-4 py-2.5 text-sm font-medium text-muted hover:bg-white/5 hover:text-foreground"
                  >
                    Resume (HTML &amp; PDF)
                  </Link>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...SPRING_ORGANIC, delay: 0.2 }}
                  className="mt-6"
                >
                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="block w-full rounded-full bg-[#C4F042] px-4 py-3.5 text-center text-sm font-bold text-[#0B0B1A] shadow-glow transition-opacity hover:opacity-90"
                  >
                    Hire me
                  </Link>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
