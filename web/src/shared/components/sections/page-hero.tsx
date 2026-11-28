import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/shared/components/ui/button"
import { WhatsAppIcon } from "@/shared/components/brand-icons/whatsapp-icon"
import { cn } from "@/shared/lib/utils"

type Cta = {
  label: string
  href: string
  external?: boolean
}

type Badge = {
  src: string
  alt: string
  /** Optional width hint in Tailwind (e.g. w-28 vs w-44) */
  widthClassName?: string
}

type PageHeroProps = {
  variant?: "full" | "compact"
  title: string
  support: string
  primaryCta: Cta
  secondaryCta?: Cta
  image: { src: string; alt: string }
  badges?: readonly Badge[]
}

export function PageHero({
  variant = "full",
  title,
  support,
  primaryCta,
  secondaryCta,
  image,
  badges,
}: PageHeroProps) {
  const minHeight =
    variant === "full" ? "min-h-[78vh] lg:min-h-[72vh]" : "min-h-[48vh]"

  return (
    <section className={cn("relative isolate overflow-hidden", minHeight)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/55 to-secondary/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent" />

      <div className="relative mx-auto flex max-w-7xl flex-col justify-end px-5 pb-16 pt-28 text-center lg:justify-center lg:px-12 lg:pb-24 lg:pt-32 lg:text-left">
        {badges?.length ? (
          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {badges.map((badge) => (
              <div
                key={badge.src}
                className={cn(
                  "relative h-10 overflow-hidden rounded-md bg-white px-2 py-1 shadow-sm sm:h-11",
                  badge.widthClassName ?? "w-28 sm:w-32"
                )}
              >
                <Image
                  src={badge.src}
                  alt={badge.alt}
                  fill
                  className="object-contain p-1"
                  sizes="160px"
                />
              </div>
            ))}
          </div>
        ) : null}
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight text-cream md:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base text-cream/90 md:text-lg">
          {support}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
          {primaryCta.external ? (
            <a
              href={primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              <WhatsAppIcon className="size-4" />
              {primaryCta.label}
              <ArrowRight />
            </a>
          ) : (
            <Link
              href={primaryCta.href}
              className={cn(buttonVariants({ size: "lg" }))}
            >
              {primaryCta.label}
              <ArrowRight />
            </Link>
          )}
          {secondaryCta ? (
            <Link
              href={secondaryCta.href}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-cream text-cream hover:bg-cream/10"
              )}
            >
              {secondaryCta.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}
