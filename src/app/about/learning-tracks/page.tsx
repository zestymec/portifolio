import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LEARNING_TRACKS } from "@/data/learning";

export const metadata: Metadata = {
  title: "Continuous Learning | Muhammad Umer Aziz",
  description:
    "Active learning in Python, machine learning, MLOps, and data practice, kept distinct from production engineering experience.",
};

export default function LearningTracksPage() {
  return (
    <section className="section-shell">
      <div className="section-container">
        <Link
          href="/about"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to About
        </Link>

        <SectionHeading
          eyebrow="Technical growth"
          title="Learning in progress"
          description="Python, FastAPI, machine learning, and MLOps are active coursework and development tracks, not production credentials."
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {LEARNING_TRACKS.map((track) => (
            <GlassCard key={track.id} hover={false}>
              <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                Active learning
              </span>
              <h2 className="mt-4 text-lg font-semibold text-foreground">
                {track.title}
              </h2>
              <p className="mt-1 text-sm text-accent">{track.platform}</p>
              <p className="mt-1 text-sm text-muted">{track.period}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {track.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-lg border border-border px-2.5 py-1 text-xs text-muted"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
