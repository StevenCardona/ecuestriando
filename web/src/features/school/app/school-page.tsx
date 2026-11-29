import dynamic from "next/dynamic"
import {
  PageHero,
  GoogleRatingBadge,
  ClassSession,
  MediaGallery,
  PricingCards,
  FaqList,
} from "@/shared/components/sections"
import { FaqJsonLd } from "@/shared/components/seo/faq-json-ld"
import { schoolContent } from "@/features/school/data/content"

const ProgramGrid = dynamic(
  () =>
    import("@/shared/components/sections/program-grid").then(
      (m) => m.ProgramGrid
    ),
  {
    loading: () => (
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-12" aria-hidden>
        <div className="h-40 animate-pulse rounded-xl bg-peach/70" />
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

export function SchoolPage() {
  const {
    hero,
    classSession,
    gallery,
    horses,
    reviews,
    teachers,
    pricing,
    faq,
  } = schoolContent

  return (
    <>
      <FaqJsonLd items={faq.items} />
      <PageHero
        variant="full"
        title={hero.title}
        support={hero.support}
        primaryCta={hero.primaryCta}
        image={hero.image}
        ratingBadge={<GoogleRatingBadge />}
      />

      <ClassSession
        eyebrow={classSession.eyebrow}
        headline={classSession.headline}
        body={
          <>
            En Ecuestriando enseñamos{" "}
            <span className="font-semibold text-secondary">
              equitación en caballo de paso
            </span>{" "}
            con el{" "}
            <span className="underline decoration-primary/70 decoration-2 underline-offset-[3px]">
              método Lupe
            </span>
            , con el que forman campeones en esta modalidad. Un{" "}
            <span className="font-semibold text-secondary">
              equipo multidisciplinario
            </span>{" "}
            acompaña el proceso deportivo de{" "}
            <span className="font-semibold text-secondary">
              niños, jóvenes y adultos
            </span>
            .
          </>
        }
        facts={classSession.facts}
        image={classSession.image}
        topicsTitle={classSession.topicsTitle}
        topics={classSession.topics}
      />

      <MediaGallery
        variant="featured"
        title={gallery.title}
        support={gallery.support}
        items={gallery.items}
      />

      <ProgramGrid
        variant="overlay"
        eyebrow={horses.eyebrow}
        title={horses.title}
        support={horses.support}
        items={horses.items}
        hideCta
      />

      <ReviewList
        variant="marquee"
        title={reviews.title}
        support={reviews.support}
        items={reviews.items}
        video={reviews.video}
        showGoogleBadge={reviews.showGoogleBadge}
      />

      <ProgramGrid
        variant="overlay"
        eyebrow={teachers.eyebrow}
        title={teachers.title}
        support={teachers.support}
        items={teachers.items}
        hideCta
      />

      <PricingCards
        id="tarifas"
        title={pricing.title}
        support={pricing.support}
        plans={pricing.plans}
        enrollment={pricing.enrollment}
        cta={pricing.cta}
      />

      <FaqList title={faq.title} items={faq.items} />
    </>
  )
}
