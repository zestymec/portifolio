import type { Metadata } from "next";
import { ContactGateway } from "@/components/contact/ContactGateway";

export const metadata: Metadata = {
  title: "Contact & CV | Muhammad Umer Aziz",
  description:
    "Contact Muhammad Umer Aziz about remote roles and freelance projects, or send an inquiry through the contact form.",
};

export default function ContactPage() {
  return <ContactGateway />;
}
