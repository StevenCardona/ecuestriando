import type { MetadataRoute } from "next"
import { siteConfig } from "@/shared/config/site"

const priorities: Record<string, number> = {
  "": 1,
  "/school": 0.9,
  "/equinotherapy": 0.9,
  "/about": 0.7,
  "/events": 0.7,
  "/contact": 0.7,
}

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = Object.keys(priorities)

  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: priorities[route] ?? 0.7,
  }))
}
