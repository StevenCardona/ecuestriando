import type { Metadata } from "next"
import { EventsPage } from "@/features/events/app/events-page"
import { eventsContent } from "@/features/events/data/content"

export const metadata: Metadata = {
  title: { absolute: eventsContent.seo.title },
  description: eventsContent.seo.description,
}

export default function Page() {
  return <EventsPage />
}
