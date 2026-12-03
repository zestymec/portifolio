import {
  EARLY_AND_ADDITIONAL_PROJECTS,
  PROJECTS,
} from "@/data/profile";

export const PROJECT_FILTERS = [
  { id: "all" as const, label: "All Projects", anchor: "#all-projects" },
  { id: "web" as const, label: "Web & Full-Stack", anchor: "#web-projects" },
  { id: "mobile" as const, label: "Mobile Apps", anchor: "#mobile-projects" },
  { id: "python" as const, label: "Python & Data", anchor: "#python-projects" },
];

export const FLAGSHIP_PROJECTS = PROJECTS;
export const CURATED_PROJECTS = PROJECTS;
export { EARLY_AND_ADDITIONAL_PROJECTS };
