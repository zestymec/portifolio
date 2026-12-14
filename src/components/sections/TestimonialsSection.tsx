import { TESTIMONIALS } from "@/data/profile";

export function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-heading" className="section-shell">
      <div className="section-container">
        <p className="eyebrow">Client feedback</p>
        <h2 id="testimonials-heading" className="section-title">
          What collaborators say
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {TESTIMONIALS.map((item) => (
            <figure key={`${item.name}-${item.organization}`} className="glass-card rounded-2xl p-6">
              <blockquote className="text-sm leading-relaxed text-muted">
                &quot;{item.quote}&quot;
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-foreground">
                {item.name}
                <span className="block text-xs font-normal text-muted">
                  {item.role}, {item.organization}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
