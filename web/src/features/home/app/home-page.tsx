import dynamic from "next/dynamic"
import {
  PageHero,
  QuickLinksStrip,
  MediaGallery,
  FaqList,
} from "@/shared/components/sections"
import { FaqJsonLd } from "@/shared/components/seo/faq-json-ld"
import { homeContent } from "@/features/home/data/content"

const StatsBand = dynamic(
  () =>
    import("@/shared/components/sections/stats-band").then((m) => m.StatsBand),
  { loading: () => <SectionSkeleton /> }
)
const ProgramGrid = dynamic(
  () =>
    import("@/shared/components/sections/program-grid").then(
      (m) => m.ProgramGrid
    ),
  { loading: () => <SectionSkeleton /> }
)
const ReviewList = dynamic(
  () =>
    import("@/shared/components/sections/review-list").then(
      (m) => m.ReviewList
    ),
  { loading: () => <SectionSkeleton /> }
)

function SectionSkeleton() {
  return (
    <div
      className="mx-auto max-w-7xl px-5 py-14 lg:px-12"
      aria-hidden
    >
      <div className="h-8 w-48 animate-pulse rounded bg-peach" />
      <div className="mt-6 h-40 animate-pulse rounded-xl bg-peach/70" />
    </div>
  )
}

export function HomePage() {
  const { hero, quickLinks, gallery, stats, programs, reviews, faq } =
    homeContent

  return (
    <>
      <FaqJsonLd items={faq.items} />
      <PageHero
        variant="full"
        title={hero.title}
        support={hero.support}
        primaryCta={hero.primaryCta}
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
