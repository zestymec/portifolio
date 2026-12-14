import {
  KNOWS_ABOUT_LIST,
  LANGUAGES,
  PROFILE,
  CONTRACT_TITLE,
  EXPERIENCE_ROLE,
  SAME_AS_URLS,
  type FAQItem,
  type ProjectRecord,
  type ServiceRecord,
} from "@/data/profile";
import type { NoteArticle } from "@/data/notes";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildPersonNode(options?: { includeOccupationStartDate?: boolean }) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PROFILE.name,
    alternateName: PROFILE.alternateNames,
    jobTitle: PROFILE.headline,
    description: `Full-stack web and mobile developer, ${EXPERIENCE_ROLE.company}.`,
    url: `${SITE_URL}/`,
    image: absoluteUrl("/og/home"),
    email: `mailto:${PROFILE.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: PROFILE.address.city,
      addressRegion: PROFILE.address.region,
      addressCountry: PROFILE.address.countryCode,
    },
    sameAs: SAME_AS_URLS,
    knowsAbout: KNOWS_ABOUT_LIST,
    knowsLanguage: LANGUAGES.map((item) => item.language),
    worksFor: {
      "@type": "Organization",
      name: "Alkhidmat Foundation Pakistan",
      url: "https://alkhidmat.org",
    },
    ...(options?.includeOccupationStartDate
      ? {
          hasOccupation: {
            "@type": "EmployeeRole",
            roleName: CONTRACT_TITLE,
            startDate: EXPERIENCE_ROLE.startDate,
            hasOccupation: {
              "@type": "Occupation",
              name: PROFILE.headline,
              occupationLocation: {
                "@type": "City",
                name: "Lahore",
              },
            },
          },
        }
      : {}),
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Virtual University of Pakistan",
      },
      {
        "@type": "EducationalOrganization",
        name: "Government College of Science, Lahore",
      },
    ],
  };
}

export function buildWebsiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: `${PROFILE.name} (${PROFILE.signature})`,
    description: PROFILE.tagline,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function buildBreadcrumbNode(path: string, items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqNode(path: string, faqs: readonly FAQItem[] | readonly { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${absoluteUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildProjectNode(project: ProjectRecord) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  const hasRepos = Boolean(project.codeRepositories && project.codeRepositories.length > 0);

  return {
    "@type": hasRepos ? "SoftwareSourceCode" : "CreativeWork",
    "@id": `${url}#project`,
    name: project.title,
    description: project.summary,
    url,
    author: { "@id": PERSON_ID },
    creator: { "@id": PERSON_ID },
    ...(project.lastUpdated ? { dateModified: project.lastUpdated } : {}),
    keywords: project.stack.join(", "),
    ...(hasRepos
      ? {
          codeRepository:
            project.codeRepositories!.length === 1
              ? project.codeRepositories![0]
              : project.codeRepositories,
          programmingLanguage: project.stack,
        }
      : {}),
  };
}

export function buildServiceNode(service: ServiceRecord) {
  const url = absoluteUrl(`/services/${service.slug}`);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.serviceType,
    description: service.summary,
    url,
    provider: { "@id": PERSON_ID },
    areaServed: "Worldwide",
  };
}

export function buildNoteArticleNode(note: NoteArticle) {
  const url = absoluteUrl(`/notes/${note.slug}`);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: note.title,
    description: note.metaDescription,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    ...(note.datePublished ? { datePublished: note.datePublished } : {}),
    ...(note.dateModified ? { dateModified: note.dateModified } : {}),
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    image: absoluteUrl(`/og/${note.slug}`),
    keywords: note.tags.join(", "),
    inLanguage: "en",
  };
}

export function buildPageGraph(options: {
  path: string;
  title: string;
  description: string;
  pageType?: "ProfilePage" | "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage" | "ItemPage";
  breadcrumbs?: BreadcrumbItem[];
  includeOccupationStartDate?: boolean;
  dateModified?: string;
  extraNodes?: Record<string, unknown>[];
}) {
  const pageUrl = absoluteUrl(options.path);
  const pageType = options.pageType ?? "WebPage";

  const webPageNode: Record<string, unknown> = {
    "@type": pageType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: options.title,
    description: options.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    inLanguage: "en",
    ...(options.dateModified ? { dateModified: options.dateModified } : {}),
    ...(pageType === "ProfilePage" ? { mainEntity: { "@id": PERSON_ID } } : {}),
    ...(options.breadcrumbs
      ? { breadcrumb: { "@id": `${pageUrl}#breadcrumb` } }
      : {}),
  };

  const graph: Record<string, unknown>[] = [
    buildWebsiteNode(),
    buildPersonNode({ includeOccupationStartDate: options.includeOccupationStartDate }),
    webPageNode,
  ];

  if (options.breadcrumbs && options.breadcrumbs.length > 0) {
    graph.push(buildBreadcrumbNode(options.path, options.breadcrumbs));
  }

  if (options.extraNodes && options.extraNodes.length > 0) {
    graph.push(...options.extraNodes);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
