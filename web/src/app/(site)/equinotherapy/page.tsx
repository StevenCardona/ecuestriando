import type { Metadata } from "next"
import { EquinotherapyPage } from "@/features/equinotherapy/app/equinotherapy-page"
import { equinotherapyContent } from "@/features/equinotherapy/data/content"
import { buildPageMetadata } from "@/shared/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: equinotherapyContent.seo.title,
  description: equinotherapyContent.seo.description,
  path: "/equinotherapy",
  keywords: [
    "equinoterapia Palmira",
    "terapia asistida con caballos",
    "Ecuestriando",
    "bienestar con caballos",
  ],
})

export default function Page() {
  return <EquinotherapyPage />
}
