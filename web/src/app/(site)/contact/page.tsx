import type { Metadata } from "next"
import { ContactPage } from "@/features/contact/app/contact-page"
import { contactContent } from "@/features/contact/data/content"
import { buildPageMetadata } from "@/shared/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: contactContent.seo.title,
  description: contactContent.seo.description,
  path: "/contact",
  keywords: [
    "contacto Ecuestriando",
    "WhatsApp Palmira",
    "escuela equitación Palmira",
    "agendar clase caballo",
  ],
})

export default function Page() {
  return <ContactPage />
}
