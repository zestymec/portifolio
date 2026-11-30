import type { FlagshipProject, Project } from "@/types";

export const PROJECT_FILTERS = [
  { id: "all" as const, label: "All" },
  { id: "web" as const, label: "Web & Full-Stack" },
  { id: "mobile" as const, label: "Mobile Apps" },
  { id: "python" as const, label: "Python & Data" },
];

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    slug: "akfp-fundraiser",
    title: "Alkhidmat Fundraiser Platform",
    subtitle: "Shipped · Next.js, Tailwind CSS, AI writing assist",
    summary:
      "A production fundraising platform built with Next.js and Tailwind CSS, with an AI-assisted workflow for refining campaign stories.",
    category: "web",
    role: "Associate Front-End Developer (Contract)",
    period: "Shipped",
    status: "Shipped & Live",
    stack: ["Next.js", "Tailwind CSS", "AI writing assist"],
    context: "Built as part of front-end work for Alkhidmat Foundation Pakistan.",
    problem:
      "Fundraiser stories are an important part of presenting campaigns to potential donors.",
    solution:
      "Delivered the Next.js and Tailwind CSS platform with an AI-assisted workflow for refining fundraiser stories.",
    keyFeatures: [
      {
        title: "Fundraiser workflows",
        description: "Supports authentication, campaign, and fundraiser-profile experiences.",
      },
      {
        title: "Story enhancement",
        description: "An AI-assisted workflow helps users enhance fundraiser story content.",
      },
      {
        title: "Responsive interface",
        description: "Built with Next.js and Tailwind CSS for the fundraiser experience.",
      },
    ],
    shippedVsInProgress: {
      shipped: ["Fundraiser platform", "Campaign and fundraiser-profile workflows", "AI-assisted story enhancement workflow"],
      inProgress: [],
    },
  },
  {
    slug: "alkhidmat-mobile-app",
    title: "Alkhidmat Mobile Application & WebView Ecosystem",
    subtitle: "Production maintenance & active development · React Native, TypeScript, iOS, Android",
    summary:
      "Contributing to production Android/iOS applications and building a new 29-screen React Native app from Figma.",
    category: "mobile",
    role: "Associate Front-End Developer (Contract)",
    period: "Production work & active development",
    status: "In Development",
    stack: ["React Native", "TypeScript", "iOS", "Android", "Xcode", "TestFlight"],
    githubUrl: "https://github.com/zestymec/Alkhidmat-Foundation-Web-View-App",
    context: "Mobile engineering work at Alkhidmat Foundation Pakistan includes the current applications and a new Figma-led app build.",
    problem:
      "The work spans production app updates and a separate multi-screen cross-platform application in development.",
    solution:
      "Contributes to production app flows and builds the 29-screen React Native application from Figma designs.",
    keyFeatures: [
      {
        title: "Production application work",
        description: "Includes deep/universal linking, notification routing, checkout/payment flows, and pledge UI.",
      },
      {
        title: "Quality checks",
        description: "Includes TestFlight and Xcode device QA for iOS app work.",
      },
      {
        title: "New app build",
        description: "A 29-screen React Native app is in active development from Figma designs.",
      },
    ],
    shippedVsInProgress: {
      shipped: ["Production Android/iOS app maintenance and feature work"],
      inProgress: ["29-screen React Native app build from Figma"],
    },
  },
  {
    slug: "bazaura-platform",
    title: "Bazaura.pk Full-Stack Commerce Rebuild",
    subtitle: "In progress · Next.js, TypeScript, React Native, Python, SQL",
    summary:
      "Rebuilding and operating Bazaura.pk's full-stack e-commerce architecture and workflows across web, mobile, and a shared backend.",
    category: "web",
    role: "Freelance & E-Commerce Operations",
    period: "In progress",
    status: "In Development",
    stack: ["Next.js", "TypeScript", "React Native", "Python", "SQL"],
    repos: [
      {
        label: "Next.js web",
        url: "https://github.com/zestymec/bazaura.pk-next-js-web",
      },
      {
        label: "React Native app",
        url: "https://github.com/zestymec/bazaura.pk-app",
      },
      {
        label: "Python backend",
        url: "https://github.com/zestymec/python-bazaura-app-backend",
      },
    ],
    context:
      "The rebuild connects a web storefront, a React Native mobile application, and a shared backend.",
    problem:
      "The work involves evolving e-commerce architecture while supporting day-to-day order and courier workflows.",
    solution:
      "Working across the three-part Next.js/TypeScript, React Native, and Python/SQL rebuild alongside order and PostEx courier workflows.",
    keyFeatures: [
      {
        title: "Web storefront",
        description: "A Next.js and TypeScript storefront is part of the rebuild.",
      },
      {
        title: "Mobile application",
        description: "A React Native application is being developed alongside the web experience.",
      },
      {
        title: "Shared backend",
        description: "A Python and SQL backend is being built to support the applications.",
      },
    ],
    shippedVsInProgress: {
      shipped: [],
      inProgress: [
        "Next.js/TypeScript storefront",
        "React Native mobile app",
        "Shared Python/SQL backend",
        "Order and PostEx courier workflows",
      ],
    },
  },
];

