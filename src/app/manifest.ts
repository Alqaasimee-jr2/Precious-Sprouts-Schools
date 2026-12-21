import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.name,
    short_name: SITE_CONFIG.shortName,
    description:
      "Premier Islamic and modern educational institution in Ikotun, Lagos — Crèche, Nursery, Primary, JSS & SSS (Day & Boarding).",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F8",
    theme_color: "#003366",
    lang: "en-NG",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
