import Link from "next/link";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { EXPERIENCE_ROLE } from "@/data/profile";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-shell"
    >
      <div className="section-container">
        <p className="eyebrow">Production experience</p>
        <h2 id="experience-heading" className="section-title">
          {EXPERIENCE_ROLE.company}
        </h2>
        <p className="section-copy">
          {EXPERIENCE_ROLE.role} · {EXPERIENCE_ROLE.period} · {EXPERIENCE_ROLE.location}
        </p>

        <article className="glass-card mt-8 rounded-2xl p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
              <Briefcase aria-hidden="true" size={18} />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                {EXPERIENCE_ROLE.role}
              </h3>
              <p className="text-sm text-muted">{EXPERIENCE_ROLE.summary}</p>
            </div>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {EXPERIENCE_ROLE.achievements.slice(0, 4).map((item) => (
              <li
                key={item.id}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <h4 className="text-sm font-semibold text-foreground">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>

          <Link
            href="/experience"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
          >
            View all 7 production deliverables &amp; live links
            <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </article>
      </div>
    </section>
  );
}
