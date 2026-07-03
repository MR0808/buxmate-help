import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/env";
import { source } from "@/lib/source";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return source.getPages().map((page) => ({
    url: `${siteUrl}${page.url}`,
    lastModified,
    changeFrequency: page.url === "/" ? "weekly" : "monthly",
    priority: page.url === "/" ? 1 : 0.7,
  }));
}
