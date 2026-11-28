import {
  PageHero,
  GoogleRatingBadge,
  ClassSession,
  MediaGallery,
  ProgramGrid,
  ReviewList,
  PricingCards,
  FaqList,
} from "@/shared/components/sections"
import { schoolContent } from "@/features/school/data/content"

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
            En Ecuestriando enseñamos equitación en caballo de paso con el
            método Lupe, con el que forman campeones en esta modalidad. Un
            equipo multidisciplinario acompaña el proceso deportivo de{" "}
            <strong className="font-semibold text-secondary">
              niños, jóvenes y adultos
            </strong>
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
