import type { Metadata } from "next"
import { EquinotherapyPage } from "@/features/equinotherapy/app/equinotherapy-page"
import { equinotherapyContent } from "@/features/equinotherapy/data/content"

export const metadata: Metadata = {
  title: { absolute: equinotherapyContent.seo.title },
  description: equinotherapyContent.seo.description,
}

export default function Page() {
  return <EquinotherapyPage />
}
