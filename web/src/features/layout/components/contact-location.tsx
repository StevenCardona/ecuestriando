import Image from "next/image"
import { Mail, MapPin, Phone } from "lucide-react"
import { SocialLinks } from "@/shared/components/social-links"
import { WhatsAppCta } from "@/shared/components/whatsapp-cta"
import { siteConfig } from "@/shared/config/site"

export function ContactLocation() {
  return (
    <section id="ubicacion" className="relative isolate scroll-mt-24 overflow-hidden">
      <Image
        src="/images/socios.webp"
        alt=""
        fill
        className="object-cover"
        sizes="(max-width: 1280px) 100vw, 1280px"
        quality={60}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/88 to-secondary/65" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-2 lg:items-center lg:px-12 lg:py-20">
        <div className="text-center lg:text-left">
          <p className="font-ui text-xs font-bold tracking-[0.12em] text-primary uppercase">
            Contáctanos
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-cream md:text-5xl">
            Encuéntranos
          </h2>
          <p className="mt-4 text-cream/90">
            Estamos en Palmira para resolver tus dudas, agendar clases o
            contarte más sobre nuestros programas.
          </p>

          <ul className="mt-8 flex flex-col gap-4 text-left text-cream">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <a
                href={`tel:+${siteConfig.phoneE164}`}
                className="font-ui text-sm font-semibold hover:text-primary"
              >
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-ui text-sm font-semibold hover:text-primary"
              >
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <span className="text-sm">{siteConfig.address}</span>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
            <WhatsAppCta
              size="lg"
              label="Chatea con nosotros"
              message="Hola Ecuestriando, tengo una consulta."
              className="w-full sm:w-auto"
            />
            <SocialLinks
              variant="icon"
              className="hidden sm:flex"
            />
            <SocialLinks
              variant="button"
              className="flex w-full flex-col sm:hidden"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-cream/20 bg-cream/10 shadow-[var(--shadow-chrome)]">
          <iframe
            title="Ubicación Club Ecuestriando"
            src={siteConfig.mapEmbedUrl}
            className="aspect-[4/3] w-full border-0 lg:aspect-[16/11]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
