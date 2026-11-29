import type { Metadata } from "next"
import { HomePage } from "@/features/home/app/home-page"
import { homeContent } from "@/features/home/data/content"
import { buildPageMetadata } from "@/shared/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: homeContent.seo.title,
  description: homeContent.seo.description,
  path: "",
  keywords: [
    "Ecuestriando Palmira",
    "escuela de chalanería",
    "caballo de paso",
    "equinoterapia Palmira",
    "Club Deportivo Ecuestriando",
  ],
})

export default function Page() {
  return <HomePage />
}
