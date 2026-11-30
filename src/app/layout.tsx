import type { Metadata } from "next";
import { Geist, Geist_Mono, Press_Start_2P, Space_Grotesk } from "next/font/google";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zestymec.netlify.app"),
  title: "Muhammad Umer Aziz (@zestymec) | Full-Stack Web & React Native Developer",
  description: PROFILE.tagline,
  keywords: [
    "Muhammad Umer Aziz",
    "zestymec",
    "Full-Stack Web Developer",
    "React Native Developer",
    "Next.js",
    "React Native",
    "Alkhidmat Foundation",
    "Python",
    "Lahore Pakistan",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: "Muhammad Umer Aziz (@zestymec) | Full-Stack Web & React Native Developer",
    description: PROFILE.tagline,
    type: "website",
    siteName: "Muhammad Umer Aziz Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Muhammad Umer Aziz — Full-Stack Web & Mobile App Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Umer Aziz (@zestymec) | Full-Stack Web & React Native Developer",
    description: PROFILE.tagline,
    images: ["/og-image.svg"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: PROFILE.name,
      alternateName: ["Umer Aziz", "zestymec"],
      jobTitle: "Associate Front-End Developer",
      worksFor: {
        "@type": "Organization",
        name: "Alkhidmat Foundation Pakistan",
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Virtual University of Pakistan",
        description: "BS in Computer Science in progress",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        addressCountry: "Pakistan",
      },
      url: "https://zestymec.netlify.app/",
      sameAs: [
        "https://github.com/zestymec",
        "https://www.linkedin.com/in/zestymec/",
        "https://www.kaggle.com/zestymec",
        "https://zestymec.netlify.app/",
      ],
      knowsAbout: [
        "Next.js",
        "React.js",
        "TypeScript",
        "React Native",
        "iOS and Android application development",
        "Python",
        "SQL",
        "WordPress",
        "Technical SEO",
      ],
    },
    {
      "@type": "WebSite",
      name: "Muhammad Umer Aziz Portfolio",
      url: "https://zestymec.netlify.app/",
      author: { "@type": "Person", name: PROFILE.name },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} ${pressStart.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
