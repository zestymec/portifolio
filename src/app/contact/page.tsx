import type { Metadata } from "next";
import { ContactGateway } from "@/components/contact/ContactGateway";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { buildPageGraph } from "@/lib/schema";
import { createPageMetadata } from "@/lib/site";

const CONTACT_TITLE = "Contact & Hire | Muhammad Umer Aziz (@zestymec)";
const CONTACT_DESCRIPTION =
  "Contact Muhammad Umer Aziz (@zestymec) in Lahore via email, LinkedIn, WhatsApp, or the inquiry form for remote roles and freelance builds.";

export const metadata: Metadata = createPageMetadata({
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  path: "/contact",
  ogType: "contact",
});

const BREADCRUMBS = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

export default function ContactPage() {
  const jsonLd = buildPageGraph({
    path: "/contact",
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    pageType: "ContactPage",
    breadcrumbs: BREADCRUMBS,
  });

  return (
    <div className="section-shell pt-28 md:pt-32">
      <JsonLd data={jsonLd} />

      <div className="section-container">
        <Breadcrumbs items={BREADCRUMBS} />
        <ContactGateway headingAs="h1" compact />
      </div>
    </div>
  );
}
