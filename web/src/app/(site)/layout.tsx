import type { ReactNode } from "react"
import { SiteShell } from "@/features/layout/app/site-shell"

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>
}
