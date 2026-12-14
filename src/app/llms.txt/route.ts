import { NOTES } from "@/data/notes";
import { PROFILE, PROJECTS, SERVICES } from "@/data/profile";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const lines = [
    `# ${PROFILE.name} (${PROFILE.signature})`,
    "",
    `> ${PROFILE.role} based in ${PROFILE.location}. ${PROFILE.summary} ${PROFILE.availability}`,
    "",
    `- Email: ${PROFILE.email}`,
    `- GitHub: ${PROFILE.links.github}`,
    `- LinkedIn: ${PROFILE.links.linkedin}`,
    `- Kaggle: ${PROFILE.links.kaggle}`,
    `- Instagram: ${PROFILE.links.instagram}`,
    "",
    "## Core Pages",
    `- [Home](${absoluteUrl("/")}): Overview, quick facts, featured projects, services, and engineering notes.`,
    `- [About](${absoluteUrl("/about")}): Background, production approach, spoken languages, and education summary.`,
    `- [Experience](${absoluteUrl("/experience")}): ${PROFILE.contractTitle} at Alkhidmat Foundation Pakistan (September 2026 to present), preceded by a Web Development Internship from 9 January to 8 September 2026.`,
    `- [Python](${absoluteUrl("/python")}): Verified learning projects in Pandas, CSV/JSON, APIs, Selenium, Tkinter and web scraping.`,
    `- [Projects](${absoluteUrl("/projects")}): Filterable index of web, React Native mobile, WordPress/WooCommerce, and Python projects.`,
    `- [Skills](${absoluteUrl("/skills")}): Grouped technical stack with production usage context and active learning labels.`,
    `- [Services](${absoluteUrl("/services")}): Remote development services for Next.js web, React Native apps, WordPress/E-Commerce, and Python APIs.`,
    `- [Education](${absoluteUrl("/education")}): BS Computer Science at Virtual University of Pakistan, FSc at GCS Lahore, and Machine Learning/MLOps learning tracks.`,
    `- [Engineering Notes](${absoluteUrl("/notes")}): Technical guides derived from production Next.js and React Native work.`,
    `- [FAQ](${absoluteUrl("/faq")}): Answers to common recruiter and client questions.`,
    `- [Resume](${absoluteUrl("/resume")}): Full HTML curriculum vitae and PDF download.`,
    `- [Contact](${absoluteUrl("/contact")}): Direct email, LinkedIn, GitHub, and inquiry form.`,
    `- [Full Knowledge Base (llms-full.txt)](${absoluteUrl("/llms-full.txt")}): Complete plain-text/Markdown content of all portfolio pages and notes.`,
    "",
    "## Project Case Studies",
    ...PROJECTS.map(
      (project) =>
        `- [${project.title}](${absoluteUrl(`/projects/${project.slug}`)}): ${project.summary}`
    ),
    "",
    "## Services",
    ...SERVICES.map(
      (service) =>
        `- [${service.title}](${absoluteUrl(`/services/${service.slug}`)}): ${service.summary}`
    ),
    "",
    "## Technical Notes",
    ...NOTES.map(
      (note) =>
        `- [${note.title}](${absoluteUrl(`/notes/${note.slug}`)}): ${note.summary}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
