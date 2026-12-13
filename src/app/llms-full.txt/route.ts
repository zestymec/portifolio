import { NOTES } from "@/data/notes";
import {
  ACTIVE_LEARNING,
  EARLY_AND_ADDITIONAL_PROJECTS,
  EDUCATION_RECORDS,
  EXPERIENCE_ROLE,
  FREELANCE_ROLE,
  GENERAL_FAQS,
  INTERNSHIP_ROLE,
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
    `## Internship — ${INTERNSHIP_ROLE.company} (${absoluteUrl("/experience")})`,
    `Role: ${INTERNSHIP_ROLE.role}`,
    `Period: ${INTERNSHIP_ROLE.period}`,
    `Location: ${INTERNSHIP_ROLE.location}`,
    ...INTERNSHIP_ROLE.achievements.map(
      (item) => `- **${item.title}** (${item.status}): ${item.detail}`
    ),
    "",
    `## Freelance — ${FREELANCE_ROLE.period} (${absoluteUrl("/experience")})`,
    ...FREELANCE_ROLE.clients.map(
      (client) => `- **${client.name}** (${client.status}): ${client.detail}`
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
    `## Python Practice Portfolio (${absoluteUrl("/python")})`,
    "This is a learning portfolio: Pandas/CSV data work, REST APIs, SMTP, Selenium, Beautiful Soup and Tkinter practice. It is not presented as production Python work.",
    "- Stock News Monitor: REST APIs, SMTP and environment variables.",
    "- Flight Deal Finder: APIs, Google Sheets and email notifications.",
    "- Password Manager: Tkinter, JSON storage and secrets.",
    "- Japanese Flash Cards: Tkinter, Pandas and CSV progress tracking.",
    "- U.S. States Quiz: Turtle, Pandas and CSV.",
    "- Amazon Price Tracker: Beautiful Soup and automation.",
    "- 100 Movies Scraper: Beautiful Soup and file I/O.",
    "- Selenium Browser Exercises: browser interaction and automation.",
    "- Production Python: Bazaura.pk Python/SQL backend (in progress) and a full-stack Mailchimp email app.",
    "- Learning roadmap: Python bootcamp TODO(confirm), ML Specialization TODO(confirm), MLOps TODO(confirm).",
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
      `Publish date: ${note.datePublished || "TODO(confirm)"} | Updated: ${note.dateModified || "TODO(confirm)"} | Tags: ${note.tags.join(", ")}`,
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
