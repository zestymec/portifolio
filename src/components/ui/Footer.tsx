"use client";

import Link from "next/link";
import { FaGithub, FaKaggle, FaLinkedin } from "react-icons/fa6";
import { PROFILE } from "@/data/profile";

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/zestymec", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/zestymec/", icon: FaLinkedin },
  { label: "Kaggle", href: "https://www.kaggle.com/zestymec", icon: FaKaggle },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-surface/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <Link href="/" className="font-semibold text-foreground">
            {PROFILE.name}
          </Link>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Full-Stack Web &amp; Mobile App Developer based in{" "}
            {PROFILE.location}.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-semibold text-foreground">Explore</h2>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
            <li><Link href="/about" className="hover:text-accent">About</Link></li>
            <li><Link href="/experience" className="hover:text-accent">Experience</Link></li>
            <li><Link href="/projects" className="hover:text-accent">Projects</Link></li>
            <li><Link href="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Connect</h2>
          <div className="mt-3 flex gap-3">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg border border-border p-2 text-muted hover:text-accent"
              >
                <Icon aria-hidden="true" size={18} />
              </a>
            ))}
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-lg border border-border px-3 py-2 text-sm text-muted hover:text-accent"
            >
              Email
            </a>
          </div>
        </div>

        <p className="border-t border-border pt-5 text-xs text-muted md:col-span-3">
          © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.signature}
        </p>
      </div>
    </footer>
  );
}
