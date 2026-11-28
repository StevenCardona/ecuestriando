import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/shared/components/ui/button"
import { WhatsAppIcon } from "@/shared/components/brand-icons/whatsapp-icon"
import { cn } from "@/shared/lib/utils"

type PricingPlan = {
  label: string
  classes: string
  price: string
  featured?: boolean
}

type PricingCardsProps = {
  id?: string
  title: string
  support?: string
  plans: readonly PricingPlan[]
  enrollment: {
    title: string
    price: string
    includes: string
  }
  cta: {
    label: string
    href: string
    external?: boolean
  }
}

export function PricingCards({
  id = "tarifas",
  title,
  support,
  plans,
  enrollment,
  cta,
}: PricingCardsProps) {
  return (
    <section id={id} className="scroll-mt-24 bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
          {title}
        </h2>
        {support ? (
          <p className="mt-3 text-center text-muted-foreground lg:text-left">
            {support}
          </p>
        ) : null}

        <div className="mt-10 grid gap-4 md:grid-cols-3 md:items-stretch">
          {plans.map((plan) => (
            <article
              key={plan.label}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-card p-6 shadow-[var(--shadow-card)] lg:p-8",
                plan.featured
                  ? "border-primary ring-2 ring-primary/25 md:-translate-y-1"
                  : "border-border/70"
              )}
            >
              {plan.featured ? (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 font-ui text-[11px] font-bold tracking-wide text-primary-foreground uppercase">
                  Más elegido
                </span>
              ) : null}
              <h3 className="font-ui text-lg font-semibold text-secondary">
                {plan.label}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.classes}</p>
              <p className="mt-8 font-display text-3xl font-bold text-secondary lg:text-4xl">
                {plan.price}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">Mensual · COP</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-4 rounded-2xl border border-secondary/10 bg-secondary p-6 text-cream lg:grid-cols-[1fr_auto] lg:items-center lg:p-8">
          <div>
            <p className="font-ui text-xs font-bold tracking-[0.1em] text-primary uppercase">
              {enrollment.title}
            </p>
            <p className="mt-2 font-display text-2xl font-bold lg:text-3xl">
              {enrollment.price}
            </p>
            <p className="mt-2 max-w-2xl text-sm text-cream/80">
              {enrollment.includes}
            </p>
          </div>
          {cta.external ? (
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "w-full lg:w-auto")}
            >
              <WhatsAppIcon className="size-4" />
              {cta.label}
              <ArrowRight />
            </a>
          ) : (
            <Link
              href={cta.href}
              className={cn(buttonVariants({ size: "lg" }), "w-full lg:w-auto")}
            >
              {cta.label}
              <ArrowRight />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
