import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const PYTHON_TITLE = "Python Projects & Learning | Muhammad Umer Aziz";
const PYTHON_DESCRIPTION =
  "Python practice projects using Pandas, CSV, APIs, Selenium, Tkinter and web scraping, plus in-progress Bazaura.pk Python/SQL work.";

export const metadata: Metadata = createPageMetadata({
  title: PYTHON_TITLE,
  description: PYTHON_DESCRIPTION,
  path: "/python",
  ogType: "python",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Python", path: "/python" },
];

const projects = [
  {
    title: "Stock News Monitor",
    description: "Fetches stock news from REST APIs and sends notifications by SMTP.",
    concepts: ["REST APIs", "SMTP", "Environment variables"],
    folder: "stock-News-Monitoring-Project",
  },
  {
    title: "Flight Deal Finder",
    description: "Checks flight offers through APIs and sends deal alerts by email.",
    concepts: ["REST APIs", "Google Sheets", "Email notifications"],
    folder: "flight_deal_finder",
  },
  {
    title: "Password Manager",
    description: "Creates and stores passwords in a Tkinter desktop interface.",
    concepts: ["Tkinter", "JSON", "secrets"],
    folder: "password-manager",
  },
  {
    title: "Japanese Flash Cards",
    description: "Practises Japanese words with a Tkinter card app and CSV progress tracking.",
    concepts: ["Tkinter", "Pandas", "CSV", "105 words"],
    folder: "capstone_projet",
  },
  {
    title: "U.S. States Quiz",
    description: "Uses Turtle and a 50-state CSV to build an interactive geography quiz.",
    concepts: ["Turtle", "Pandas", "CSV"],
    folder: "us_states_game",
  },
  {
    title: "Amazon Price Tracker",
    description: "Reads product pages and automates price-monitoring output.",
    concepts: ["Beautiful Soup", "Automation", "File I/O"],
    folder: "Automated-Amazon",
  },
  {
    title: "100 Movies Scraper",
    description: "Scrapes a movie list and writes the results to a text file.",
    concepts: ["Beautiful Soup", "Web scraping", "File I/O"],
    folder: "scraping-100-mvies",
  },
  {
    title: "Selenium Browser Exercises",
    description: "Automates browser interactions and cookie-clicker exercises.",
    concepts: ["Selenium", "WebDriver", "Browser automation"],
    folder: "selenium_webdriver",
  },
];

export default function PythonPage() {
  const jsonLd = buildPageGraph({
    path: "/python",
    title: PYTHON_TITLE,
    description: PYTHON_DESCRIPTION,
    pageType: "WebPage",
    breadcrumbs: BREADCRUMBS,
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />
      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />
        <p className="eyebrow">Python &amp; data</p>
        <h1 className="section-title">Python Practice Portfolio</h1>
        <p className="section-copy">
          I practise Python through real exercises involving Pandas and CSV data,
          web scraping, API automation, Selenium and Tkinter applications.
          This is a learning portfolio, not a claim of production Python experience.
        </p>
        {/* TODO(confirm): Replace placeholders with the user's current Python bootcamp day and ML course week. */}
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
            Python bootcamp: TODO(confirm)
          </span>
          <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent">
            ML course: TODO(confirm)
          </span>
        </div>

        <section className="mt-10" aria-labelledby="practice-projects-heading">
          <h2 id="practice-projects-heading" className="text-2xl font-semibold text-foreground">
            Featured practice projects
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.folder} className="glass-card flex h-full flex-col rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-foreground">{project.title}</h3>
                  <span className="shrink-0 rounded-full border border-border px-2.5 py-1 text-[11px] font-semibold text-accent">
                    Practice / learning
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Python concepts">
                  {project.concepts.map((concept) => (
                    <li key={concept} className="rounded-md border border-border px-2 py-1 text-[11px] text-muted">
                      {concept}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://github.com/zestymec/pandas-python-csv/tree/main/${project.folder}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  View folder on GitHub <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="production-python-heading">
          <h2 id="production-python-heading" className="text-2xl font-semibold text-foreground">
            Production Python work
          </h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <article className="glass-card rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-foreground">Bazaura.pk Python + SQL backend</h3>
                <span className="text-xs font-semibold text-accent">In progress</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Shared Python and SQL backend connected to the Bazaura.pk web and mobile projects.
              </p>
              <a
                href="https://github.com/zestymec/python-bazaura-app-backend"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
              >
                View public backend repository <ArrowUpRight aria-hidden="true" size={14} />
              </a>
            </article>
            <article className="glass-card rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold text-foreground">Mailchimp email application</h3>
                <span className="text-xs font-semibold text-accent">Submitted</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Full-stack email application integrated with Mailchimp. Public repository status is TODO(confirm).
              </p>
            </article>
          </div>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2" aria-label="Python skills and learning roadmap">
          <article className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground">Python skills</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["Pandas", "CSV/JSON", "Beautiful Soup", "Selenium", "REST APIs", "SMTP", "Tkinter", "OOP", "Environment variables", "SQL"].map((skill) => (
                <li key={skill} className="rounded-md border border-border px-2.5 py-1.5 text-xs text-muted">{skill}</li>
              ))}
            </ul>
            <h3 className="mt-5 text-sm font-semibold text-foreground">Learning: ML track</h3>
            <p className="mt-2 text-sm text-muted">NumPy, Scikit-learn, Machine Learning and MLOps coursework.</p>
          </article>
          <article className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground">Learning roadmap</h2>
            <ol className="mt-4 space-y-3 text-sm text-muted">
              <li><strong className="text-foreground">Python bootcamp:</strong> TODO(confirm)</li>
              <li><strong className="text-foreground">ML Specialization:</strong> TODO(confirm)</li>
              <li><strong className="text-foreground">MLOps:</strong> TODO(confirm)</li>
            </ol>
          </article>
        </section>

        <div className="mt-10">
          <Link href="/projects/python-automation-and-api-portfolio" className="button-primary">
            View Python project case study <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
