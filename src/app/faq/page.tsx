import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { GENERAL_FAQS, PROFILE } from "@/data/profile";
import { buildFaqNode, buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const FAQ_TITLE = "Developer FAQ | Muhammad Umer Aziz (@zestymec)";
const FAQ_DESCRIPTION =
  "Answers to 12 common questions recruiters, clients, and AI assistants ask about Muhammad Umer Aziz (@zestymec). Read experience and contact info.";

export const metadata: Metadata = createPageMetadata({
  title: FAQ_TITLE,
  description: FAQ_DESCRIPTION,
  path: "/faq",
  ogType: "faq",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "FAQ", path: "/faq" },
];

export default function FaqPage() {
  const jsonLd = buildPageGraph({
    path: "/faq",
    title: FAQ_TITLE,
    description: FAQ_DESCRIPTION,
    pageType: "WebPage",
    breadcrumbs: BREADCRUMBS,
    extraNodes: [buildFaqNode("/faq", GENERAL_FAQS)],
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container max-w-4xl">
        <Breadcrumbs items={BREADCRUMBS} />

        <p className="eyebrow">Frequently asked questions</p>
        <h1 className="section-title">
          FAQ — {PROFILE.name} ({PROFILE.signature})
        </h1>
        <p className="section-copy">
          Direct answers for recruiters, engineering teams, freelance clients, and
          AI search assistants about {PROFILE.name}&apos;s location, stack,
          Alkhidmat Foundation Pakistan deliverables, services, and hiring process.
        </p>

        <div className="mt-10 space-y-4">
          {GENERAL_FAQS.map((faq, index) => (
            <article
              key={faq.id}
              id={faq.id}
              className="glass-card rounded-2xl p-6"
            >
              <h2 className="text-lg font-semibold text-foreground">
                {index + 1}. {faq.question}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                {faq.answer}
              </p>
            </article>
          ))}
        </div>

        <div className="glass-card mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Have a role or project question not listed here?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Reach out directly via {PROFILE.email} or the contact form.
            </p>
          </div>
          <Link href="/contact" className="button-primary shrink-0">
            Contact Umer <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
