import type { Metadata } from "next"
import { AboutPage } from "@/features/about/app/about-page"
import { aboutContent } from "@/features/about/data/content"
import { buildPageMetadata } from "@/shared/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: aboutContent.seo.title,
  description: aboutContent.seo.description,
  path: "/about",
  keywords: [
    "Club Deportivo Ecuestriando",
    "Nosotros Ecuestriando Palmira",
    "Fedequinas Asdeoccidente",
    "escuela ecuestre Palmira",
  ],
})

export default function Page() {
  return <AboutPage />
}
