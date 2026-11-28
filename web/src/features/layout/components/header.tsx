"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import { useState } from "react"
import { BrandLockup } from "@/features/layout/components/brand-lockup"
import { buttonVariants } from "@/shared/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/shared/components/ui/sheet"
import { WhatsAppIcon } from "@/shared/components/brand-icons/whatsapp-icon"
import { getWhatsAppUrl, navItems } from "@/shared/config/site"
import { cn } from "@/shared/lib/utils"

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-cream/95 shadow-[var(--shadow-chrome)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-12">
        <BrandLockup />

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Principal"
        >
          {navItems.map((item) => {
            const active = isActivePath(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 font-ui text-sm font-semibold transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-secondary hover:bg-peach hover:text-secondary"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), "hidden sm:inline-flex")}
          >
            <WhatsAppIcon className="size-4" />
            Agenda tu clase
          </a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "outline", size: "icon" }),
                "lg:hidden"
              )}
              aria-label="Abrir menú"
            >
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="bg-cream px-4">
              <SheetHeader>
                <SheetTitle className="font-ui text-left">Menú</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1" aria-label="Móvil">
                {navItems.map((item) => {
                  const active = isActivePath(pathname, item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "min-h-11 rounded-full px-4 py-3 font-ui text-base font-semibold",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-secondary hover:bg-peach"
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
              <div className="mt-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants(), "w-full")}
                >
                  <WhatsAppIcon className="size-4" />
                  Agenda tu clase
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
