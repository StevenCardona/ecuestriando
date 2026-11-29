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
        secondaryCta={hero.secondaryCta}
        image={hero.image}
      />

      <ContactChannels
        title={channels.title}
        helpCopy={channels.helpCopy}
        hoursNote={channels.hoursNote}
        whatsappMessage={channels.whatsappMessage}
      />

      <FaqList title={faq.title} items={faq.items} defaultOpenIndex={0} />
    </>
  )
}
