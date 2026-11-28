import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/shared/components/ui/button"
import { WhatsAppIcon } from "@/shared/components/brand-icons/whatsapp-icon"
import { cn } from "@/shared/lib/utils"

type CtaBandProps = {
  headline: string
  support?: string
  cta: {
    label: string
    href: string
    external?: boolean
  }
}

export function CtaBand({ headline, support, cta }: CtaBandProps) {
  return (
    <section className="bg-secondary py-14 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 text-center lg:items-start lg:px-12 lg:text-left">
        <h2 className="max-w-3xl font-display text-3xl font-bold text-cream lg:text-4xl">
          {headline}
        </h2>
        {support ? (
          <p className="mt-3 max-w-xl text-cream/80">{support}</p>
        ) : null}
        {cta.external ? (
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "mt-8")}
          >
            <WhatsAppIcon className="size-4" />
            {cta.label}
            <ArrowRight />
          </a>
        ) : (
          <Link
            href={cta.href}
            className={cn(buttonVariants({ size: "lg" }), "mt-8")}
          >
            {cta.label}
            <ArrowRight />
          </Link>
        )}
      </div>
    </section>
  )
}
