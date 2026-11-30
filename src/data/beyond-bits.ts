import type { ContentItem, LanguageMilestone, PhotoItem } from "@/types";
import { IMAGES } from "@/lib/images";

export const BEYOND_BITS_TABS = [
  { id: "photography" as const, label: "Photography" },
  { id: "content" as const, label: "Content Engine" },
  { id: "gaming" as const, label: "Strategy Logs" },
  { id: "languages" as const, label: "Linguistic Milestones" },
];

export const CREATIVE_VECTORS = [
  {
    id: "digital-media",
    title: "Content Production Engine",
    description:
      "Short-form video editing with CapCut and VN Editor.",
    tools: ["CapCut", "VN Editor", "Instagram", "Cinematic Editing"],
    icon: "video" as const,
  },
  {
    id: "photography",
    title: "Street Photography Gallery",
    description:
      "Capturing urban moments with composition-first framing, light precision, and lookbook-quality visual narratives.",
    tools: ["Composition", "Light & Shadow", "Urban Landscapes"],
    icon: "camera" as const,
  },
  {
    id: "languages",
    title: "Polyglot Journey",
    description:
      "Structured multilingual progression through Duolingo — bridging cultures with Urdu, English, German, and Japanese.",
    tools: ["Duolingo", "Immersion", "Daily Practice"],
    icon: "languages" as const,
  },
];

export const LANGUAGE_MILESTONES: LanguageMilestone[] = [
  {
    id: "urdu",
    language: "Urdu",
    level: "Native",
    native: true,
  },
  {
    id: "punjabi",
    language: "Punjabi",
    level: "Native",
    native: true,
  },
  {
    id: "english",
    language: "English",
    level: "Professional Working",
    platform: "English",
  },
  {
    id: "japanese",
    language: "Japanese",
    level: "Learning",
    platform: "Currently learning",
  },
  {
    id: "german",
    language: "German",
    level: "Elementary",
    platform: "Foundational",
  },
  {
    id: "arabic",
    language: "Arabic",
    level: "Elementary",
    platform: "Foundational",
  },
];

export const PHOTO_GALLERY: PhotoItem[] = [
  {
    id: "photo-1",
    title: "Mirror Moment",
    caption: "Street-style mirror selfie — raw & authentic",
    imageUrl: IMAGES.lifestyle,
  },
  {
    id: "photo-2",
    title: "Creative Flow",
    caption: "Headphones on, ideas flowing — cinematic vibe",
    imageUrl: IMAGES.creative,
  },
  {
    id: "photo-3",
    title: "Direct Gaze",
    caption: "Professional portrait — eyes on the lens",
    imageUrl: IMAGES.portrait,
  },
  {
    id: "photo-4",
    title: "Last Day",
    caption: "College last day at GCS Lahore — Roll 232 era",
    imageUrl: IMAGES.education,
  },
  {
    id: "photo-5",
    title: "Deep Focus",
    caption: "At the desk, lost in product imagination",
    imageUrl: IMAGES.hero,
  },
  {
    id: "photo-6",
    title: "Builder Mode",
    caption: "Workspace energy — shipping real products",
    imageUrl: IMAGES.experience.alkhidmat,
  },
];

export const CONTENT_ITEMS: ContentItem[] = [
  {
    id: "breakout-video",
    title: "Short-form video editing",
    description:
      "Video editing work using creative tools including Premiere Pro and CapCut.",
    platform: "Video editing",
    imageUrl: IMAGES.creative,
  },
  {
    id: "capcut-workflow",
    title: "CapCut editing",
    description:
      "Video editing using CapCut.",
    platform: "CapCut",
    imageUrl: IMAGES.lifestyle,
  },
  {
    id: "vn-editor",
    title: "VN Editor",
    description:
      "Video editing using VN Editor.",
    platform: "VN Editor",
    imageUrl: IMAGES.portrait,
  },
];

export const GAMING_LOGS = [
  {
    id: "cricket",
    game: "Cricket",
    focus: "Personal interest",
    description: "Cricket is one of Umer's interests outside work.",
    icon: "cricket" as const,
  },
  {
    id: "football",
    game: "Football",
    focus: "Personal interest",
    description: "Football is one of Umer's interests outside work.",
    icon: "cricket" as const,
  },
  {
    id: "gaming",
    game: "Gaming",
    focus: "Personal interest",
    description: "Gaming is a personal interest.",
    icon: "coc" as const,
  },
];
