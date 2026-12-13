import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { NOTES, getNoteBySlug } from "@/data/notes";
import { PROFILE, PROJECTS, SERVICES } from "@/data/profile";
import { buildNoteArticleNode, buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

export const dynamicParams = false;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) {
    return { title: "Note Not Found | Muhammad Umer Aziz" };
  }

  return createPageMetadata({
    title: note.metaTitle,
    description: note.metaDescription,
    path: `/notes/${note.slug}`,
    ogType: note.slug,
    ogAlt: `${note.title} — ${PROFILE.name}`,
    type: "article",
    publishedTime: note.datePublished,
    modifiedTime: note.dateModified,
    keywords: note.tags,
  });
}

export default async function NoteDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Notes", path: "/notes" },
    { name: note.title, path: `/notes/${note.slug}` },
  ];

  const relatedProjects = PROJECTS.filter((project) =>
    note.relatedProjectSlugs.includes(project.slug)
  );
  const relatedService = SERVICES.find(
    (service) => service.slug === note.relatedServiceSlug
  );

  const jsonLd = buildPageGraph({
    path: `/notes/${note.slug}`,
    title: note.metaTitle,
    description: note.metaDescription,
    pageType: "ItemPage",
    breadcrumbs,
    dateModified: note.dateModified,
    extraNodes: [buildNoteArticleNode(note)],
  });

  return (
    <article className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container max-w-3xl">
        <Breadcrumbs items={breadcrumbs} />

        <Link
          href="/notes"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          All engineering notes
        </Link>

        <header className="border-b border-border pb-6">
          <p className="eyebrow">
            Engineering Note · {note.readingTime}
          </p>
          <h1 className="section-title">{note.title}</h1>
          <p className="mt-4 rounded-2xl border border-accent/30 bg-accent/5 p-4 text-sm leading-relaxed text-foreground">
            <strong className="text-accent">Summary:</strong> {note.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
            <span>
              By <strong className="text-foreground">{PROFILE.name}</strong> ({PROFILE.signature})
            </span>
            {note.datePublished ? (
              <span>
                Published: <time dateTime={note.datePublished}>{note.datePublished}</time>
              </span>
            ) : (
              <span>Publish date: TODO(confirm)</span>
            )}
            {note.dateModified && (
              <span>
                Last updated: <time dateTime={note.dateModified}>{note.dateModified}</time>
              </span>
            )}
          </div>
        </header>

        <div className="mt-8 space-y-10">
          {note.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-semibold text-foreground">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {section.code && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-[#070b10]">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-muted">
                    <span>{section.code.filename}</span>
                    <span>{section.code.language}</span>
                  </div>
                  <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                    <code>{section.code.snippet}</code>
                  </pre>
                </div>
              )}
            </section>
          ))}
        </div>

        <section
          aria-labelledby="takeaways-heading"
          className="glass-card mt-10 rounded-2xl p-6"
        >
          <h2 id="takeaways-heading" className="text-xl font-semibold text-foreground">
            Key takeaways
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            {note.keyTakeaways.map((takeaway) => (
              <li key={takeaway} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>

        <aside
          aria-label="About the author"
          className="glass-card mt-8 rounded-2xl p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">
            Author
          </p>
          <h2 className="mt-1 text-lg font-semibold text-foreground">
            {PROFILE.name} ({PROFILE.signature})
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {PROFILE.role} in {PROFILE.location} and Frontend Developer (Contract)
            (Contract) at Alkhidmat Foundation Pakistan. {PROFILE.availability}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
            <Link href="/about" className="text-accent hover:underline">
              About Umer
            </Link>
            <Link href="/experience" className="text-accent hover:underline">
              Alkhidmat Experience
            </Link>
            <Link href="/contact" className="text-accent hover:underline">
              Contact / Hire
            </Link>
          </div>
        </aside>

        {(relatedProjects.length > 0 || relatedService) && (
          <section className="mt-8 border-t border-border pt-6">
            <h2 className="text-lg font-semibold text-foreground">
              Related case studies &amp; services
            </h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="button-secondary !min-h-9 !px-4 !py-1.5 text-xs"
                >
                  {project.shortTitle}
                  <ArrowUpRight aria-hidden="true" size={14} />
                </Link>
              ))}
              {relatedService && (
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="button-primary !min-h-9 !px-4 !py-1.5 text-xs"
                >
                  {relatedService.shortTitle} Service
                  <ArrowUpRight aria-hidden="true" size={14} />
                </Link>
              )}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
