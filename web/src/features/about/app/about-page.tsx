import dynamic from "next/dynamic"
import {
  PageHero,
  EditorialSplit,
  PillarMoments,
} from "@/shared/components/sections"
import { aboutContent } from "@/features/about/data/content"

const AvalesStrip = dynamic(
  () =>
    import("@/shared/components/sections/avales-strip").then(
      (m) => m.AvalesStrip
    ),
  {
    loading: () => (
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-12" aria-hidden>
        <div className="h-24 animate-pulse rounded-xl bg-peach/70" />
      </div>
    ),
  }
)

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

export function AboutPage() {
  const { hero, whoWeAre, family, avales, reviews } = aboutContent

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

      <EditorialSplit
        variant="side"
        imagePosition="left"
        eyebrow={whoWeAre.eyebrow}
        headline={whoWeAre.headline}
        body={whoWeAre.body}
        bullets={whoWeAre.bullets}
        image={whoWeAre.image}
      />

      <PillarMoments
        title={family.title}
        support={family.support}
        images={family.images}
        items={family.pillars}
      />

      <AvalesStrip
        title={avales.title}
        support={avales.support}
        items={avales.items}
        stats={avales.stats}
      />

      <ReviewList
        variant="marquee"
        tone="peach"
        title={reviews.title}
        support={reviews.support}
        items={reviews.items}
        showGoogleBadge={reviews.showGoogleBadge}
      />
    </>
  )
}
