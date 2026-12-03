import Link from "next/link";
import { FaGithub, FaInstagram, FaKaggle, FaLinkedin } from "react-icons/fa6";
import { FOOTER_SITEMAP, PROFILE } from "@/data/profile";

const FOOTER_SOCIALS = [
  { label: "GitHub profile of Muhammad Umer Aziz", name: "GitHub", href: PROFILE.links.github, icon: FaGithub },
  { label: "LinkedIn profile of Muhammad Umer Aziz", name: "LinkedIn", href: PROFILE.links.linkedin, icon: FaLinkedin },
  { label: "Kaggle profile of Muhammad Umer Aziz", name: "Kaggle", href: PROFILE.links.kaggle, icon: FaKaggle },
  { label: "Instagram profile of Muhammad Umer Aziz", name: "Instagram", href: PROFILE.links.instagram, icon: FaInstagram },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-surface/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4 md:px-6">
        <div>
          <Link href="/" className="text-base font-semibold text-foreground hover:text-accent">
            {PROFILE.name}
          </Link>
          <p className="mt-1 text-xs font-medium text-accent">
            {PROFILE.signature} · {PROFILE.location}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Full-Stack Web &amp; Mobile App Developer building Next.js web platforms,
            React Native iOS/Android apps, WordPress/WooCommerce stores, and Python/SQL APIs.
          </p>
        </div>

        <nav aria-label="Profile and background sitemap">
          <h2 className="text-sm font-semibold text-foreground">Profile</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {FOOTER_SITEMAP.profile.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Work and services sitemap">
          <h2 className="text-sm font-semibold text-foreground">Work &amp; Services</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {FOOTER_SITEMAP.workAndServices.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-foreground">Connect &amp; Feeds</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {FOOTER_SOCIALS.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-lg border border-border p-2 text-muted transition-colors hover:border-accent/50 hover:text-accent"
              >
                <Icon aria-hidden="true" size={18} />
              </a>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">
            <a
              href={`mailto:${PROFILE.email}`}
              className="break-all hover:text-accent"
            >
              {PROFILE.email}
            </a>
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-muted">
            {FOOTER_SITEMAP.machineReadable.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:col-span-2 lg:col-span-4">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.signature}). All rights reserved.
          </p>
          <p>
            Available for remote roles &amp; freelance collaborations worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
