import {
  PageHero,
  QuickLinksStrip,
  MediaGallery,
  StatsBand,
  ProgramGrid,
  FaqList,
} from "@/shared/components/sections"
import { homeContent } from "@/features/home/data/content"

export function HomePage() {
  const { hero, quickLinks, gallery, stats, programs, faq } = homeContent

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
      <StatsBand title={stats.title} items={stats.items} />
      <ProgramGrid
        variant="overlay"
        eyebrow={programs.eyebrow}
        title={programs.title}
        support={programs.support}
        items={programs.items}
      />
      <FaqList title={faq.title} items={faq.items} />
    </>
  )
}
