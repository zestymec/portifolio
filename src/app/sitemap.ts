import type { MetadataRoute } from "next";
import { NOTES } from "@/data/notes";
import { PROJECTS, SERVICES } from "@/data/profile";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.9 },
    { path: "/experience", changeFrequency: "weekly", priority: 0.95 },
    { path: "/projects", changeFrequency: "weekly", priority: 0.95 },
    { path: "/python", changeFrequency: "monthly", priority: 0.85 },
    { path: "/skills", changeFrequency: "monthly", priority: 0.85 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/education", changeFrequency: "monthly", priority: 0.75 },
    { path: "/notes", changeFrequency: "weekly", priority: 0.9 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.85 },
    { path: "/resume", changeFrequency: "monthly", priority: 0.85 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    ...(project.lastUpdated ? { lastModified: project.lastUpdated } : {}),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const serviceEntries: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const noteEntries: MetadataRoute.Sitemap = NOTES.map((note) => ({
    url: absoluteUrl(`/notes/${note.slug}`),
    ...(note.dateModified ? { lastModified: note.dateModified } : {}),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [
    ...staticEntries,
    ...projectEntries,
    ...serviceEntries,
    ...noteEntries,
  ];
}
