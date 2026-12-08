import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...["", "/privacy.html", "/terms.html", "/delete-data.html", "/support.html"].map((path) => ({
      url: `${site.url}/geostamp${path}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: path === "" ? 0.6 : 0.3,
    })),
    ...getAllProjects().map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
