import type { Metadata } from "next"
import { Inter, Montserrat, Playfair_Display } from "next/font/google"
import { AppProviders } from "@/shared/lib/providers"
import { OrganizationJsonLd } from "@/shared/components/seo/organization-json-ld"
import { siteConfig } from "@/shared/config/site"
import "./globals.css"

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
})

const montserrat = Montserrat({
  variable: "--font-ui",
  subsets: ["latin"],
  display: "swap",
})

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} · Escuela y club ecuestre en Palmira`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/images/logo.jpg", type: "image/jpeg", sizes: "48x48" }],
    shortcut: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: siteConfig.longName,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    description: siteConfig.description,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es-CO"
      className={`${playfair.variable} ${montserrat.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <AppProviders>
          <OrganizationJsonLd />
          {children}
        </AppProviders>
      </body>
    </html>
  )
}
