"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { buttonVariants } from "@/shared/components/ui/button"
import { SectionEyebrow } from "@/shared/components/ui/section-eyebrow"
import { cn } from "@/shared/lib/utils"

type ProgramItem = {
  id?: string
  title: string
  description: string
  href?: string
  image: { src: string; alt: string }
}

function isExternalHref(href: string) {
  return href.startsWith("http://") || href.startsWith("https://")
}

function ProgramLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

function OverlayCard({
  item,
  hideCta,
  className,
}: {
  item: ProgramItem
  hideCta: boolean
  className?: string
}) {
  const card = (
    <>
      <Image
        src={item.image.src}
        alt={item.image.alt}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
        sizes="(max-width: 1024px) 100vw, 25vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-ui text-lg font-semibold text-cream">{item.title}</h3>
        <p className="mt-1 line-clamp-3 text-sm text-cream/80">
          {item.description}
        </p>
        {!hideCta && item.href ? (
          <span className="mt-3 inline-flex items-center gap-1 font-ui text-sm font-semibold text-primary">
            Saber más
            <ArrowRight className="size-4" />
          </span>
        ) : null}
      </div>
    </>
  )

  const baseClass =
    "group relative block min-h-[22rem] overflow-hidden rounded-2xl shadow-[var(--shadow-card)]"

  if (!hideCta && item.href) {
    return (
      <ProgramLink href={item.href} className={cn(baseClass, className)}>
        {card}
      </ProgramLink>
    )
  }

  return <article className={cn(baseClass, className)}>{card}</article>
}

type ProgramGridProps = {
  variant?: "overlay" | "cards-4" | "cards-3" | "list"
  eyebrow?: string
  title: string
  support?: string
  items: readonly ProgramItem[]
  /** Hide “Saber más” (e.g. caballos / profesores informativos) */
  hideCta?: boolean
}

export function ProgramGrid({
  variant = "overlay",
  eyebrow,
  title,
  support,
  items,
  hideCta = false,
}: ProgramGridProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  const overlayCols =
    items.length <= 3
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : items.length === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"

  function goPrev() {
    setActiveIndex((current) =>
      current === 0 ? items.length - 1 : current - 1
    )
  }

  function goNext() {
    setActiveIndex((current) =>
      current === items.length - 1 ? 0 : current + 1
    )
  }

  if (variant === "overlay") {
    const activeItem = items[activeIndex] ?? items[0]

    return (
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-12">
          <div className="flex items-end justify-between gap-4">
            <div className="max-w-2xl text-center lg:text-left">
              {eyebrow ? (
                <SectionEyebrow className="tracking-[0.1em]">
                  {eyebrow}
                </SectionEyebrow>
              ) : null}
              <h2 className="mt-2 font-display text-3xl font-bold text-secondary lg:text-4xl">
                {title}
              </h2>
              {support ? (
                <p className="mt-3 text-muted-foreground">{support}</p>
              ) : null}
            </div>
            {items.length > 1 ? (
              <div className="hidden shrink-0 gap-2 sm:flex lg:hidden">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-secondary transition-colors hover:bg-peach/60"
                  aria-label="Anterior"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-secondary transition-colors hover:bg-peach/60"
                  aria-label="Siguiente"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            ) : null}
          </div>

          {/* Mobile / tablet: one card carousel */}
          <div className="mt-10 lg:hidden">
            {activeItem ? (
              <OverlayCard
                item={activeItem}
                hideCta={hideCta}
                className="w-full"
              />
            ) : null}
            {items.length > 1 ? (
              <div className="mt-4 flex items-center justify-between gap-3 sm:hidden">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-secondary transition-colors hover:bg-peach/60"
                  aria-label="Anterior"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <p className="font-ui text-sm text-muted-foreground">
                  {activeIndex + 1} / {items.length}
                </p>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-secondary transition-colors hover:bg-peach/60"
                  aria-label="Siguiente"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            ) : null}
            {items.length > 1 ? (
              <p className="mt-3 hidden text-center font-ui text-sm text-muted-foreground sm:block lg:hidden">
                {activeIndex + 1} / {items.length}
              </p>
            ) : null}
          </div>

          {/* Desktop grid */}
          <div className={cn("mt-10 hidden gap-4 lg:grid", overlayCols)}>
            {items.map((item) => (
              <OverlayCard key={item.title} item={item} hideCta={hideCta} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (variant === "list") {
    return (
      <section className="bg-peach/40 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-12">
          <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
            {title}
          </h2>
          {support ? (
            <p className="mt-3 text-center text-muted-foreground lg:text-left">
              {support}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col gap-4">
            {items.map((item) => (
              <article
                key={item.title}
                id={item.id}
                className="scroll-mt-24 grid overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] md:grid-cols-[12rem_1fr]"
              >
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[9rem]">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 12rem"
                  />
                </div>
                <div className="flex flex-col justify-center gap-2 p-5">
                  <h3 className="font-ui text-lg font-semibold text-secondary">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                  {!hideCta && item.href ? (
                    <ProgramLink
                      href={item.href}
                      className={cn(
                        buttonVariants({ variant: "link" }),
                        "h-auto justify-start px-0"
                      )}
                    >
                      Saber más
                      <ArrowRight className="size-4" />
                    </ProgramLink>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const cols =
    variant === "cards-3"
      ? "sm:grid-cols-2 lg:grid-cols-3"
      : "sm:grid-cols-2 lg:grid-cols-4"

  return (
    <section className="bg-peach/40 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
          {title}
        </h2>
        {support ? (
          <p className="mt-3 text-center text-muted-foreground lg:text-left">
            {support}
          </p>
        ) : null}
        <div className={cn("mt-8 grid gap-6", cols)}>
          {items.map((item) => (
            <article
              key={item.title}
              id={item.id}
              className="scroll-mt-24 overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-col gap-3 p-5">
                <h3 className="font-ui text-lg font-semibold text-secondary">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
                {!hideCta && item.href ? (
                  <ProgramLink
                    href={item.href}
                    className={cn(
                      buttonVariants({ variant: "link" }),
                      "h-auto justify-start px-0"
                    )}
                  >
                    Saber más
                    <ArrowRight className="size-4" />
                  </ProgramLink>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
