import type { ExperienceItem, MerArchitectureLayer } from "@/types";

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "alkhidmat-contract",
    company: "Alkhidmat Foundation Pakistan",
    role: "Associate Front-End Developer (Contract)",
    period: "Associate: September 2026 — Present · Intern: January–September 2026",
    location: "Head Office, Lahore",
    description:
      "Promoted from Web Development Intern to a contract role. Work spans a shipped Next.js fundraiser, production Android/iOS app maintenance, the new Figma-led React Native app, and API-driven web pages on alkhidmat.org.",
    type: "work",
    href: "/experience/alkhidmat",
    highlights: [
      {
        id: "fundraiser-platform",
        title: "Fundraiser platform — shipped",
        description:
          "Shipped a Next.js and Tailwind CSS fundraiser platform with 15+ components and an AI-assisted story enhancement workflow.",
        tags: ["Next.js", "Tailwind CSS", "AI writing assist"],
      },
      {
        id: "mobile-engineering",
        title: "Production mobile apps and new app build",
        description:
          "Contributes to production Android/iOS apps and the 29-screen React Native app build from Figma. Work includes deep/universal links, notification routing, checkout/payment flows, pledge UI, TestFlight/Xcode device QA, and force-update logic.",
        tags: ["React Native", "TypeScript", "iOS", "Android"],
      },
      {
        id: "web-platforms",
        title: "Campaign and procurement web work",
        description:
          "Built responsive, API-driven Gaza Orphans and Gaza Winter Appeal campaign pages, plus dynamic Procurement/Tender portals. The main site is Next.js; the new redesign is React.",
        tags: ["Next.js", "React", "REST APIs", "Responsive UI"],
      },
    ],
  },
  {
    id: "freelance",
    company: "Freelance & E-Commerce Operations",
    role: "Full-Stack & WordPress Developer",
    period: "2024 — Present",
    location: "Lahore, Pakistan · Remote worldwide",
    description:
      "Rebuilding and operating Bazaura.pk's full-stack e-commerce architecture and workflows, alongside WordPress/ACF client work for Hijazi Collections, WerInvestments, and NoorVerse Academy.",
    type: "brand",
    href: "/experience/bazaura",
    highlights: [
      {
        id: "bazaura-rebuild",
        title: "Bazaura.pk — three-part rebuild",
        description:
          "Working on a Next.js/TypeScript storefront, a React Native mobile app, and a shared Python/SQL backend, alongside order and PostEx courier workflows.",
        tags: ["Next.js", "TypeScript", "React Native", "Python", "SQL"],
      },
      {
        id: "wordpress-acf",
        title: "WordPress and ACF client websites",
        description:
          "Delivers WordPress and ACF website and e-commerce work for clients including Hijazi Collections, WerInvestments, and NoorVerse Academy.",
        tags: ["WordPress", "PHP/ACF", "WooCommerce"],
      },
    ],
  },
];

export const ALKHIDMAT_DETAILS = {
  title: "Alkhidmat Foundation Pakistan",
  subtitle: "Media & Marketing Department — Lahore Head Office",
  roleStatus:
    "Associate Front-End Developer (Contract) · September 2026–Present; previously Web Development Intern, January–September 2026",
  contributions: [
    {
      area: "Fundraiser platform — shipped",
      tasks: [
        "Shipped a Next.js and Tailwind CSS fundraiser platform.",
        "Built 15+ components across authentication, campaigns, and fundraiser profiles.",
        "Added an AI-assisted workflow for improving fundraiser stories.",
      ],
    },
    {
      area: "Production mobile applications and new React Native app",
      tasks: [
        "Contributes to production Android and iOS app work, including deep/universal links, notification routing, checkout/payment flows, and pledge UI.",
        "Performs TestFlight/Xcode device QA and works on API-driven force-update behavior.",
        "Building a 29-screen React Native application from Figma designs; it remains active development.",
      ],
    },
    {
      area: "alkhidmat.org and campaign pages",
      tasks: [
        "Built responsive, API-driven Gaza Orphans and Gaza Winter Appeal campaign pages.",
        "Developed dynamic Procurement/Tender portals on alkhidmat.org.",
        "The existing main website is Next.js; its new redesign is React, not WordPress.",
      ],
    },
  ],
};

export const BAZAURA_DETAILS = {
  title: "Bazaura.pk Full-Stack Commerce Rebuild",
  subtitle: "In progress · Architecture and e-commerce workflows",
  metrics: [
    { label: "Web storefront", value: "Next.js / TypeScript" },
    { label: "Mobile app", value: "React Native" },
    { label: "Shared backend", value: "Python / SQL" },
    { label: "Workflows", value: "Orders and PostEx courier coordination" },
  ],
  pipelines: [
    "Rebuilding the web storefront, mobile app, and shared backend as three connected parts.",
    "Operating e-commerce workflows alongside the technical rebuild, including order processing and PostEx courier coordination.",
    "All three parts are in progress; this role covers platform work and e-commerce operations.",
  ],
};

export const MERN_ARCHITECTURE: MerArchitectureLayer[] = [
  {
    id: "web",
    layer: "Web storefront",
    stack: ["Next.js", "TypeScript"],
    description: "The web storefront is part of the ongoing Bazaura.pk rebuild.",
  },
  {
    id: "mobile",
    layer: "Mobile application",
    stack: ["React Native"],
    description: "The cross-platform Bazaura.pk mobile application is in progress.",
  },
  {
    id: "backend",
    layer: "Shared backend",
    stack: ["Python", "SQL"],
    description: "A shared Python/SQL backend is being developed for the web and mobile applications.",
  },
];
