import type { Metadata } from "next"
import { HomePage } from "@/features/home/app/home-page"
import { homeContent } from "@/features/home/data/content"

export const metadata: Metadata = {
  title: { absolute: homeContent.seo.title },
  description: homeContent.seo.description,
}

export default function Page() {
  return <HomePage />
}
