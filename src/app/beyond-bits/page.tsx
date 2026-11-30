import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Beyond Work | Muhammad Umer Aziz",
  description:
    "Personal interests of Muhammad Umer Aziz, including photography, cricket, football, and learning Japanese.",
};

const INTERESTS = [
  { title: "Photography", detail: "An interest in capturing and composing images." },
  { title: "Cricket & football", detail: "Sports followed and enjoyed outside work." },
  { title: "Japanese", detail: "A language currently being learned." },
];

export default function BeyondBitsPage() {
  return (
    <section className="section-shell">
      <div className="section-container">
        <SectionHeading
          eyebrow="Outside work"
          title="Beyond the code"
          description="A few personal interests, without stale activity counts or unverified performance claims."
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {INTERESTS.map((interest) => (
            <article key={interest.title} className="glass-card rounded-2xl p-5">
              <h2 className="text-lg font-semibold text-foreground">
                {interest.title}
              </h2>
              <p className="mt-2 text-sm text-muted">{interest.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
