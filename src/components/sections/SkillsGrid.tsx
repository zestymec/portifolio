import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS } from "@/data/profile";

export function SkillsGrid() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-shell"
    >
      <div className="section-container">
        <p className="eyebrow">Technical stack</p>
        <h2 id="skills-heading" className="section-title">
          Skills &amp; tools
        </h2>
        <p className="section-copy">
          A practical stack shaped by production Next.js and React Native engineering,
          WordPress/WooCommerce delivery, Python automation, and active Machine Learning study.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <article key={group.id} className="glass-card rounded-2xl p-5">
              <h3 className="text-lg font-semibold text-foreground">
                {group.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                {group.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-muted"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Link
          href="/skills"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
        >
          View full skills breakdown &amp; usage context
          <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
      </div>
    </section>
  );
}
