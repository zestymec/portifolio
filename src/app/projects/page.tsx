import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";

export const metadata: Metadata = {
  title: "Projects | Muhammad Umer Aziz",
  description:
    "Explore full-stack platforms, mobile applications, and open-source software repositories engineered by Muhammad Umer Aziz.",
};

export default function ProjectsPage() {
  return <ProjectsGrid />;
}
