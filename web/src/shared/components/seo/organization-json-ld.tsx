import { siteConfig } from "@/shared/config/site"

/** Site-wide Organization + LocalBusiness + WebSite JSON-LD. */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: siteConfig.longName,
        description: siteConfig.description,
        inLanguage: "es-CO",
        publisher: { "@id": `${siteConfig.siteUrl}/#organization` },
      },
      {
        "@type": ["SportsActivityLocation", "LocalBusiness"],
        "@id": `${siteConfig.siteUrl}/#organization`,
        name: siteConfig.longName,
        alternateName: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.siteUrl,
        telephone: `+${siteConfig.phoneE164}`,
        email: siteConfig.email,
        image: `${siteConfig.siteUrl}/images/socios.webp`,
        logo: `${siteConfig.siteUrl}/images/logo.jpg`,
        slogan: siteConfig.slogan,
        address: {
          "@type": "PostalAddress",
          streetAddress: "km 1 vía a Pradera",
          addressLocality: "Palmira",
          addressRegion: "Valle del Cauca",
          addressCountry: "CO",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 3.518271,
          longitude: -76.278169,
        },
        areaServed: {
          "@type": "City",
          name: "Palmira",
        },
        sameAs: [siteConfig.socials.instagram, siteConfig.socials.tiktok],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: `+${siteConfig.phoneE164}`,
            contactType: "customer service",
            availableLanguage: ["Spanish"],
          },
        ],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
