import { NOTES } from "@/data/notes";
import { PROFILE } from "@/data/profile";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const feedUrl = absoluteUrl("/rss.xml");
  const notesUrl = absoluteUrl("/notes");

  const itemsXml = NOTES.filter((note) => note.datePublished).map((note) => {
    const itemUrl = absoluteUrl(`/notes/${note.slug}`);
    const pubDate = new Date(`${note.datePublished}T00:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(note.title)}</title>
      <link>${escapeXml(itemUrl)}</link>
      <guid isPermaLink="true">${escapeXml(itemUrl)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <description>${escapeXml(note.summary)}</description>
      <author>${escapeXml(PROFILE.email)} (${escapeXml(PROFILE.name)})</author>
    </item>`;
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${PROFILE.name} (${PROFILE.signature}) — Engineering Notes`)}</title>
    <link>${escapeXml(notesUrl)}</link>
    <description>${escapeXml(`Technical notes on React Native, Next.js, and production web engineering by ${PROFILE.name}.`)}</description>
    <language>en-us</language>
    <lastBuildDate>${escapeXml(new Date("2026-12-04T00:00:00Z").toUTCString())}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <docs>${escapeXml(SITE_URL)}</docs>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
