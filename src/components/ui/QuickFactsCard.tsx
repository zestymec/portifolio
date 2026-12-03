import { QUICK_FACTS } from "@/data/profile";

interface QuickFactsCardProps {
  title?: string;
  facts?: readonly { label: string; value: string }[];
}

export function QuickFactsCard({
  title = "Quick facts",
  facts = QUICK_FACTS,
}: QuickFactsCardProps) {
  return (
    <aside
      aria-label={title}
      className="glass-card rounded-2xl p-5 sm:p-6"
    >
      <h2 className="text-base font-semibold uppercase tracking-wider text-accent">
        {title}
      </h2>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-3"
          >
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
              {fact.label}
            </dt>
            <dd className="mt-1 text-sm font-medium leading-snug text-foreground">
              {fact.value}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
