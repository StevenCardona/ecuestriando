import dynamic from "next/dynamic"
import { HeartHandshake, MessageCircle, Users } from "lucide-react"
import {
  PageHero,
  EditorialSplit,
  InfoFacts,
  MediaGallery,
  FaqList,
} from "@/shared/components/sections"
import { FaqJsonLd } from "@/shared/components/seo/faq-json-ld"
import { equinotherapyContent } from "@/features/equinotherapy/data/content"

const ReviewList = dynamic(
  () =>
    import("@/shared/components/sections/review-list").then(
      (m) => m.ReviewList
    ),
  {
    loading: () => (
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-12" aria-hidden>
        <div className="h-40 animate-pulse rounded-xl bg-peach/70" />
      </div>
    ),
  }
)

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
      <FaqJsonLd items={faq.items} />
      <PageHero
        variant="full"
        title={hero.title}
        support={hero.support}
        highlights={hero.highlights}
        primaryCta={hero.primaryCta}
        image={hero.image}
      />

      <EditorialSplit
        variant="gallery"
        imagePosition="right"
        eyebrow={editorial.eyebrow}
        headline={editorial.headline}
        body={editorial.body}
        pulses={editorial.pulses}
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
