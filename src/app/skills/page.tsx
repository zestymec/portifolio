import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PROFILE, SERVICES, SKILL_GROUPS } from "@/data/profile";
import { buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const SKILLS_TITLE = "Technical Skills | Muhammad Umer Aziz (@zestymec)";
const SKILLS_DESCRIPTION =
  "Explore Muhammad Umer Aziz's stack across Next.js, React Native, Python, SQL, WordPress, and SEO, with production usage context. Hire or learn more.";

export const metadata: Metadata = createPageMetadata({
  title: SKILLS_TITLE,
  description: SKILLS_DESCRIPTION,
  path: "/skills",
  ogType: "skills",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Skills", path: "/skills" },
];

export default function SkillsPage() {
  const jsonLd = buildPageGraph({
    path: "/skills",
    title: SKILLS_TITLE,
    description: SKILLS_DESCRIPTION,
    pageType: "WebPage",
    breadcrumbs: BREADCRUMBS,
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />

        <p className="eyebrow">Technical capabilities</p>
        <h1 className="section-title">
          Technical Skills and Engineering Stack
        </h1>
        <p className="section-copy">
          {PROFILE.name} ({PROFILE.signature}) works across full-stack web
          development, React Native mobile apps, WordPress/WooCommerce, Python
          automation, and technical SEO from {PROFILE.location}. Active learning
          tracks such as FastAPI, Machine Learning, and MLOps are labeled clearly.
        </p>

        <div className="glass-card mt-8 overflow-x-auto rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-foreground">
            Stack summary at a glance
          </h2>
          <table className="mt-4 w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wider text-muted">
                <th scope="col" className="pb-3 pr-4">Category</th>
                <th scope="col" className="pb-3 pr-4">Core Technologies</th>
                <th scope="col" className="pb-3">Primary Usage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {SKILL_GROUPS.map((group) => (
                <tr key={group.id}>
                  <th scope="row" className="py-3 pr-4 font-semibold text-foreground">
                    {group.title}
                  </th>
                  <td className="py-3 pr-4 text-muted">
                    {group.skills.map((s) => s.name).join(", ")}
                  </td>
                  <td className="py-3 text-muted">{group.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 space-y-6">
          {SKILL_GROUPS.map((group) => (
            <article
              key={group.id}
              id={group.id}
              className="glass-card rounded-2xl p-6"
            >
              <h2 className="text-xl font-semibold text-foreground">
                {group.title}
              </h2>
              <p className="mt-1 text-sm text-muted">{group.summary}</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <h3 className="text-sm font-semibold text-accent">
                      {skill.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {skill.context}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <section className="mt-12" aria-labelledby="skills-services-heading">
          <h2 id="skills-services-heading" className="text-2xl font-semibold text-foreground">
            Services powered by this stack
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="glass-card rounded-2xl p-4 transition-colors hover:border-accent/50"
              >
                <span className="block text-sm font-semibold text-foreground">
                  {service.title}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  View service <ArrowUpRight aria-hidden="true" size={13} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
