import type { Metadata } from "next"
import { AboutPage } from "@/features/about/app/about-page"
import { aboutContent } from "@/features/about/data/content"

export const metadata: Metadata = {
  title: { absolute: aboutContent.seo.title },
  description: aboutContent.seo.description,
}

export default function Page() {
  return <AboutPage />
}
