import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/shared/components/ui/button"
import { WhatsAppCta } from "@/shared/components/whatsapp-cta"
import { cn } from "@/shared/lib/utils"

type CtaBandProps = {
  headline: string
  support?: string
  cta: {
    label: string
    href: string
    external?: boolean
    /** Prefills WhatsApp when CTA is external */
    message?: string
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
          <WhatsAppCta
            size="lg"
            label={cta.label}
            message={cta.message}
            showArrow
            className="mt-8"
          />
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
