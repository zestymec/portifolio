import { NOTES } from "@/data/notes";
import {
  ACTIVE_LEARNING,
  EARLY_AND_ADDITIONAL_PROJECTS,
  EDUCATION_RECORDS,
  EXPERIENCE_ROLE,
  GENERAL_FAQS,
  LANGUAGES,
  PROFILE,
  PROJECTS,
  QUICK_FACTS,
  SERVICES,
  SKILL_GROUPS,
} from "@/data/profile";
import { LAST_UPDATED_ISO, SITE_URL, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const sections: string[] = [
    `# ${PROFILE.name} (${PROFILE.signature}) — Complete Portfolio & Technical Reference`,
    "",
    `Canonical URL: ${SITE_URL}/`,
    `Last updated: ${LAST_UPDATED_ISO}`,
    "",
    "## Summary & Quick Facts",
    PROFILE.summary,
    PROFILE.availability,
    "",
    ...QUICK_FACTS.map((fact) => `- **${fact.label}:** ${fact.value}`),
    "",
    "## Direct Links",
    `- Website: ${SITE_URL}/`,
    `- Email: ${PROFILE.email}`,
    `- Phone: ${PROFILE.phone}`,
    `- WhatsApp: ${PROFILE.whatsappUrl}`,
    `- GitHub: ${PROFILE.links.github}`,
    `- LinkedIn: ${PROFILE.links.linkedin}`,
    `- Kaggle: ${PROFILE.links.kaggle}`,
    `- Instagram: ${PROFILE.links.instagram}`,
    `- Resume PDF: ${absoluteUrl(PROFILE.resumePdfUrl)}`,
    "",
    `## Work Experience — ${EXPERIENCE_ROLE.company} (${absoluteUrl("/experience")})`,
    `Role: ${EXPERIENCE_ROLE.role}`,
    `Period: ${EXPERIENCE_ROLE.period}`,
    `Location: ${EXPERIENCE_ROLE.location}`,
    "",
    ...EXPERIENCE_ROLE.achievements.map(
      (item, index) =>
        `### ${index + 1}. ${item.title}\n${item.detail}\nStack: ${item.tags.join(", ")}${
          "liveUrl" in item && item.liveUrl ? `\nLive URL: ${item.liveUrl}` : ""
        }`
    ),
    "",
    `## Project Case Studies (${absoluteUrl("/projects")})`,
    ...PROJECTS.flatMap((project) => [
      `### ${project.title} (${absoluteUrl(`/projects/${project.slug}`)})`,
      `- Category: ${project.categoryLabel}`,
      `- Status: ${project.status}`,
      `- Role: ${project.role}`,
      `- Summary: ${project.summary}`,
      `- Problem: ${project.problem}`,
      "- What I built:",
      ...project.whatIBuilt.map((bullet) => `  - ${bullet}`),
      `- Stack: ${project.stack.join(", ")}`,
      `- Outcome: ${project.outcome}`,
      ...project.links.map(
        (link) =>
          `- Link (${link.label}): ${
            link.external ? link.url : absoluteUrl(link.url)
          }`
      ),
      "",
    ]),
    "### Early & Additional Projects",
    ...EARLY_AND_ADDITIONAL_PROJECTS.map(
      (item) =>
        `- **${item.title}** (${item.stack.join(", ")}): ${item.summary}${
          item.url ? ` — ${item.url}` : ""
        }`
    ),
    "",
    `## Technical Skills (${absoluteUrl("/skills")})`,
    ...SKILL_GROUPS.flatMap((group) => [
      `### ${group.title}`,
      group.summary,
      ...group.skills.map((skill) => `- **${skill.name}:** ${skill.context}`),
      "",
    ]),
    `## Services (${absoluteUrl("/services")})`,
    ...SERVICES.flatMap((service) => [
      `### ${service.title} (${absoluteUrl(`/services/${service.slug}`)})`,
      service.summary,
      "- Who it is for:",
      ...service.whoItIsFor.map((item) => `  - ${item}`),
      "- What is included:",
      ...service.whatIsIncluded.map((item) => `  - ${item}`),
      "- Process:",
      ...service.process.map((step) => `  - ${step.step}: ${step.detail}`),
      `- Stack: ${service.stack.join(", ")}`,
      "- Service FAQs:",
      ...service.faqs.flatMap((faq) => [
        `  - Q: ${faq.question}`,
        `    A: ${faq.answer}`,
      ]),
      "",
    ]),
    `## Education & Active Learning (${absoluteUrl("/education")})`,
    "### Formal Education",
    ...EDUCATION_RECORDS.map(
      (edu) => `- **${edu.program}** — ${edu.institution} (${edu.period})`
    ),
    "",
    "### Active Learning Tracks",
    ...ACTIVE_LEARNING.map(
      (track) =>
        `- **${track.title}** (${track.platform}, ${track.period}): ${track.topics.join(", ")}`
    ),
    "",
    "### Languages",
    ...LANGUAGES.map((item) => `- ${item.language}: ${item.level}`),
    "",
    `## Frequently Asked Questions (${absoluteUrl("/faq")})`,
    ...GENERAL_FAQS.flatMap((faq, idx) => [
      `### ${idx + 1}. ${faq.question}`,
      faq.answer,
      "",
    ]),
    `## Engineering Notes (${absoluteUrl("/notes")})`,
    ...NOTES.flatMap((note) => [
      `### ${note.title} (${absoluteUrl(`/notes/${note.slug}`)})`,
      `Published: ${note.datePublished} | Updated: ${note.dateModified} | Tags: ${note.tags.join(", ")}`,
      "",
      note.summary,
      "",
      ...note.sections.flatMap((sec) => [
        `#### ${sec.heading}`,
        ...sec.paragraphs,
        ...(sec.code
          ? ["```" + sec.code.language, sec.code.snippet, "```"]
          : []),
        "",
      ]),
      "Key takeaways:",
      ...note.keyTakeaways.map((t) => `- ${t}`),
      "",
    ]),
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
