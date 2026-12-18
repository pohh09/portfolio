import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const caseStudyEntries: MetadataRoute.Sitemap = projects
    .filter((project) => Boolean(project.caseStudy))
    .map((project) => ({
      url: `${SITE_URL}/projects/${project.slug || project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...caseStudyEntries,
  ];
}
