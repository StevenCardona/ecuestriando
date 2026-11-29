import type { Metadata } from "next"
import { EventsPage } from "@/features/events/app/events-page"
import { eventsContent } from "@/features/events/data/content"
import { buildPageMetadata } from "@/shared/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: eventsContent.seo.title,
  description: eventsContent.seo.description,
  path: "/events",
  keywords: [
    "eventos ecuestres Palmira",
    "cabalgatas Palmira",
    "Ecuestriando eventos",
  ],
})

export default function Page() {
  return <EventsPage />
}
