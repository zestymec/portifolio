import type { Metadata } from "next";

/**
 * Single site URL constant used across canonicals, sitemap, robots,
 * Open Graph, JSON-LD, RSS, and llms.txt.
 */
export const SITE_URL = "https://zestymec.netlify.app";

export const SITE_NAME = "Muhammad Umer Aziz (@zestymec)";
export const LAST_UPDATED_ISO = "2026-12-04";
export const LAST_UPDATED_DISPLAY = "December 4, 2026";

/**
 * Normalizes a site path under a consistent no-trailing-slash policy
 * (keeping `/` only for the root URL).
 */
export function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/+$/, "");
}

export function absoluteUrl(path = "/"): string {
  const normalized = normalizePath(path);
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
}

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogType?: string;
  ogAlt?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  ogType = "home",
  ogAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
  keywords,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImageUrl = absoluteUrl(`/og/${ogType}`);
  const resolvedAlt = ogAlt ?? `${title} — Muhammad Umer Aziz (@zestymec)`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      ...(type === "article" && publishedTime
        ? {
            publishedTime,
            modifiedTime: modifiedTime ?? publishedTime,
            authors: ["Muhammad Umer Aziz"],
          }
        : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          alt: resolvedAlt,
        },
      ],
    },
  };
}
