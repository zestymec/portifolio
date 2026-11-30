"use client";

import { useState } from "react";
import { Copy, Mail, Phone, Smartphone } from "lucide-react";
import { FaGithub, FaKaggle, FaLinkedin } from "react-icons/fa6";
import { CollaborationForm } from "@/components/contact/CollaborationForm";
import { PROFILE } from "@/data/profile";

const CONTACT_LINKS = [
  {
    name: "LinkedIn",
    detail: "linkedin.com/in/zestymec",
    href: "https://www.linkedin.com/in/zestymec/",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    detail: "github.com/zestymec",
    href: "https://github.com/zestymec",
    icon: FaGithub,
  },
  {
    name: "Kaggle",
    detail: "kaggle.com/zestymec",
    href: "https://www.kaggle.com/zestymec",
    icon: FaKaggle,
  },
];

export function ContactGateway() {
  const [copyMessage, setCopyMessage] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyMessage("Email copied.");
    } catch {
      setCopyMessage("Could not copy automatically. Select the email address to copy it.");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-shell section-alt"
    >
      <div className="section-container">
        <p className="eyebrow">Recruiters & clients</p>
        <h2 id="contact-heading" className="section-title">
          Let&apos;s talk about what you&apos;re building
        </h2>
        <p className="section-copy">
          Based in Lahore, Punjab, Pakistan and available for remote roles,
          freelance projects, and international collaborations.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="space-y-3" aria-label="Direct contact channels">
            <article className="glass-card rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 shrink-0 text-accent" aria-hidden="true" size={18} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-foreground">Email</h3>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 block break-all text-sm text-muted hover:text-accent"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                  >
                    <Copy aria-hidden="true" size={14} />
                    Copy email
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
                  <h3 className="font-semibold text-foreground">Phone</h3>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
                    className="mt-1 block text-sm text-muted hover:text-accent"
                  >
                    {PROFILE.phone}
                  </a>
                  <a
                    href="https://wa.me/923298835620"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                  >
                    <Smartphone aria-hidden="true" size={14} />
                    WhatsApp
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

            <a
              href="/Muhammad_Umer_Aziz_CV.pdf"
              download="Muhammad_Umer_Aziz_CV.pdf"
              className="button-secondary w-full"
            >
              Download Resume (PDF)
            </a>
          </aside>

          <CollaborationForm />
        </div>
      </div>
    </section>
  );
}
