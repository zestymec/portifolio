"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy, FileDown, Mail, Phone, Smartphone } from "lucide-react";
import { FaGithub, FaInstagram, FaKaggle, FaLinkedin } from "react-icons/fa6";
import { CollaborationForm } from "@/components/contact/CollaborationForm";
import { PROFILE } from "@/data/profile";

const CONTACT_LINKS = [
  {
    name: "LinkedIn",
    detail: "linkedin.com/in/zestymec",
    href: PROFILE.links.linkedin,
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    detail: "github.com/zestymec",
    href: PROFILE.links.github,
    icon: FaGithub,
  },
  {
    name: "Kaggle",
    detail: "kaggle.com/zestymec",
    href: PROFILE.links.kaggle,
    icon: FaKaggle,
  },
  {
    name: "Instagram",
    detail: "instagram.com/zestymec",
    href: PROFILE.links.instagram,
    icon: FaInstagram,
  },
];

interface ContactGatewayProps {
  headingAs?: "h1" | "h2";
  compact?: boolean;
}

export function ContactGateway({
  headingAs = "h2",
  compact = false,
}: ContactGatewayProps) {
  const [copyMessage, setCopyMessage] = useState("");
  const HeadingTag = headingAs;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyMessage("Email copied to clipboard.");
    } catch {
      setCopyMessage("Could not copy automatically. Select the email address above.");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={compact ? "" : "section-shell section-alt"}
    >
      <div className={compact ? "" : "section-container"}>
        <p className="eyebrow">Recruiters &amp; clients</p>
        <HeadingTag id="contact-heading" className="section-title">
          Hire or collaborate with {PROFILE.name}
        </HeadingTag>
        <p className="section-copy">
          Based in {PROFILE.location} and open to remote software development
          roles, freelance contracts, and international collaboration.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <aside className="space-y-3" aria-label="Direct contact channels">
            <article className="glass-card rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 shrink-0 text-accent" aria-hidden="true" size={18} />
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-semibold text-foreground">Email</h2>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block break-all text-sm font-medium text-accent hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-accent"
                  >
                    <Copy aria-hidden="true" size={14} />
                    Copy email address
                  </button>
                  {copyMessage && (
                    <p className="mt-2 text-xs text-muted" role="status">
                      {copyMessage}
                    </p>
                  )}
                </div>
              </div>
            </article>

            <article className="glass-card rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 shrink-0 text-accent" aria-hidden="true" size={18} />
                <div>
                  <h2 className="text-base font-semibold text-foreground">Phone &amp; WhatsApp</h2>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
                    className="mt-1 block text-sm text-muted hover:text-accent"
                  >
                    {PROFILE.phone}
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                  >
                    <Smartphone aria-hidden="true" size={14} />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
            </article>

            {CONTACT_LINKS.map(({ name, detail, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex items-center gap-3 rounded-2xl p-4 transition-colors hover:border-accent/50"
              >
                <Icon className="shrink-0 text-accent" aria-hidden="true" size={18} />
                <span className="min-w-0">
                  <span className="block font-semibold text-foreground">{name}</span>
                  <span className="block truncate text-sm text-muted">{detail}</span>
                </span>
              </a>
            ))}

            <div className="flex flex-col gap-2 pt-1 sm:flex-row lg:flex-col">
              <a
                href={PROFILE.resumePdfUrl}
                download="Muhammad_Umer_Aziz_CV.pdf"
                className="button-secondary w-full"
              >
                <FileDown aria-hidden="true" size={16} />
                Download Resume (PDF)
              </a>
              <Link href="/resume" className="button-secondary w-full">
                Read HTML Resume
              </Link>
            </div>
          </aside>

          <CollaborationForm />
        </div>
      </div>
    </section>
  );
}
