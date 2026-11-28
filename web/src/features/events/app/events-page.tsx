import { EventList, PageHero } from "@/shared/components/sections"
import { eventsContent } from "@/features/events/data/content"

export function EventsPage() {
  const { hero, list } = eventsContent

  return (
    <>
      <PageHero
        variant="full"
        eyebrow={hero.eyebrow}
        title={hero.title}
        support={hero.support}
        highlights={hero.highlights}
        image={hero.image}
      />

      <EventList
        title={list.title}
        support={list.support}
        events={list.events}
      />
    </>
  )
}
