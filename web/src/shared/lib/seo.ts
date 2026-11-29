import type { Metadata } from "next"
import { siteConfig } from "@/shared/config/site"

type PageSeoInput = {
  title: string
  description: string
  /** Path starting with / or empty for home */
  path?: string
  image?: string
  keywords?: readonly string[]
}

const defaultOgImage = "/images/socios.webp"

export function buildPageMetadata({
  title,
  description,
  path = "",
  image = defaultOgImage,
  keywords,
}: PageSeoInput): Metadata {
  const url = `${siteConfig.siteUrl}${path}`
  const ogImage = image.startsWith("http")
    ? image
    : `${siteConfig.siteUrl}${image}`

  return {
    title: { absolute: title },
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: {
      canonical: url,
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "es_CO",
      siteName: siteConfig.longName,
      title,
      description,
      url,
      images: [
        {
          url: ogImage,
          alt: `${siteConfig.longName} en Palmira`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  }
}
