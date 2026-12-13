import { ImageResponse } from "next/og";
import { NOTES } from "@/data/notes";
import { PROFILE, PROJECTS, SERVICES } from "@/data/profile";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

interface OgPayload {
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
}

const STATIC_OG_MAP: Record<string, OgPayload> = {
  home: {
    eyebrow: "MUHAMMAD UMER AZIZ (@zestymec)",
    title: "Full-Stack Developer",
    subtitle: "Next.js, React Native (iOS & Android), TypeScript, Python/SQL · Lahore, Pakistan",
    badge: "Open to Remote & Freelance",
  },
  about: {
    eyebrow: "ABOUT · @zestymec",
    title: "Muhammad Umer Aziz",
    subtitle: "Frontend Developer (Contract) at Alkhidmat Foundation Pakistan · Lahore",
    badge: "Next.js · React Native · Python",
  },
  experience: {
    eyebrow: "EXPERIENCE · SEP 2026 – PRESENT",
    title: "Alkhidmat Foundation Pakistan",
    subtitle: "Frontend Developer (Contract) — Next.js Web & React Native Mobile",
    badge: "Production Engineering",
  },
  projects: {
    eyebrow: "PORTFOLIO CASE STUDIES",
    title: "Web, Mobile & Python Projects",
    subtitle: "Gaza Appeals, Procurement Portal, React Native Apps, Bazaura.pk & Pandas Tools",
    badge: "7 Case Studies",
  },
  skills: {
    eyebrow: "TECHNICAL STACK",
    title: "Skills & Engineering Tools",
    subtitle: "Next.js, TypeScript, React Native, Python, SQL, WordPress/ACF & Technical SEO",
    badge: "Full-Stack & Mobile",
  },
  services: {
    eyebrow: "SERVICES · WORLDWIDE REMOTE",
    title: "Hire a Full-Stack & Mobile Developer",
    subtitle: "Custom Next.js Apps, React Native iOS/Android, WordPress/WooCommerce & Python APIs",
    badge: "Available for Projects",
  },
  education: {
    eyebrow: "EDUCATION & LEARNING",
    title: "BS Computer Science & ML Track",
    subtitle: "Virtual University of Pakistan · DeepLearning.AI ML & MLOps · Kaggle",
    badge: "Continuous Learning",
  },
  python: {
    eyebrow: "PYTHON PRACTICE",
    title: "Python Projects & Learning",
    subtitle: "Pandas, CSV, APIs, Selenium, Tkinter & Web Scraping",
    badge: "Practice / learning",
  },
  notes: {
    eyebrow: "ENGINEERING NOTES",
    title: "Technical Guides & Architecture",
    subtitle: "Deep Linking in React Native, Dynamic Next.js Tenders & Force-Update Modals",
    badge: "From Production Work",
  },
  faq: {
    eyebrow: "DEVELOPER FAQ",
    title: "Questions & Direct Answers",
    subtitle: "Stack, Availability, Alkhidmat Experience, React Native & Hiring Process",
    badge: "12 Answers",
  },
  contact: {
    eyebrow: "CONTACT & HIRING",
    title: "Work With Muhammad Umer Aziz",
    subtitle: "m.umer394aziz@gmail.com · linkedin.com/in/zestymec · Lahore, Pakistan",
    badge: "Remote & Freelance",
  },
  resume: {
    eyebrow: "CURRICULUM VITAE",
    title: "Muhammad Umer Aziz — Resume",
    subtitle: "HTML Resume & PDF CV · Full-Stack Web & React Native Developer",
    badge: "Updated Dec 2026",
  },
};

function resolveOgPayload(type: string): OgPayload {
  if (STATIC_OG_MAP[type]) {
    return STATIC_OG_MAP[type];
  }

  const project = PROJECTS.find((item) => item.slug === type);
  if (project) {
    return {
      eyebrow: `CASE STUDY · ${project.categoryLabel.toUpperCase()}`,
      title: project.title,
      subtitle: project.stack.slice(0, 5).join(" · "),
      badge: project.status,
    };
  }

  const service = SERVICES.find((item) => item.slug === type);
  if (service) {
    return {
      eyebrow: "DEVELOPMENT SERVICE",
      title: service.title,
      subtitle: service.stack.slice(0, 5).join(" · "),
      badge: "Remote Worldwide",
    };
  }

  const note = NOTES.find((item) => item.slug === type);
  if (note) {
    return {
      eyebrow: `ENGINEERING NOTE · ${note.readingTime.toUpperCase()}`,
      title: note.title,
      subtitle: note.tags.join(" · "),
      badge: `By ${PROFILE.signature}`,
    };
  }

  return STATIC_OG_MAP.home;
}

export async function generateStaticParams() {
  return [
    ...Object.keys(STATIC_OG_MAP),
    ...PROJECTS.map((p) => p.slug),
    ...SERVICES.map((s) => s.slug),
    ...NOTES.map((n) => n.slug),
  ].map((type) => ({ type }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ type: string }> }
) {
  const { type } = await params;
  const payload = resolveOgPayload(type);
  const hostLabel = SITE_URL.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #070b10 0%, #0b1118 55%, #141e29 100%)",
          color: "#f1f5f9",
          fontFamily: "system-ui, -apple-system, sans-serif",
          border: "8px solid #141e29",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                backgroundColor: "#b8f36b",
                color: "#0b1118",
                fontSize: "22px",
                fontWeight: 800,
              }}
            >
              UA
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "18px", fontWeight: 700, color: "#f1f5f9" }}>
                {PROFILE.name}
              </span>
              <span style={{ fontSize: "15px", color: "#64d8cb" }}>
                {payload.eyebrow}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 20px",
              borderRadius: "9999px",
              backgroundColor: "rgba(184, 243, 107, 0.14)",
              border: "2px solid rgba(184, 243, 107, 0.45)",
              color: "#b8f36b",
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            {payload.badge}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "1020px" }}>
          <div
            style={{
              fontSize: payload.title.length > 42 ? "46px" : "56px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              color: "#f1f5f9",
            }}
          >
            {payload.title}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.4,
              color: "#a4b0bf",
            }}
          >
            {payload.subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#a4b0bf",
          }}
        >
          <span style={{ color: "#82a6ff", fontWeight: 600 }}>{hostLabel}</span>
          <span>Lahore, Punjab, Pakistan · {PROFILE.email}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
