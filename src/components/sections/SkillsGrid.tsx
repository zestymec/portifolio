import { SKILL_GROUPS } from "@/data/skills";

export function SkillsGrid() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-shell"
    >
      <div className="section-container">
        <p className="eyebrow">Technical skills</p>
        <h2 id="skills-heading" className="section-title">
          Skills & tools
        </h2>
        <p className="section-copy">
          A practical stack shaped by production front-end and mobile work,
          client projects, and clearly labeled learning tracks.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <article key={group.title} className="glass-card rounded-2xl p-5">
              <h3 className="text-lg font-semibold text-foreground">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-muted"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