export const CONCEPT_PROJECTS = [
  {
    id: "memory-ai",
    title: "Personal memory assistant",
    status: "Concept" as const,
    description:
      "A concept for a personal assistant that stores conversation notes and key points in a database. This is not a shipped product.",
    tags: ["Concept", "AI / LLM", "Python", "Data"],
    badge: "Concept",
  },
  {
    id: "task-manager",
    title: "All-in-one task manager",
    status: "In Development" as const,
    description:
      "An early task-manager build in the to-do-list-app repository; broader workspace ideas remain in development.",
    githubUrl: "https://github.com/zestymec/to-do-list-app",
    tags: ["In development", "React", "TypeScript"],
    badge: "Early build",
  },
];

export const CURATED_PROJECTS: Project[] = [
  {
    id: "akfp-fundraiser",
    slug: "akfp-fundraiser",
    title: "Alkhidmat Fundraiser Platform",
    description:
      "Delivered a production fundraising platform with Next.js and Tailwind CSS, including AI-assisted campaign-story refinement.",
    tags: ["Next.js", "Tailwind CSS", "AI writing assist"],
    category: "web",
    status: "Shipped",
    imageUrl: "/og-image.svg",
    featured: true,
  },
  {
    id: "alkhidmat-mobile-app",
    slug: "alkhidmat-mobile-app",
    title: "Alkhidmat Mobile Application & WebView Ecosystem",
    description:
      "Production app contributions and a 29-screen React Native app in active development from Figma.",
    tags: ["React Native", "TypeScript", "iOS", "Android"],
    category: "mobile",
    githubUrl: "https://github.com/zestymec/Alkhidmat-Foundation-Web-View-App",
    status: "Production & active development",
    imageUrl: "/og-image.svg",
    featured: true,
  },
  {
    id: "bazaura-platform",
    slug: "bazaura-platform",
    title: "Bazaura.pk Full-Stack Commerce Rebuild",
    description:
      "An in-progress three-part rebuild across a Next.js/TypeScript storefront, React Native app, and shared Python/SQL backend.",
    tags: ["Next.js", "TypeScript", "React Native", "Python", "SQL"],
    category: "web",
    repos: [
      { label: "Web", url: "https://github.com/zestymec/bazaura.pk-next-js-web" },
      { label: "App", url: "https://github.com/zestymec/bazaura.pk-app" },
      { label: "Backend", url: "https://github.com/zestymec/python-bazaura-app-backend" },
    ],
    status: "In progress",
    imageUrl: "/og-image.svg",
    featured: true,
  },
  {
    id: "pandas-python-csv",
    title: "Python Automation, Data & API Portfolio",
    description:
      "Open-source Python learning projects using Pandas, APIs, JSON/CSV, SMTP automation, and Tkinter.",
    tags: ["Python", "Pandas", "REST APIs", "JSON / CSV", "SMTP", "Tkinter"],
    category: "python",
    githubUrl: "https://github.com/zestymec/pandas-python-csv",
    status: "Open source",
    imageUrl: "/og-image.svg",
    featured: true,
  },
  {
    id: "wordpress-client-builds",
    title: "Client WordPress & E-Commerce Builds",
    description:
      "WordPress and ACF client work for Hijazi Collections, WerInvestments, and NoorVerse Academy.",
    tags: ["WordPress", "PHP / ACF", "E-commerce workflows"],
    category: "web",
    status: "Client work",
    imageUrl: "/og-image.svg",
    featured: true,
  },
];
