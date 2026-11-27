import type { MetadataRoute } from "next";

import { getAllProjectSlugs, getProjectPath } from "@/lib/projects";
import { pageUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticPaths = [
    "",
    "/o-nama",
    "/projekti",
    "/kontakt",
    "/polisa-privatnosti",
    "/uslovi-koriscenja",
  ];

  const staticEntries = staticPaths.map((path) => ({
    url: pageUrl(path),
    lastModified,
    changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
    priority: path === "" ? 1 : 0.7,
  }));

  const projectEntries = getAllProjectSlugs().map((slug) => ({
    url: pageUrl(getProjectPath(slug)),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...projectEntries];
}
