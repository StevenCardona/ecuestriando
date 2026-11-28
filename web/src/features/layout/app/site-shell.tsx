import type { ReactNode } from "react"
import { Header } from "@/features/layout/components/header"
import { Footer } from "@/features/layout/components/footer"
import { ContactLocation } from "@/features/layout/components/contact-location"

type SiteShellProps = {
  children: ReactNode
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <div className="flex min-h-full flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <ContactLocation />
      <Footer />
    </div>
  )
}
