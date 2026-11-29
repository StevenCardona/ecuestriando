import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { BrandLockup } from "@/features/layout/components/brand-lockup"
import { SocialLinks } from "@/shared/components/social-links"
import { navItems, siteConfig } from "@/shared/config/site"

export function Footer() {
  return (
    <footer className="bg-secondary text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-12">
        <div className="flex flex-col gap-4">
          <BrandLockup inverted showSlogan />
          <p className="max-w-sm text-sm text-cream/80">
            Escuela y club ecuestre en Palmira. Educación, conexión y bienestar
            con caballos.
          </p>
        </div>

        <div>
          <h2 className="font-ui text-sm font-bold tracking-wide uppercase">
            Menú
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-cream/85 transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-ui text-sm font-bold tracking-wide uppercase">
            Contacto
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-cream/85">
            <li className="inline-flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>{siteConfig.address}</span>
            </li>
            <li>
              <a
                href={`tel:+${siteConfig.phoneE164}`}
                className="inline-flex items-start gap-2 transition-colors hover:text-primary"
              >
                <Phone className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-start gap-2 transition-colors hover:text-primary"
              >
                <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
                <span>{siteConfig.email}</span>
              </a>
            </li>
          </ul>

          <h2 className="mt-6 font-ui text-sm font-bold tracking-wide uppercase">
            Redes
          </h2>
          <SocialLinks
            variant="text"
            className="mt-4 flex-col items-start gap-2"
          />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <p>
            © 2026 {siteConfig.longName}. Todos los derechos reservados.
          </p>
          <p>{siteConfig.slogan}</p>
        </div>
      </div>
    </footer>
  )
}
