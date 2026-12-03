import type { MetadataRoute } from "next";
import { PROFILE } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PROFILE.name} (${PROFILE.signature}) Portfolio`,
    short_name: "Umer Aziz",
    description: PROFILE.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#0b1118",
    theme_color: "#0b1118",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
