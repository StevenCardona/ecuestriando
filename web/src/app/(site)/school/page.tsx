import type { Metadata } from "next"
import { SchoolPage } from "@/features/school/app/school-page"
import { schoolContent } from "@/features/school/data/content"
import { buildPageMetadata } from "@/shared/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: schoolContent.seo.title,
  description: schoolContent.seo.description,
  path: "/school",
  keywords: [
    "escuela de chalanería Palmira",
    "caballo de paso",
    "método Lupe",
    "clases de equitación Palmira",
    "Fedequinas",
  ],
})

export default function Page() {
  return <SchoolPage />
}
