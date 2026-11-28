import type { Metadata } from "next"
import { Inter, Montserrat, Playfair_Display } from "next/font/google"
import { AppProviders } from "@/shared/lib/providers"
import { FullPageLoader } from "@/shared/components/page-loader"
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
  icons: {
    icon: [{ url: "/images/logo.ico", type: "image/x-icon" }],
    shortcut: "/images/logo.ico",
    apple: "/images/logo.ico",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.name,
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
          <FullPageLoader />
          {children}
        </AppProviders>
      </body>
    </html>
  )
}
