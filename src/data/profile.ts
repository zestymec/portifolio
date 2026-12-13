import { SITE_URL } from "@/lib/site";

export { SITE_URL };

export type ProjectCategoryKey = "web" | "mobile" | "python";

export interface ProjectLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface ProjectRecord {
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategoryKey;
  categoryLabel: string;
  status: string;
  period: string;
  role: string;
  featured: boolean;
  summary: string;
  problem: string;
  whatIBuilt: string[];
  stack: string[];
  outcome: string;
  links: ProjectLink[];
  codeRepositories?: string[];
  relatedServiceSlug: ServiceSlug;
  relatedSkillGroupIds: string[];
  relatedProjectSlugs: string[];
  lastUpdated: string;
}

export interface EarlyProjectRecord {
  id: string;
  title: string;
  category: ProjectCategoryKey;
  stack: string[];
  summary: string;
  url?: string;
}

export interface SkillGroupRecord {
  id: string;
  title: string;
  summary: string;
  skills: {
    name: string;
    context: string;
  }[];
}

export type ServiceSlug =
  | "full-stack-web-development"
  | "react-native-mobile-app-development"
  | "wordpress-and-ecommerce-development"
  | "python-automation-and-apis";

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceRecord {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  serviceType: string;
  summary: string;
  whoItIsFor: string[];
  whatIsIncluded: string[];
  process: { step: string; detail: string }[];
  stack: string[];
  relatedProjectSlugs: string[];
  faqs: ServiceFAQ[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const PROFILE = {
  name: "Muhammad Umer Aziz",
  username: "zestymec",
  signature: "@zestymec",
  role: "Full-Stack Developer",
  tagline:
    "Muhammad Umer Aziz (@zestymec) — Full-Stack Developer in Lahore, Pakistan working with Next.js, React Native, Python/SQL and WordPress.",
  summary:
    "I build web and mobile applications with Next.js, React, TypeScript, React Native, Python/SQL and WordPress. I am developing production features at Alkhidmat Foundation Pakistan and practising Python and Machine Learning through learning projects.",
  availability:
    "Open to remote software development roles, freelance projects, and international collaboration.",
  availabilityBadge:
    "Available for Remote Roles and Freelance Projects · Lahore, Pakistan",
  location: "Lahore, Punjab, Pakistan",
  address: {
    city: "Lahore",
    region: "Punjab",
    country: "Pakistan",
    countryCode: "PK",
  },
  email: "m.umer394aziz@gmail.com",
  whatsappUrl: "https://wa.me/923298835620",
  resumePdfUrl: "/Muhammad_Umer_Aziz_CV.pdf",
  siteUrl: SITE_URL,
  links: {
    github: "https://github.com/zestymec",
    linkedin: "https://linkedin.com/in/zestymec",
    kaggle: "https://kaggle.com/zestymec",
    instagram: "https://instagram.com/zestymec",
  },
} as const;

export const LIVE_STATUS = PROFILE.availabilityBadge;

export const SOCIAL_LINKS = [
  {
    id: "email",
    name: "Email",
    href: `mailto:${PROFILE.email}`,
    username: PROFILE.email,
    color: "#b8f36b",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: PROFILE.links.linkedin,
    username: "linkedin.com/in/zestymec",
    color: "#0a66c2",
  },
  {
    id: "github",
    name: "GitHub",
    href: PROFILE.links.github,
    username: "github.com/zestymec",
    color: "#f0f6fc",
  },
  {
    id: "kaggle",
    name: "Kaggle",
    href: PROFILE.links.kaggle,
    username: "kaggle.com/zestymec",
    color: "#20beff",
  },
  {
    id: "instagram",
    name: "Instagram",
    href: PROFILE.links.instagram,
    username: "instagram.com/zestymec",
    color: "#ff75a0",
  },
] as const;

export const SAME_AS_URLS: string[] = [
  PROFILE.links.github,
  PROFILE.links.linkedin,
  PROFILE.links.kaggle,
  PROFILE.links.instagram,
];

export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/python", label: "Python" },
  { href: "/services", label: "Services" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Education & Learning" },
  { href: "/notes", label: "Notes" },
  { href: "/faq", label: "FAQ" },
] as const;

export const FOOTER_SITEMAP = {
  profile: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/experience", label: "Experience" },
    { href: "/education", label: "Education & Learning" },
    { href: "/skills", label: "Skills" },
    { href: "/resume", label: "Resume (HTML & PDF)" },
  ],
  workAndServices: [
    { href: "/projects", label: "Projects" },
    { href: "/services", label: "Services" },
    { href: "/notes", label: "Technical Notes" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
  machineReadable: [
    { href: "/llms.txt", label: "llms.txt" },
    { href: "/llms-full.txt", label: "llms-full.txt" },
    { href: "/rss.xml", label: "RSS Feed" },
    { href: "/sitemap.xml", label: "XML Sitemap" },
  ],
} as const;

export const QUICK_FACTS = [
  { label: "Full name", value: `${PROFILE.name} (${PROFILE.signature})` },
  { label: "Role", value: PROFILE.role },
  { label: "Current contract", value: "Frontend Developer (Contract), Alkhidmat Foundation Pakistan (Sep 2026 – Present)" },
  { label: "Location", value: PROFILE.location },
  {
    label: "Core stack",
    value: "Next.js, React, TypeScript, React Native (iOS & Android), Python, SQL, WordPress",
  },
  { label: "Availability", value: PROFILE.availability },
  { label: "Contact", value: PROFILE.email },
] as const;

export const EXPERIENCE_ROLE = {
  id: "alkhidmat-contract",
  company: "Alkhidmat Foundation Pakistan",
  companyUrl: "https://alkhidmat.org",
  role: "Frontend Developer (Contract)",
  period: "September 2026 — Present",
  startDate: "2026-09",
  location: "Lahore, Punjab, Pakistan",
  summary:
    "Building Next.js pages on alkhidmat.org and React Native features for iOS and Android.",
  achievements: [
    {
      id: "gaza-orphan-care",
      title: "Gaza Orphan Care sponsorship page (Next.js)",
      detail:
        "Built the Gaza Orphan Care sponsorship page on the Next.js website featuring banner, impact stats, success stories, image cards, blog section, and FAQ, all driven by backend dashboard APIs with CSS modules, responsive layouts, and SEO-friendly slugs. Live at alkhidmat.org/donations/appeals/gaza-emergency/orphan-care.",
      liveUrl: "https://alkhidmat.org/donations/appeals/gaza-emergency/orphan-care",
      projectSlug: "alkhidmat-gaza-orphan-care",
      tags: ["Next.js", "CSS Modules", "Backend APIs", "Responsive UI", "SEO Slugs"],
      status: "Live",
    },
    {
      id: "gaza-winter-appeal",
      title: "Gaza Winter Emergency 2026 appeal page",
      detail:
        "Built and launched the Gaza Winter Emergency 2026 appeal page with a donation box, impact and need sections, image gallery, FAQ, and API integration connected directly to the general donation flow.",
      projectSlug: "alkhidmat-gaza-winter-appeal",
      tags: ["Next.js", "API Integration", "Donation Flow", "Gallery & FAQ"],
      status: "Live",
    },
    {
      id: "procurement-tenders",
      title: "Procurement and Tenders section",
      detail:
        "Built the Procurement and Tenders section with a tabbed layout, type filters, dynamic tender detail pages with downloadable documents, and an Award Winners tab featuring a paginated data table and API integration, fully responsive across devices.",
      projectSlug: "alkhidmat-procurement-and-tenders",
      tags: ["Next.js", "Dynamic Routes", "Data Table", "Pagination", "REST APIs"],
      status: "Live",
    },
    {
      id: "html-sitemap-seo",
      title: "HTML sitemap, header/footer cleanup, and SEO slug restructuring",
      detail:
        "Built an HTML sitemap page with a programs section, added footer sitemap links, cleaned up header and footer navigation, and restructured page slugs for cleaner SEO.",
      tags: ["Technical SEO", "Information Architecture", "Next.js", "HTML Sitemap"],
    },
    {
      id: "production-mobile-app",
      title: "Production iOS and Android app (React Native)",
      detail:
        "Delivered deep linking and universal links, notification-to-screen redirection with images, a backend-controlled force-update popup shown once a day, pledge section redesign with swipe-to-delete, urgent appeals redesign, edit profile fixes, and TestFlight and App Store submissions.",
      projectSlug: "alkhidmat-mobile-apps",
      tags: ["React Native", "Deep Linking", "Universal Links", "TestFlight", "App Store"],
      status: "Submitted",
    },
    {
      id: "new-alkhidmat-app",
      title: "New Alkhidmat mobile app from Figma (React Native & TypeScript)",
      detail:
        "Built the new Alkhidmat mobile application in React Native and TypeScript from Figma designs: splash, home, side menu, bottom navigation, profile, password reset with validation, campaigns list with sticky search, campaign detail with WhatsApp/Facebook/X sharing, saved campaigns, cart, checkout with country and dial-code selection, payment method screens, thank-you page, Jest setup, typed navigation, and a full project restructure.",
      projectSlug: "alkhidmat-mobile-apps",
      tags: ["React Native", "TypeScript", "Figma-to-Code", "Jest", "Typed Navigation"],
      status: "In progress",
    },
    {
      id: "html-sitemap-seo",
      title: "HTML sitemap and slug restructuring",
      detail:
        "In progress: expanding the HTML sitemap and reviewing SEO slug structures across the Next.js website.",
      tags: ["Technical SEO", "Next.js", "Information Architecture"],
      status: "In progress",
    },
  ],
} as const;

export const INTERNSHIP_ROLE = {
  id: "alkhidmat-intern",
  company: "Alkhidmat Foundation Pakistan",
  companyUrl: "https://alkhidmat.org",
  role: "Web Development Intern",
  period: "9 January – 8 September 2026",
  startDate: "2026-01-09",
  endDate: "2026-09-08",
  location: "Media & Marketing Department, Lahore Head Office",
  achievements: [
    {
      id: "fundraiser-platform",
      title: "Next.js fundraiser platform",
      detail:
        "Built a Next.js and Tailwind CSS fundraiser platform with authentication, campaigns and fundraiser profiles. The work covered 15+ components and an AI-assisted writing workflow for campaign descriptions.",
      tags: ["Next.js", "Tailwind CSS", "Authentication", "Campaign UI"],
      status: "Live",
    },
    {
      id: "code-refactoring",
      title: "Inherited code refactoring",
      detail:
        "Refactored inherited React code under senior-developer review and used Git/GitHub for project updates.",
      tags: ["React", "TypeScript", "Git", "Code Review"],
      status: "Submitted",
    },
    {
      id: "figma-react-native",
      title: "React Native starter screens from Figma",
      detail:
        "Started early React Native work from Figma designs and converted interface requirements into mobile screens.",
      tags: ["React Native", "Figma", "TypeScript"],
      status: "Practice / learning",
    },
  ],
} as const;

export const FREELANCE_ROLE = {
  id: "freelance",
  company: "Independent Freelance",
  role: "Full-Stack and WordPress Developer",
  period: "2024 — Present",
  location: "Lahore, Pakistan · Remote",
  clients: [
    {
      name: "Bazaura.pk",
      detail:
        "Building the in-progress Next.js web store, React Native app and Python/SQL backend while handling day-to-day operations and PostEx shipping.",
      status: "In progress",
    },
    {
      name: "WerInvestments",
      detail: "WordPress and WooCommerce development and maintenance.",
      status: "Submitted",
    },
    {
      name: "Bella",
      detail: "White-label brand website and e-commerce work.",
      status: "Submitted",
    },
    {
      name: "NoorVerse Academy",
      detail: "WordPress website and e-commerce support.",
      status: "Submitted",
    },
    {
      name: "Hijazi Collections",
      detail: "WordPress and WooCommerce store work.",
      status: "Submitted",
    },
  ],
} as const;

export const PROJECTS: ProjectRecord[] = [
  {
    slug: "alkhidmat-gaza-orphan-care",
    title: "Alkhidmat Gaza Orphan Care Sponsorship Page",
    shortTitle: "Gaza Orphan Care Page",
    category: "web",
    categoryLabel: "Web & Full-Stack",
    status: "Live",
    period: "2026",
    role: "Frontend Developer (Contract), Alkhidmat Foundation Pakistan",
    featured: true,
    summary:
      "Production sponsorship appeal page on the Next.js alkhidmat.org website featuring banner, impact stats, success stories, image cards, blog section, and FAQ powered by backend dashboard APIs.",
    problem:
      "The Gaza Orphan Care appeal needed a structured, responsive sponsorship page where campaign stats, stories, blog updates, and FAQs could be managed from backend dashboard APIs while using clean SEO-friendly URLs.",
    whatIBuilt: [
      "Hero banner, impact statistics, success stories, image cards, blog section, and FAQ blocks on the Next.js website.",
      "Full data binding to backend dashboard APIs so campaign updates reflect dynamically.",
      "Scoped CSS Modules, responsive layouts across mobile and desktop breakpoints, and SEO-friendly URL slugs.",
    ],
    stack: ["Next.js", "React", "TypeScript", "CSS Modules", "REST APIs", "Technical SEO"],
    outcome:
      "Launched live at alkhidmat.org/donations/appeals/gaza-emergency/orphan-care as part of Alkhidmat Foundation Pakistan's public donation platform.",
    links: [
      {
        label: "View Live Page",
        url: "https://alkhidmat.org/donations/appeals/gaza-emergency/orphan-care",
        external: true,
      },
    ],
    relatedServiceSlug: "full-stack-web-development",
    relatedSkillGroupIds: ["frontend-mobile", "backend-databases", "growth-creative"],
    relatedProjectSlugs: [
      "alkhidmat-gaza-winter-appeal",
      "alkhidmat-procurement-and-tenders",
      "alkhidmat-mobile-apps",
    ],
    lastUpdated: "2026-12-04",
  },
  {
    slug: "alkhidmat-gaza-winter-appeal",
    title: "Alkhidmat Gaza Winter Emergency 2026 Appeal Page",
    shortTitle: "Gaza Winter 2026 Appeal",
    category: "web",
    categoryLabel: "Web & Full-Stack",
    status: "Live",
    period: "2026",
    role: "Frontend Developer (Contract), Alkhidmat Foundation Pakistan",
    featured: false,
    summary:
      "Launched emergency appeal page on alkhidmat.org with an interactive donation box, impact and need sections, image gallery, FAQ, and API integration connected to the general donation flow.",
    problem:
      "Winter emergency relief required a dedicated, responsive appeal page that communicated urgent winter needs and connected visitors directly into the general donation checkout flow.",
    whatIBuilt: [
      "Donation box integrated with the existing general donation flow.",
      "Impact and need sections, image gallery, and FAQ components backed by API data.",
      "Responsive layout styling across mobile, tablet, and desktop screens.",
    ],
    stack: ["Next.js", "React", "CSS Modules", "REST APIs", "Responsive Design"],
    outcome:
      "Launched live on the Alkhidmat Foundation Pakistan website with full connection to the organization's general donation flow.",
    links: [
      { label: "Alkhidmat Experience", url: "/experience", external: false },
    ],
    relatedServiceSlug: "full-stack-web-development",
    relatedSkillGroupIds: ["frontend-mobile", "backend-databases"],
    relatedProjectSlugs: [
      "alkhidmat-gaza-orphan-care",
      "alkhidmat-procurement-and-tenders",
      "bazaura-pk-commerce-rebuild",
    ],
    lastUpdated: "2026-12-04",
  },
  {
    slug: "alkhidmat-procurement-and-tenders",
    title: "Alkhidmat Procurement and Tenders Section",
    shortTitle: "Procurement & Tenders Portal",
    category: "web",
    categoryLabel: "Web & Full-Stack",
    status: "Live",
    period: "2026",
    role: "Frontend Developer (Contract), Alkhidmat Foundation Pakistan",
    featured: false,
    summary:
      "Responsive Next.js Procurement and Tenders section featuring tabbed navigation, type filters, dynamic tender detail pages with downloadable documents, and a paginated Award Winners data table.",
    problem:
      "Vendors and suppliers needed a clear way to browse active tenders by type, open individual tender specifications with downloadable documents, and inspect published award winners.",
    whatIBuilt: [
      "Tabbed Procurement layout with category and tender-type filters.",
      "Dynamic tender detail pages displaying tender information and downloadable tender documents.",
      "Award Winners tab featuring a responsive data table with pagination and backend API integration.",
    ],
    stack: ["Next.js", "React", "TypeScript", "REST APIs", "CSS Modules"],
    outcome:
      "Delivered a fully responsive procurement and tender discovery interface on alkhidmat.org with API-driven listings and downloadable documentation.",
    links: [
      {
        label: "Read Engineering Note",
        url: "/notes/dynamic-tender-and-document-pages-in-nextjs",
        external: false,
      },
    ],
    relatedServiceSlug: "full-stack-web-development",
    relatedSkillGroupIds: ["frontend-mobile", "backend-databases"],
    relatedProjectSlugs: [
      "alkhidmat-gaza-orphan-care",
      "alkhidmat-gaza-winter-appeal",
      "bazaura-pk-commerce-rebuild",
    ],
    lastUpdated: "2026-12-04",
  },
  {
    slug: "alkhidmat-mobile-apps",
    title: "Alkhidmat Production & New React Native Mobile Apps",
    shortTitle: "Alkhidmat Mobile Apps",
    category: "mobile",
    categoryLabel: "Mobile Apps",
    status: "Submitted",
    period: "2026 — Present",
    role: "Frontend Developer (Contract), Alkhidmat Foundation Pakistan",
    featured: true,
    summary:
      "Cross-platform iOS and Android engineering across Alkhidmat's production React Native app and a newly restructured TypeScript React Native application built from Figma.",
    problem:
      "Production mobile users needed reliable deep/universal link routing, image-rich notification redirects, daily-throttled force-update controls, and improved pledge/appeal flows alongside a full new-generation Figma redesign.",
    whatIBuilt: [
      "Production app: deep linking and universal links, notification-to-screen redirection with images, backend-controlled force-update popup (shown once a day), pledge section redesign with swipe-to-delete, urgent appeals redesign, edit profile fixes, and TestFlight/App Store submissions.",
      "New React Native & TypeScript app from Figma: splash, home, side menu, bottom navigation, profile, password reset with validation, campaigns list with sticky search, campaign detail with WhatsApp/Facebook/X sharing, saved campaigns, cart, checkout with country and dial-code selection, payment method screens, and thank-you page.",
      "Jest test setup, typed navigation, and a full project restructure for long-term maintainability.",
    ],
    stack: [
      "React Native",
      "TypeScript",
      "iOS & Android",
      "Deep Linking",
      "Jest",
      "Xcode",
      "TestFlight",
      "Figma-to-Code",
    ],
    outcome:
      "Submitted production iOS and Android updates through TestFlight and store submission workflows while building out the restructured TypeScript mobile app from Figma.",
    links: [
      {
        label: "Deep Linking Note",
        url: "/notes/deep-linking-and-universal-links-in-react-native",
        external: false,
      },
      {
        label: "Force-Update Note",
        url: "/notes/backend-controlled-force-update-popups-in-react-native",
        external: false,
      },
    ],
    relatedServiceSlug: "react-native-mobile-app-development",
    relatedSkillGroupIds: ["frontend-mobile", "data-ai-tooling"],
    relatedProjectSlugs: [
      "bazaura-pk-commerce-rebuild",
      "alkhidmat-gaza-orphan-care",
      "alkhidmat-procurement-and-tenders",
    ],
    lastUpdated: "2026-12-04",
  },
  {
    slug: "bazaura-pk-commerce-rebuild",
    title: "Bazaura.pk Full-Stack Commerce Rebuild",
    shortTitle: "Bazaura.pk Commerce Rebuild",
    category: "web",
    categoryLabel: "Web & Full-Stack",
    status: "In progress",
    period: "In Progress",
    role: "Full-Stack Web & Mobile Developer",
    featured: true,
    summary:
      "Three-part e-commerce rebuild connecting a Next.js and TypeScript storefront, a React Native mobile application, and a shared Python and SQL backend.",
    problem:
      "Growing commerce workflows require a unified architecture linking web storefront browsing, mobile shopping, and shared backend inventory, order, and API endpoints.",
    whatIBuilt: [
      "Next.js and TypeScript web storefront architecture in a dedicated web repository.",
      "Cross-platform React Native mobile application for iOS and Android commerce workflows.",
      "Shared Python and SQL backend service powering storefront and mobile app data.",
    ],
    stack: ["Next.js", "TypeScript", "React Native", "Python", "SQL", "REST APIs"],
    outcome:
      "Actively developing the three connected repositories across web, mobile, and Python/SQL backend.",
    links: [
      {
        label: "Next.js Web Repo",
        url: "https://github.com/zestymec/bazaura.pk-next-js-web",
        external: true,
      },
      {
        label: "Python Backend Repo",
        url: "https://github.com/zestymec/python-bazaura-app-backend",
        external: true,
      },
      {
        label: "React Native App Repo",
        url: "https://github.com/zestymec/bazaura.pk-app",
        external: true,
      },
    ],
    codeRepositories: [
      "https://github.com/zestymec/bazaura.pk-next-js-web",
      "https://github.com/zestymec/python-bazaura-app-backend",
      "https://github.com/zestymec/bazaura.pk-app",
    ],
    relatedServiceSlug: "full-stack-web-development",
    relatedSkillGroupIds: ["frontend-mobile", "backend-databases", "cms-commerce"],
    relatedProjectSlugs: [
      "alkhidmat-mobile-apps",
      "client-wordpress-and-ecommerce-builds",
      "python-automation-and-api-portfolio",
    ],
    lastUpdated: "2026-12-04",
  },
  {
    slug: "python-automation-and-api-portfolio",
    title: "Python Automation, Data & API Portfolio",
    shortTitle: "Python & API Portfolio",
    category: "python",
    categoryLabel: "Python & Data",
    status: "Practice / learning",
    period: "Ongoing",
    role: "Python Developer",
    featured: false,
    summary:
      "Collection of Python scripts and utilities built with Pandas, REST APIs, JSON/CSV pipelines, SMTP email automation, and Tkinter desktop interfaces.",
    problem:
      "Repetitive tabular data manipulation, API polling, and notification workflows benefit from clean, reproducible Python scripts instead of manual spreadsheet work.",
    whatIBuilt: [
      "CSV and JSON data processing workflows using Pandas.",
      "REST API integration scripts for fetching and transforming structured external data.",
      "SMTP email automation utilities and desktop interfaces built with Tkinter.",
    ],
    stack: ["Python", "Pandas", "REST APIs", "JSON", "CSV", "SMTP", "Tkinter"],
    outcome:
      "Published open-source on GitHub alongside active Python, Machine Learning, and MLOps coursework.",
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/zestymec/pandas-python-csv",
        external: true,
      },
      {
        label: "Python & API Service",
        url: "/services/python-automation-and-apis",
        external: false,
      },
    ],
    codeRepositories: ["https://github.com/zestymec/pandas-python-csv"],
    relatedServiceSlug: "python-automation-and-apis",
    relatedSkillGroupIds: ["backend-databases", "data-ai-tooling"],
    relatedProjectSlugs: [
      "bazaura-pk-commerce-rebuild",
      "alkhidmat-procurement-and-tenders",
      "client-wordpress-and-ecommerce-builds",
    ],
    lastUpdated: "2026-12-04",
  },
  {
    slug: "client-wordpress-and-ecommerce-builds",
    title: "Client WordPress & E-Commerce Builds",
    shortTitle: "WordPress & E-Commerce",
    category: "web",
    categoryLabel: "Web & Full-Stack",
    status: "Client Work",
    period: "Ongoing",
    role: "WordPress & E-Commerce Developer",
    featured: false,
    summary:
      "Custom WordPress, PHP/Advanced Custom Fields (ACF), and WooCommerce websites alongside e-commerce operations and Meta Pixel tracking support.",
    problem:
      "Small and growing businesses need maintainable CMS templates and WooCommerce stores where non-technical teams can update content, products, and campaigns easily.",
    whatIBuilt: [
      "Structured WordPress content models using PHP and Advanced Custom Fields (ACF).",
      "WooCommerce store configurations and e-commerce operational workflows.",
      "Technical SEO hygiene and Meta Ads / Pixel conversion tracking setup.",
    ],
    stack: [
      "WordPress",
      "PHP",
      "Advanced Custom Fields (ACF)",
      "WooCommerce",
      "E-Commerce Operations",
      "Technical SEO",
    ],
    outcome:
      "Delivered client-ready WordPress and WooCommerce storefronts tailored for practical content management and conversion tracking.",
    links: [
      {
        label: "WordPress Service Details",
        url: "/services/wordpress-and-ecommerce-development",
        external: false,
      },
    ],
    relatedServiceSlug: "wordpress-and-ecommerce-development",
    relatedSkillGroupIds: ["cms-commerce", "growth-creative"],
    relatedProjectSlugs: [
      "bazaura-pk-commerce-rebuild",
      "alkhidmat-gaza-orphan-care",
      "python-automation-and-api-portfolio",
    ],
    lastUpdated: "2026-12-04",
  },
];

export const EARLY_AND_ADDITIONAL_PROJECTS: EarlyProjectRecord[] = [
  {
    id: "research-site",
    title: "research-site — Free Virtual University Course Website",
    category: "web",
    stack: ["JavaScript", "HTML", "CSS"],
    summary:
      "JavaScript web project built to organize and share free Virtual University course resources.",
  },
  {
    id: "weather-app",
    title: "Weather App",
    category: "web",
    stack: ["JavaScript", "REST APIs", "HTML/CSS"],
    summary:
      "Early web application querying live weather APIs to display forecast data cleanly.",
  },
  {
    id: "todo-list-app",
    title: "To-Do List App",
    category: "web",
    stack: ["JavaScript", "React", "HTML/CSS"],
    summary:
      "Early task-tracking web application focused on interactive state and clean task management.",
    url: "https://github.com/zestymec/to-do-list-app",
  },
  {
    id: "coffee-machine",
    title: "Coffee Machine Simulator",
    category: "python",
    stack: ["Python"],
    summary:
      "Early Python simulation project modeling resource tracking, drink selection, and transaction logic.",
  },
];

export const SKILL_GROUPS: SkillGroupRecord[] = [
  {
    id: "frontend-mobile",
    title: "Frontend and Mobile",
    summary:
      "Used daily in production Next.js web platforms and cross-platform iOS/Android React Native applications.",
    skills: [
      {
        name: "JavaScript (ES6+)",
        context: "Core language across web applications, research-site, and early interactive apps.",
      },
      {
        name: "TypeScript",
        context: "Used for typed navigation, API models, and components in React Native and Next.js.",
      },
      {
        name: "React",
        context: "Component architecture across alkhidmat.org, Bazaura.pk, and portfolio interfaces.",
      },
      {
        name: "Next.js",
        context: "App Router and pages for Gaza appeals, Procurement & Tenders, fundraiser platform, and Bazaura.pk web.",
      },
      {
        name: "React Native (iOS and Android)",
        context: "Production app features, deep linking, TestFlight releases, and new Figma-led app build.",
      },
      {
        name: "Tailwind CSS",
        context: "Utility-first styling in the Next.js fundraiser platform and web builds.",
      },
      {
        name: "HTML / CSS",
        context: "Semantic HTML5 landmarks, CSS Modules on alkhidmat.org, and accessible layouts.",
      },
      {
        name: "Figma-to-code",
        context: "Translating multi-screen Figma specifications into structured React Native screens.",
      },
    ],
  },
  {
    id: "backend-databases",
    title: "Backend and Databases",
    summary:
      "Used to build API integrations, shared commerce backends, and structured data workflows.",
    skills: [
      {
        name: "Node.js",
        context: "JavaScript runtime for web tooling and full-stack service workflows.",
      },
      {
        name: "Express",
        context: "REST endpoint routing and backend API development.",
      },
      {
        name: "Python",
        context: "Bazaura.pk shared backend, Pandas/CSV automation, SMTP utilities, and ML coursework.",
      },
      {
        name: "SQL",
        context: "Relational data modeling for the shared Bazaura.pk backend.",
      },
      {
        name: "MongoDB",
        context: "Document database experience for JavaScript/Node.js applications.",
      },
      {
        name: "REST APIs",
        context: "Consuming backend dashboard APIs on alkhidmat.org and building Python APIs.",
      },
      {
        name: "FastAPI (learning)",
        context: "Active learning track for high-performance typed Python APIs.",
      },
    ],
  },
  {
    id: "cms-commerce",
    title: "CMS and Commerce",
    summary:
      "Used in client WordPress/WooCommerce builds and Bazaura.pk e-commerce operations.",
    skills: [
      {
        name: "WordPress",
        context: "Client websites with maintainable content workflows.",
      },
      {
        name: "PHP / ACF",
        context: "Custom WordPress templates powered by PHP and Advanced Custom Fields.",
      },
      {
        name: "Advanced Custom Fields",
        context: "Structured editorial fields for flexible client landing pages.",
      },
      {
        name: "WooCommerce",
        context: "E-commerce product, cart, and order configuration on WordPress.",
      },
      {
        name: "E-commerce operations",
        context: "Day-to-day commerce workflow coordination alongside the Bazaura.pk rebuild.",
      },
    ],
  },
  {
    id: "data-ai-tooling",
    title: "Data, AI and Tooling",
    summary:
      "Combining production testing/release tooling with AI integrations and structured Machine Learning study.",
    skills: [
      {
        name: "Pandas",
        context: "Data cleaning, CSV transformation, and analysis in Python portfolio scripts.",
      },
      {
        name: "NumPy",
        context: "Numerical computing foundation for Python data and ML coursework.",
      },
      {
        name: "AI / LLM API integrations",
        context: "Implemented AI-assisted story enhancement workflow in the Next.js fundraiser platform.",
      },
      {
        name: "Machine learning and MLOps (learning)",
        context: "DeepLearning.AI specializations and Kaggle / DataTalks.Club practice.",
      },
      {
        name: "Git / GitHub",
        context: "Version control and collaboration across production and open-source repos.",
      },
      {
        name: "Jest",
        context: "Configured unit testing in the restructured React Native TypeScript app.",
      },
      {
        name: "Xcode & TestFlight",
        context: "iOS builds, device QA, TestFlight distribution, and App Store submissions.",
      },
    ],
  },
  {
    id: "growth-creative",
    title: "Growth and Creative",
    summary:
      "Applied to SEO restructuring on production sites, ad attribution, and digital media.",
    skills: [
      {
        name: "Technical SEO",
        context: "SEO slug restructuring, HTML sitemaps, metadata, JSON-LD, and crawlable Next.js routes.",
      },
      {
        name: "Meta Ads and Pixel conversion tracking",
        context: "Campaign tracking and conversion attribution for e-commerce projects.",
      },
      {
        name: "Canva",
        context: "Marketing visuals, thumbnails, and social assets.",
      },
      {
        name: "Video editing, Premiere Pro, CapCut",
        context: "Short-form and campaign video editing workflows.",
      },
    ],
  },
];

export const KNOWS_ABOUT_LIST: string[] = SKILL_GROUPS.flatMap((group) =>
  group.skills.map((skill) => skill.name)
);

export const SERVICES: ServiceRecord[] = [
  {
    slug: "full-stack-web-development",
    title: "Full-Stack Web Applications",
    shortTitle: "Full-Stack Web Apps",
    serviceType: "Full-Stack Web Application Development",
    summary:
      "Custom Next.js and React web applications built with TypeScript, clean responsive UI, backend API integration, and technical SEO architecture.",
    whoItIsFor: [
      "Organizations and non-profits needing high-reliability campaign, appeal, and tender portals.",
      "Startups and growing businesses rebuilding storefronts or launching custom web platforms.",
      "Teams seeking server-rendered Next.js sites optimized for Core Web Vitals and search engines.",
    ],
    whatIsIncluded: [
      "Next.js (App Router) and React TypeScript front-end engineering.",
      "REST API integration with backend dashboards, Python/SQL, or Node.js/Express backends.",
      "Responsive CSS Modules or Tailwind CSS layouts across desktop and mobile.",
      "Technical SEO foundation: clean slugs, Metadata API, sitemap.xml, JSON-LD structured data, and semantic HTML.",
    ],
    process: [
      {
        step: "1. Scope & Architecture",
        detail: "Define routes, API contracts, SEO URL structure, and component hierarchy.",
      },
      {
        step: "2. Implementation & API Integration",
        detail: "Build responsive Next.js/React pages connected to live backend APIs.",
      },
      {
        step: "3. Technical SEO & Launch",
        detail: "Verify metadata, structured data, accessibility, and production build checks.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "CSS Modules", "Python", "SQL", "Node.js"],
    relatedProjectSlugs: [
      "alkhidmat-gaza-orphan-care",
      "alkhidmat-gaza-winter-appeal",
      "alkhidmat-procurement-and-tenders",
      "bazaura-pk-commerce-rebuild",
    ],
    faqs: [
      {
        question: "What web frameworks do you specialize in?",
        answer:
          "I specialize in Next.js, React, and TypeScript for front-end and full-stack web applications, backed by Python/SQL or Node.js/Express APIs.",
      },
      {
        question: "Do you build SEO-friendly Next.js websites?",
        answer:
          "Yes. My production work includes restructuring URL slugs, building HTML sitemaps, implementing Metadata API tags, and rendering content server-side so crawlers can index every page.",
      },
      {
        question: "Can you integrate a Next.js front end with an existing backend dashboard?",
        answer:
          "Yes. At Alkhidmat Foundation Pakistan, I built the Gaza Orphan Care, Gaza Winter 2026, and Procurement & Tenders pages driven directly by backend dashboard REST APIs.",
      },
    ],
  },
  {
    slug: "react-native-mobile-app-development",
    title: "Cross-Platform Mobile Apps",
    shortTitle: "React Native Mobile Apps",
    serviceType: "Cross-Platform Mobile Application Development",
    summary:
      "React Native iOS and Android applications covering Figma-to-code implementation, deep linking, notification routing, device QA, and TestFlight/App Store release workflows.",
    whoItIsFor: [
      "Teams launching a cross-platform iOS and Android app from Figma designs.",
      "Organizations maintaining an existing React Native app that needs feature upgrades, bug fixes, or store submissions.",
      "Businesses adding mobile commerce, sharing, and checkout experiences.",
    ],
    whatIsIncluded: [
      "Figma-to-code React Native and TypeScript screen implementation with typed navigation.",
      "Deep linking, universal links, and push-notification-to-screen redirection.",
      "Backend-controlled force-update popups, cart/checkout flows, and social sharing.",
      "Jest unit testing setup, Xcode device QA, TestFlight builds, and App Store submission support.",
    ],
    process: [
      {
        step: "1. Design Review & Navigation Setup",
        detail: "Audit Figma screens, structure typed navigation, and plan reusable modules.",
      },
      {
        step: "2. Feature & API Delivery",
        detail: "Implement screens, form validation, deep links, and backend API integrations.",
      },
      {
        step: "3. QA & Release",
        detail: "Run Jest checks, test on iOS/Android devices via Xcode and TestFlight, and prepare store builds.",
      },
    ],
    stack: ["React Native", "TypeScript", "iOS", "Android", "Jest", "Xcode", "TestFlight"],
    relatedProjectSlugs: ["alkhidmat-mobile-apps", "bazaura-pk-commerce-rebuild"],
    faqs: [
      {
        question: "Have you shipped React Native features to production iOS and Android apps?",
        answer:
          "Yes. I work on Alkhidmat Foundation Pakistan's production iOS and Android React Native app, including deep linking, notification redirection, force-update popups, and TestFlight/App Store submissions.",
      },
      {
        question: "Can you build a React Native app directly from Figma designs?",
        answer:
          "Yes. I built the new Alkhidmat React Native TypeScript app directly from Figma designs, covering navigation, campaigns, search, sharing, cart, checkout, and payment screens.",
      },
      {
        question: "Do you handle iOS release preparation and device testing?",
        answer:
          "Yes. My mobile workflow includes Xcode builds, device QA, TestFlight distribution, and App Store submission support.",
      },
    ],
  },
  {
    slug: "wordpress-and-ecommerce-development",
    title: "WordPress and E-Commerce",
    shortTitle: "WordPress & E-Commerce",
    serviceType: "WordPress and WooCommerce Development",
    summary:
      "WordPress and Advanced Custom Fields (ACF) websites, WooCommerce online stores, Meta Pixel conversion tracking, and practical e-commerce workflow support.",
    whoItIsFor: [
      "Businesses needing a custom WordPress site that teams can update without touching code.",
      "Retail brands launching or improving a WooCommerce storefront.",
      "Store owners needing clean product templates and Meta Pixel conversion tracking.",
    ],
    whatIsIncluded: [
      "Custom WordPress development using PHP and Advanced Custom Fields (ACF).",
      "WooCommerce store setup, product structure, and checkout configuration.",
      "Meta Ads and Pixel conversion tracking setup alongside technical SEO basics.",
      "E-commerce operational workflow support.",
    ],
    process: [
      {
        step: "1. Content & Store Modeling",
        detail: "Map page templates, ACF field groups, and WooCommerce product structure.",
      },
      {
        step: "2. Theme & Store Implementation",
        detail: "Build responsive templates, configure store workflows, and wire conversion tracking.",
      },
      {
        step: "3. Handover & Training",
        detail: "Verify mobile responsiveness, SEO tags, and clean editor workflows.",
      },
    ],
    stack: ["WordPress", "PHP", "Advanced Custom Fields (ACF)", "WooCommerce", "Meta Pixel", "Technical SEO"],
    relatedProjectSlugs: ["client-wordpress-and-ecommerce-builds", "bazaura-pk-commerce-rebuild"],
    faqs: [
      {
        question: "Do you use Advanced Custom Fields (ACF) with WordPress?",
        answer:
          "Yes. I build structured WordPress layouts with PHP and ACF so non-technical editors can update sections cleanly without breaking page design.",
      },
      {
        question: "Can you set up WooCommerce and conversion tracking together?",
        answer:
          "Yes. I handle WooCommerce store configuration alongside Meta Ads and Pixel conversion tracking and technical SEO basics.",
      },
      {
        question: "When do you recommend Next.js instead of WordPress?",
        answer:
          "For content-heavy editorial or standard store sites, WordPress and WooCommerce are fast to manage. For custom web apps, multi-channel backends, or mobile companions, Next.js is a better fit.",
      },
    ],
  },
  {
    slug: "python-automation-and-apis",
    title: "Python Scripting and APIs",
    shortTitle: "Python & APIs",
    serviceType: "Python Scripting and API Integration",
    summary:
      "Python data processing with Pandas and CSV/JSON pipelines, REST API integrations, SMTP automation, and SQL-backed service logic.",
    whoItIsFor: [
      "Teams needing automated CSV/JSON data processing instead of manual spreadsheet cleanup.",
      "Projects requiring Python/SQL backend endpoints or third-party REST API integrations.",
      "Founders wanting lightweight Python utilities or automated email workflows.",
    ],
    whatIsIncluded: [
      "Pandas and NumPy data cleaning, transformation, and CSV/JSON reporting scripts.",
      "REST API integration scripts and Python/SQL backend development.",
      "Automated SMTP email workflows and lightweight Tkinter tools.",
    ],
    process: [
      {
        step: "1. Input & Output Audit",
        detail: "Review data formats (CSV, JSON, SQL, or external APIs) and automation rules.",
      },
      {
        step: "2. Script or API Build",
        detail: "Write modular, well-documented Python scripts or backend endpoints.",
      },
      {
        step: "3. Validation & Delivery",
        detail: "Test edge cases on sample datasets and deliver reproducible code.",
      },
    ],
    stack: ["Python", "Pandas", "NumPy", "SQL", "REST APIs", "JSON/CSV", "SMTP", "FastAPI (learning)"],
    relatedProjectSlugs: ["python-automation-and-api-portfolio", "bazaura-pk-commerce-rebuild"],
    faqs: [
      {
        question: "What kinds of Python automation work do you build?",
        answer:
          "I build Pandas CSV/JSON data pipelines, REST API integration scripts, SMTP email automation, Tkinter utilities, and Python/SQL backend services.",
      },
      {
        question: "Are you working on Machine Learning and FastAPI?",
        answer:
          "Yes. I am actively advancing into Machine Learning and MLOps through DeepLearning.AI specializations and learning FastAPI alongside DataTalks.Club and Kaggle practice.",
      },
      {
        question: "Can I view your Python code publicly?",
        answer:
          "Yes. My open-source Python data and automation repository is available at github.com/zestymec/pandas-python-csv and Bazaura's Python backend is at github.com/zestymec/python-bazaura-app-backend.",
      },
    ],
  },
];

export const EDUCATION_RECORDS = [
  {
    id: "vu-bscs",
    institution: "Virtual University of Pakistan",
    program: "BS Computer Science (in progress)",
    period: "Fall 2026 — Present",
    location: "Pakistan",
    highlights: ["Undergraduate computer science degree in progress alongside production engineering work."],
  },
  {
    id: "gcs-fsc",
    institution: "Government College of Science, Lahore",
    program: "FSc Pre-Engineering",
    period: "2024 — 2026",
    location: "Lahore, Punjab, Pakistan",
    highlights: ["Completed pre-engineering intermediate studies in Lahore."],
  },
] as const;

export const ACTIVE_LEARNING = [
  {
    id: "python-bootcamp",
    title: "100 Days of Code: Python Pro Bootcamp",
    platform: "Udemy",
    period: "Active learning",
    topics: ["Python", "OOP", "Pandas", "REST APIs", "SMTP", "Tkinter"],
  },
  {
    id: "ml-specialization",
    title: "Machine Learning Specialization",
    platform: "DeepLearning.AI (Coursera)",
    period: "Active learning",
    topics: ["Supervised Learning", "Model Evaluation", "Machine Learning Foundations"],
  },
  {
    id: "mlops-specialization",
    title: "MLOps Specialization",
    platform: "DeepLearning.AI (Coursera)",
    period: "Active learning",
    topics: ["MLOps", "Production Data Pipelines", "Model Lifecycle"],
  },
  {
    id: "datatalks-kaggle",
    title: "Data Community Practice",
    platform: "DataTalks.Club & Kaggle",
    period: "Ongoing",
    topics: ["Python", "Pandas", "NumPy", "Applied Data Practice"],
  },
] as const;

export const LANGUAGES = [
  { language: "English", level: "Professional working" },
  { language: "Urdu", level: "Native" },
  { language: "Punjabi", level: "Native" },
  { language: "Japanese", level: "Learning" },
  { language: "German", level: "Elementary" },
  { language: "Arabic", level: "Elementary" },
] as const;

export const GENERAL_FAQS: FAQItem[] = [
  {
    id: "who",
    question: "Who is Muhammad Umer Aziz (zestymec)?",
    answer:
      "Muhammad Umer Aziz, also known online as zestymec, is a Full-Stack Developer based in Lahore, Punjab, Pakistan. He currently works as a Frontend Developer (Contract) at Alkhidmat Foundation Pakistan while building full-stack web, mobile, and Python projects.",
  },
  {
    id: "where",
    question: "Where is Muhammad Umer Aziz based and does he work remotely?",
    answer:
      "He is based in Lahore, Punjab, Pakistan and is open to remote software development roles, freelance projects, and international collaborations worldwide.",
  },
  {
    id: "stack",
    question: "What is Muhammad Umer Aziz's core technology stack?",
    answer:
      "His primary production stack includes JavaScript (ES6+), TypeScript, React, Next.js, React Native (iOS and Android), Tailwind CSS, HTML/CSS, and WordPress/PHP/ACF. On the backend and data side, he works with Node.js, Express, Python, SQL, MongoDB, REST APIs, and Pandas, while learning FastAPI, Machine Learning, and MLOps.",
  },
  {
    id: "availability",
    question: "Is Muhammad Umer Aziz available for hire or freelance projects?",
    answer:
      "Yes. He is open to remote software engineering roles, contract freelance projects, and international collaboration across web, React Native mobile, WordPress/WooCommerce, and Python automation work.",
  },
  {
    id: "alkhidmat",
    question: "What has he built at Alkhidmat Foundation Pakistan?",
    answer:
      "Since September 2026 as Frontend Developer (Contract), he built the Gaza Orphan Care sponsorship page, Gaza Winter Emergency 2026 appeal page, Procurement and Tenders portal with dynamic detail pages and Award Winners table, and HTML sitemap/SEO slug updates on the Next.js site. On mobile, he maintains the production React Native app and is building the new TypeScript React Native app from Figma.",
  },
  {
    id: "react-native",
    question: "What React Native production experience does he have?",
    answer:
      "He implemented deep linking and universal links, image-supported notification-to-screen redirection, a daily-throttled backend force-update popup, swipe-to-delete pledges, urgent appeals redesigns, profile fixes, and TestFlight/App Store submissions. He also built the new Alkhidmat TypeScript React Native app from Figma with Jest, typed navigation, search, social sharing, cart, and checkout.",
  },
  {
    id: "services",
    question: "What software development services does he offer?",
    answer:
      "He offers four core services: Full-Stack Web Applications (Next.js and React), Cross-Platform Mobile Apps (React Native for iOS and Android), WordPress and E-Commerce (WordPress/ACF and WooCommerce), and Python Scripting and APIs (Pandas, CSV/JSON, REST APIs, and automation).",
  },
  {
    id: "production-vs-learning",
    question: "What is production work versus active learning in his profile?",
    answer:
      "His production credentials are in Next.js, React, TypeScript, React Native (iOS/Android), WordPress/ACF, and Python/SQL projects. FastAPI, Machine Learning (DeepLearning.AI), and MLOps are clearly marked as active learning tracks.",
  },
  {
    id: "bazaura",
    question: "What is the Bazaura.pk full-stack commerce rebuild?",
    answer:
      "Bazaura.pk is an in-progress full-stack e-commerce rebuild spanning three connected repositories: a Next.js and TypeScript web storefront, a React Native mobile app, and a shared Python and SQL backend.",
  },
  {
    id: "hiring-process",
    question: "How does his freelance or contract onboarding process work?",
    answer:
      "Projects start with a short discovery discussion covering goals, existing designs or APIs, and deliverables. From there, he shares a clear milestone plan across architecture, implementation, device/browser QA, and deployment.",
  },
  {
    id: "languages",
    question: "What languages does Muhammad Umer Aziz speak?",
    answer:
      "He has professional working proficiency in English and is a native speaker of Urdu and Punjabi. He is also learning Japanese and holds elementary knowledge of German and Arabic.",
  },
  {
    id: "contact",
    question: "How can recruiters or clients contact Muhammad Umer Aziz?",
    answer:
      "You can email m.umer394aziz@gmail.com, open WhatsApp, connect on LinkedIn at linkedin.com/in/zestymec, or submit an inquiry on the Contact page.",
  },
];
