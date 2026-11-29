import { Mail, MapPin, Phone } from "lucide-react"
import { SocialLinks } from "@/shared/components/social-links"
import { siteConfig } from "@/shared/config/site"

type ContactChannelsProps = {
  title?: string
}

export function ContactChannels({ title = "Canales" }: ContactChannelsProps) {
  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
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
      </div>
    </section>
  )
}
