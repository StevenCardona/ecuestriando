import {
  PageHero,
  ContactChannels,
  FaqList,
} from "@/shared/components/sections"
import { FaqJsonLd } from "@/shared/components/seo/faq-json-ld"
import { contactContent } from "@/features/contact/data/content"

export function ContactPage() {
  const { hero, channels, faq } = contactContent

  return (
    <>
      <FaqJsonLd items={faq.items} />
      <PageHero
        variant="compact"
        eyebrow={hero.eyebrow}
        title={hero.title}
        support={hero.support}
        primaryCta={hero.primaryCta}
        image={hero.image}
      />

      <ContactChannels title={channels.title} />

      <FaqList title={faq.title} items={faq.items} defaultOpenIndex={0} />
    </>
  )
}
