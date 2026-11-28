"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

export function PageLoader() {
  return (
    <div
      className="flex size-full flex-col items-center justify-center gap-5"
      aria-live="polite"
      aria-busy="true"
    >
      <div className="relative size-20 overflow-hidden rounded-full bg-cream shadow-[var(--shadow-card)] sm:size-24">
        <Image
          src="/images/logo.jpg"
          alt="Ecuestriando"
          fill
          className="object-cover"
          sizes="96px"
          priority
        />
      </div>
      <div
        className="size-9 animate-spin rounded-full border-[3px] border-peach border-t-primary"
        aria-hidden
      />
      <p className="font-ui text-sm font-semibold tracking-wide text-secondary">
        Cargando…
      </p>
      <span className="sr-only">Cargando página</span>
    </div>
  )
}

export function FullPageLoader() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    setVisible(true)
    const timeout = window.setTimeout(() => setVisible(false), 550)
    return () => window.clearTimeout(timeout)
  }, [pathname])

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-cream"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <PageLoader />
    </div>
  )
}
