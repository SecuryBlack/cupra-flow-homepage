import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://cupraflow.dev/", lastModified: "2026-12-26", changeFrequency: "monthly", priority: 1 },
    { url: "https://cupraflow.dev/changelog/", changeFrequency: "weekly", priority: 0.5 },
  ];
}
