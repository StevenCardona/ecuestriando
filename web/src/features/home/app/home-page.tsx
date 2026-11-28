import {
  PageHero,
  QuickLinksStrip,
  MediaGallery,
  StatsBand,
  ProgramGrid,
  ReviewList,
  FaqList,
} from "@/shared/components/sections"
import { homeContent } from "@/features/home/data/content"

export function HomePage() {
  const { hero, quickLinks, gallery, stats, programs, reviews, faq } =
    homeContent

  return (
    <>
      <PageHero
        variant="full"
        title={hero.title}
        support={hero.support}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        image={hero.image}
        badges={hero.badges}
      />
      <QuickLinksStrip items={quickLinks} />
      <MediaGallery
        variant="featured"
        title={gallery.title}
        support={gallery.support}
        items={gallery.items}
      />
      <StatsBand
        eyebrow={stats.eyebrow}
        title={stats.title}
        support={stats.support}
        items={stats.items}
      />
      <ProgramGrid
        variant="overlay"
        eyebrow={programs.eyebrow}
        title={programs.title}
        support={programs.support}
        items={programs.items}
      />
      <ReviewList
        variant="marquee"
        title={reviews.title}
        support={reviews.support}
        items={reviews.items}
        video={reviews.video}
        showGoogleBadge={reviews.showGoogleBadge}
      />
      <FaqList title={faq.title} items={faq.items} />
    </>
  )
}
