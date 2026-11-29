import { Mail, MapPin, Phone } from "lucide-react"
import { SocialLinks } from "@/shared/components/social-links"
import { WhatsAppCta } from "@/shared/components/whatsapp-cta"
import { siteConfig } from "@/shared/config/site"

type ContactChannelsProps = {
  title?: string
  helpCopy: string
  hoursNote?: string
  whatsappMessage?: string
}

export function ContactChannels({
  title = "Canales",
  helpCopy,
  hoursNote,
  whatsappMessage,
}: ContactChannelsProps) {
  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-12">
        <div className="text-center lg:text-left">
          <h2 className="font-display text-3xl font-bold text-secondary lg:text-4xl">
            {title}
          </h2>
          <ul className="mt-8 space-y-4 text-left">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="font-ui text-sm font-semibold text-secondary">
                  WhatsApp / Teléfono
                </p>
                <a
                  href={`tel:+${siteConfig.phoneE164}`}
                  className="mt-1 block text-muted-foreground hover:text-primary"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="font-ui text-sm font-semibold text-secondary">
                  Correo
                </p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-1 block text-muted-foreground hover:text-primary"
                >
                  {siteConfig.email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="font-ui text-sm font-semibold text-secondary">
                  Dirección
                </p>
                <p className="mt-1 text-muted-foreground">{siteConfig.address}</p>
              </div>
            </li>
          </ul>

          {hoursNote ? (
            <p className="mt-6 text-sm text-muted-foreground">{hoursNote}</p>
          ) : null}

          <div className="mt-8 flex justify-center lg:justify-start">
            <WhatsAppCta
              size="lg"
              label="Escribir por WhatsApp"
              message={whatsappMessage}
              showArrow
            />
          </div>

          <div className="mt-8">
            <p className="font-ui text-sm font-semibold text-secondary">
              Redes
            </p>
            <SocialLinks
              variant="text"
              className="mt-3 justify-center gap-4 lg:justify-start [&_a]:text-secondary [&_a]:hover:text-primary"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-border/70 bg-card p-6 text-left shadow-[var(--shadow-card)] lg:p-8">
          <h3 className="font-ui text-base font-semibold text-secondary">
            Qué escribir
          </h3>
          <p className="mt-3 text-muted-foreground">{helpCopy}</p>
        </div>
      </div>
    </section>
  )
}
