export const siteConfig = {
  name: "Ecuestriando",
  longName: "Club Deportivo Ecuestriando",
  slogan: "Transformando vidas",
  description:
    "Club Deportivo Ecuestriando en Palmira, Valle del Cauca. Escuela de chalanería, caballo de paso, equinoterapia y más. Agenda tu clase por WhatsApp.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "es-CO",
  phoneDisplay: "322 952 2069",
  phoneE164: "573229522069",
  email: "Ecuestriando@gmail.com",
  address: "km 1 vía a Pradera, Palmira, Valle del Cauca",
  socials: {
    instagram: "https://www.instagram.com/club_ecuestriando/?hl=es-la",
    tiktok: "https://www.tiktok.com/@ecuestriando",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.2986298044393!2d-76.2781691250274!3d3.5182709964560384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3a05e303f6409f%3A0x9f86c74eb236cfb8!2sClub%20Ecuestriando!5e0!3m2!1ses!2sco!4v1795882900745!5m2!1ses!2sco",
  whatsappMessage:
    "Hola Ecuestriando, me gustaría agendar una clase / conocer los programas.",
} as const

export type NavItem = {
  label: string
  href: string
}

export const navItems: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Escuela", href: "/school" },
  { label: "Equinoterapia", href: "/equinotherapy" },
  { label: "Nosotros", href: "/about" },
  { label: "Eventos", href: "/events" },
  { label: "Contacto", href: "/contact" },
]

export function getWhatsAppUrl(message: string = siteConfig.whatsappMessage) {
  const text = encodeURIComponent(message)
  return `https://wa.me/${siteConfig.phoneE164}?text=${text}`
}
