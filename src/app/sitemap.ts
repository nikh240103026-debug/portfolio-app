import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projects } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, priority: 1 },
    { url: `${base}/about`, lastModified: now },
    { url: `${base}/projects`, lastModified: now, priority: 0.9 },
    { url: `${base}/contact`, lastModified: now },
    ...projects.map((project) => ({ url: `${base}/projects/${project.slug}`, lastModified: now, priority: project.featured ? 0.8 : 0.6 })),
  ];
}
