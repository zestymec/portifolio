import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProjectsDirectory } from "@/components/sections/ProjectsDirectory";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PROFILE } from "@/data/profile";
import { buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const PROJECTS_TITLE = "Projects | Muhammad Umer Aziz (@zestymec)";
const PROJECTS_DESCRIPTION =
  "Next.js, React Native, WordPress, and Python projects by Muhammad Umer Aziz (@zestymec), with project details and public code.";

export const metadata: Metadata = createPageMetadata({
  title: PROJECTS_TITLE,
  description: PROJECTS_DESCRIPTION,
  path: "/projects",
  ogType: "projects",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Projects", path: "/projects" },
];

export default function ProjectsPage() {
  const jsonLd = buildPageGraph({
    path: "/projects",
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    pageType: "CollectionPage",
    breadcrumbs: BREADCRUMBS,
  });

  return (
    <section className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />

        <p className="eyebrow">Case studies &amp; builds</p>
        <h1 className="section-title">
          Software Engineering Projects &amp; Case Studies
        </h1>
        <p className="section-copy">
          {PROFILE.name} ({PROFILE.signature}) builds production Next.js web
          platforms, React Native iOS/Android apps, WordPress/WooCommerce stores,
          and Python/SQL tools from {PROFILE.location}. Production, in-progress,
          open-source, and early learning builds are clearly labeled.
        </p>
        <ProjectsDirectory />
      </div>
    </section>
  );
}
