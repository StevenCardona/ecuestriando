import {
  PageHero,
  EditorialSplit,
  PillarMoments,
  AvalesStrip,
  ReviewList,
} from "@/shared/components/sections"
import { aboutContent } from "@/features/about/data/content"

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
