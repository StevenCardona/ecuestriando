import { HeartHandshake, MessageCircle, Users } from "lucide-react"
import {
  PageHero,
  EditorialSplit,
  InfoFacts,
  MediaGallery,
  ReviewList,
  FaqList,
} from "@/shared/components/sections"
import { equinotherapyContent } from "@/features/equinotherapy/data/content"

const forWhomIcons = {
  users: Users,
  heart: HeartHandshake,
  message: MessageCircle,
} as const

export function EquinotherapyPage() {
  const { hero, editorial, forWhom, gallery, reviews, faq } =
    equinotherapyContent

  return (
    <>
      <PageHero
        variant="full"
        eyebrow={hero.eyebrow}
        title={hero.title}
        support={hero.support}
        highlights={hero.highlights}
        primaryCta={hero.primaryCta}
        image={hero.image}
      />

      <EditorialSplit
        variant="gallery"
        eyebrow={editorial.eyebrow}
        headline={editorial.headline}
        body={editorial.body}
        pulses={editorial.pulses}
        cta={editorial.cta}
        images={editorial.images}
      />

      <InfoFacts
        tone="peach"
        compact
        title={forWhom.title}
        support={forWhom.support}
        items={forWhom.items.map((item) => ({
          label: item.label,
          value: item.value,
          icon: forWhomIcons[item.icon],
        }))}
      />

      <MediaGallery
        variant="grid"
        tone="cream"
        title={gallery.title}
        support={gallery.support}
        items={gallery.items}
      />

      <ReviewList
        variant="marquee"
        tone="peach"
        title={reviews.title}
        support={reviews.support}
        items={reviews.items}
        video={reviews.video}
        showGoogleBadge={reviews.showGoogleBadge}
      />

      <FaqList
        tone="cream"
        title={faq.title}
        items={faq.items}
        defaultOpenIndex={0}
      />
    </>
  )
}
