import type { MetadataRoute } from "next"
import { siteConfig } from "@/shared/config/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/school",
    "/equinotherapy",
    "/about",
    "/events",
    "/contact",
  ]

  return routes.map((route) => ({
    url: `${siteConfig.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }))
}
