import type { NavLink, SocialLink } from "@/types";

export const PROFILE = {
  name: "Muhammad Umer Aziz",
  username: "zestymec",
  title: "Full-Stack Web & Mobile App Developer",
  tagline:
    "Portfolio of Muhammad Umer Aziz, Full-Stack & React Native Developer in Lahore, Pakistan building Next.js, mobile apps, WordPress & Python solutions.",
  email: "m.umer394aziz@gmail.com",
  phone: "+92 329 883 5620",
  location: "Lahore, Punjab, Pakistan",
  signature: "@zestymec",
} as const;

export const LIVE_STATUS =
  "Available for Remote Roles & Freelance Projects • Lahore, Pakistan" as const;

export const NAV_LINKS: NavLink[] = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#services", label: "Services" },
  { href: "/#education", label: "Education" },
  { href: "/#contact", label: "Contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "email",
    name: "Email",
    href: "mailto:m.umer394aziz@gmail.com",
    username: "m.umer394aziz@gmail.com",
    color: "#b8f36b",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/zestymec/",
    username: "linkedin.com/in/zestymec",
    color: "#0a66c2",
  },
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/zestymec",
    username: "github.com/zestymec",
    color: "#f0f6fc",
  },
  {
    id: "kaggle",
    name: "Kaggle",
    href: "https://www.kaggle.com/zestymec",
    username: "kaggle.com/zestymec",
    color: "#20beff",
  },
];

export const HUB_CARDS = [
  {
    href: "/about",
    title: "About Me",
    desc: "Education, learning tracks, languages, and a concise background",
  },
  {
    href: "/experience",
    title: "Experience",
    desc: "Alkhidmat Foundation Pakistan and freelance client work",
  },
  {
    href: "/projects",
    title: "Projects",
    desc: "Selected production, active development, and open-source work",
  },
] as const;
