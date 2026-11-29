import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { buttonVariants } from "@/shared/components/ui/button"
import { SectionEyebrow } from "@/shared/components/ui/section-eyebrow"
import { WhatsAppCta } from "@/shared/components/whatsapp-cta"
import { cn } from "@/shared/lib/utils"

type Cta = {
  label: string
  href: string
  external?: boolean
  /** Prefills WhatsApp when primary CTA is external */
  message?: string
}

type Badge = {
  src: string
  alt: string
  /** When set, image is treated as mark-only and label renders as real text */
  label?: string
}

type PageHeroProps = {
  variant?: "full" | "compact"
  title: string
  support: string
  /** Short one-line facts under the support copy */
  highlights?: readonly string[]
  primaryCta?: Cta
  secondaryCta?: Cta
  image: { src: string; alt: string }
  badges?: readonly Badge[]
  eyebrow?: string
  ratingBadge?: ReactNode
}

export function PageHero({
  variant = "full",
  title,
  support,
  highlights,
  primaryCta,
  secondaryCta,
  image,
  badges,
  eyebrow,
  ratingBadge,
}: PageHeroProps) {
  const minHeight =
    variant === "full" ? "min-h-[28rem] lg:min-h-[32rem]" : "min-h-[24rem]"

  return (
    <section className={cn("relative isolate overflow-hidden", minHeight)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        quality={80}
        className="object-cover"
        sizes="(max-width: 1280px) 100vw, 1280px"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/97 via-secondary/78 to-secondary/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/20 to-transparent" />

      <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-5 py-16 text-left lg:px-12 lg:py-20">
        {ratingBadge ? (
          <div className="flex justify-start">{ratingBadge}</div>
        ) : null}

        {badges?.length ? (
          <div
            className={cn(
              "flex flex-wrap items-center justify-start gap-2 sm:gap-3",
              ratingBadge ? "mt-4" : null
            )}
          >
            {badges.map((badge) =>
              badge.label ? (
                <div
                  key={badge.src}
                  className="inline-flex h-7 items-center gap-1 rounded-md bg-white px-1.5 shadow-sm sm:h-9 sm:gap-1.5 sm:px-2"
                >
                  <span className="relative size-5 shrink-0 overflow-hidden sm:size-7">
                    <Image
                      src={badge.src}
                      alt=""
                      fill
                      className="object-cover object-top"
                      sizes="28px"
                    />
                  </span>
                  <span className="font-ui text-[9px] font-bold tracking-wide text-secondary uppercase sm:text-xs">
                    {badge.label}
                  </span>
                </div>
              ) : (
                <div
                  key={badge.src}
                  className="inline-flex h-7 items-center rounded-md bg-white px-1.5 shadow-sm sm:h-9"
                >
                  <Image
                    src={badge.src}
                    alt={badge.alt}
                    width={160}
                    height={36}
                    className="h-full w-auto object-contain"
                    sizes="160px"
                  />
                </div>
              )
            )}
          </div>
        ) : null}

        {eyebrow ? (
          <SectionEyebrow
            className={cn(
              "justify-start",
              ratingBadge || badges?.length ? "mt-4" : null
            )}
          >
            {eyebrow}
          </SectionEyebrow>
        ) : null}

        <h1
          className={cn(
            "max-w-4xl font-display text-4xl font-bold leading-[1.1] text-cream md:text-5xl lg:max-w-5xl lg:text-5xl xl:text-6xl",
            eyebrow || ratingBadge || badges?.length ? "mt-3" : "mt-0",
            !eyebrow && (ratingBadge || badges?.length) ? "mt-4" : null
          )}
        >
          {title}
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-relaxed text-cream/95 md:text-lg lg:max-w-4xl lg:text-xl">
          {support}
        </p>
        {highlights?.length ? (
          <ul className="mt-5 flex max-w-3xl flex-col gap-2 text-left lg:max-w-4xl">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-cream/90 md:text-base"
              >
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {primaryCta || secondaryCta ? (
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
            {primaryCta ? (
              primaryCta.external ? (
                <WhatsAppCta
                  size="lg"
                  label={primaryCta.label}
                  message={primaryCta.message}
                  showArrow
                />
              ) : (
                <Link
                  href={primaryCta.href}
                  className={cn(
                    buttonVariants({ size: "default" }),
                    "min-h-10 px-5 text-sm md:min-h-12 md:px-8 md:text-base"
                  )}
                >
                  {primaryCta.label}
                </Link>
              )
            ) : null}
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className={cn(
                  buttonVariants({ size: "default" }),
                  "min-h-10 bg-cream px-5 text-sm text-secondary hover:bg-white md:min-h-12 md:px-8 md:text-base"
                )}
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  )
}
