"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import type { StatItem } from "@/shared/components/sections/stats-band"
import { useCountUp } from "@/shared/lib/use-count-up"
import { cn } from "@/shared/lib/utils"

type AvalBadge = {
  src: string
  alt: string
  /** When set, image is mark-only and label renders as text */
  label?: string
}

type AvalesStripProps = {
  /** Optional; omit for logo + stats only row */
  title?: string
  support?: string
  items: readonly AvalBadge[]
  /** Stats on the same row as logos (desktop) */
  stats?: readonly StatItem[]
  className?: string
}

function InlineStatItem({
  item,
  active,
}: {
  item: StatItem
  active: boolean
}) {
  const count = useCountUp(item.value, active)

  return (
    <div className="flex min-w-0 flex-col items-center px-2 text-center sm:px-4 lg:flex-1">
      <p className="font-display text-2xl font-bold text-secondary tabular-nums lg:text-3xl">
        {count}
        {item.suffix}
      </p>
      <p className="mt-1 max-w-[9rem] font-ui text-[10px] font-semibold tracking-[0.08em] text-muted-foreground uppercase sm:text-[11px]">
        {item.label}
      </p>
    </div>
  )
}

function InlineStatsRow({ items }: { items: readonly StatItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="w-full min-w-0">
      {/* Mobile: 2×2 grid */}
      <div className="grid grid-cols-2 gap-y-6 lg:hidden">
        {items.map((item) => (
          <InlineStatItem
            key={`${item.label}-${item.value}`}
            item={item}
            active={active}
          />
        ))}
      </div>

      {/* Desktop: single row with orange dividers */}
      <div className="hidden items-stretch justify-between lg:flex">
        {items.map((item, index) => (
          <div
            key={`${item.label}-${item.value}`}
            className="flex min-w-0 flex-1 items-stretch"
          >
            {index > 0 ? (
              <span
                className="my-1.5 w-px shrink-0 self-stretch bg-primary"
                aria-hidden
              />
            ) : null}
            <InlineStatItem item={item} active={active} />
          </div>
        ))}
      </div>
    </div>
  )
}

function LogoBadges({ items }: { items: readonly AvalBadge[] }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
      {items.map((item) =>
        item.label ? (
          <div
            key={item.src + item.label}
            className="inline-flex h-12 items-center gap-2 rounded-lg bg-card px-3 shadow-[var(--shadow-card)] sm:h-14 sm:px-4"
          >
            <span className="relative size-8 shrink-0 overflow-hidden sm:size-10">
              <Image
                src={item.src}
                alt=""
                fill
                className="object-cover object-top"
                sizes="40px"
              />
            </span>
            <span className="font-ui text-xs font-bold tracking-wide text-secondary uppercase sm:text-sm">
              {item.label}
            </span>
          </div>
        ) : (
          <div
            key={item.src}
            className="inline-flex h-12 items-center rounded-lg bg-card px-3 shadow-[var(--shadow-card)] sm:h-14 sm:px-4"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={160}
              height={40}
              className="h-8 w-auto object-contain sm:h-10"
              sizes="160px"
            />
          </div>
        )
      )}
    </div>
  )
}

export function AvalesStrip({
  title,
  support,
  items,
  stats,
  className,
}: AvalesStripProps) {
  if (!items.length) return null

  const hasStats = Boolean(stats?.length)
  const hasHeading = Boolean(title || support)

  return (
    <section className={cn("bg-cream py-12 lg:py-16", className)}>
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        {hasHeading ? (
          <div className="mb-8 text-center lg:text-left">
            {title ? (
              <h2 className="font-display text-2xl font-bold text-secondary lg:text-3xl">
                {title}
              </h2>
            ) : null}
            {support ? (
              <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground lg:mx-0">
                {support}
              </p>
            ) : null}
          </div>
        ) : null}

        {hasStats && stats ? (
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:gap-10">
            <div className="shrink-0">
              <LogoBadges items={items} />
            </div>
            <div className="min-w-0 flex-1">
              <InlineStatsRow items={stats} />
            </div>
          </div>
        ) : (
          <LogoBadges items={items} />
        )}
      </div>
    </section>
  )
}
