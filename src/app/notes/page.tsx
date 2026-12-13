import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Rss } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { NOTES } from "@/data/notes";
import { PROFILE } from "@/data/profile";
import { buildNoteArticleNode, buildPageGraph } from "@/lib/schema";
import { LAST_UPDATED_DISPLAY, LAST_UPDATED_ISO, createPageMetadata } from "@/lib/site";

const NOTES_TITLE = "Engineering Notes | Muhammad Umer Aziz (@zestymec)";
const NOTES_DESCRIPTION =
  "Technical engineering notes by Muhammad Umer Aziz on React Native deep linking, Next.js tender portals, and mobile updates. Read articles now.";

export const metadata: Metadata = createPageMetadata({
  title: NOTES_TITLE,
  description: NOTES_DESCRIPTION,
  path: "/notes",
  ogType: "notes",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Notes", path: "/notes" },
];

export default function NotesIndexPage() {
  const jsonLd = buildPageGraph({
    path: "/notes",
    title: NOTES_TITLE,
    description: NOTES_DESCRIPTION,
    pageType: "CollectionPage",
    breadcrumbs: BREADCRUMBS,
    extraNodes: NOTES.map((note) => buildNoteArticleNode(note)),
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Technical writing</p>
            <h1 className="section-title">
              Engineering Notes &amp; Technical Articles
            </h1>
          </div>
          <a
            href="/rss.xml"
            className="button-secondary !min-h-9 !px-4 !py-1.5 text-xs"
          >
            <Rss aria-hidden="true" size={14} />
            RSS Feed
          </a>
        </div>

        <p className="section-copy">
          Architecture notes written by {PROFILE.name} ({PROFILE.signature}) in{" "}
          {PROFILE.location}, grounded directly in production Next.js and React
          Native engineering work.
        </p>
        <p className="mt-3 text-xs text-muted">
          Last updated:{" "}
          <time dateTime={LAST_UPDATED_ISO}>{LAST_UPDATED_DISPLAY}</time>
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {NOTES.map((note) => (
            <article
              key={note.slug}
              className="glass-card flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 text-xs text-muted">
                <BookOpen aria-hidden="true" size={14} className="text-accent" />
                {note.dateModified ? <time dateTime={note.dateModified}>{note.dateModified}</time> : <span>Publish date: TODO(confirm)</span>}
                <span>·</span>
                <span>{note.readingTime}</span>
              </div>
              <h2 className="mt-3 text-xl font-semibold leading-snug text-foreground">
                <Link
                  href={`/notes/${note.slug}`}
                  className="transition-colors hover:text-accent"
                >
                  {note.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {note.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Topics">
                {note.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <Link
                href={`/notes/${note.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                Read article <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
