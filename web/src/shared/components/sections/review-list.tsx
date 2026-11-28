"use client"

import { Star } from "lucide-react"
import { GoogleRatingBadge } from "@/shared/components/sections/google-rating-badge"
import { cn } from "@/shared/lib/utils"

type Review = {
  quote: string
  name: string
  source: string
  rating?: number
}

type ReviewListProps = {
  variant?: "cards" | "marquee"
  title: string
  support?: string
  emptyMessage?: string
  items: readonly Review[]
  video?: {
    src?: string
    title?: string
    placeholder?: string
  }
  showGoogleBadge?: boolean
}

function ReviewCard({
  item,
  className,
}: {
  item: Review
  className?: string
}) {
  return (
    <blockquote
      className={cn(
        "w-[min(20rem,78vw)] shrink-0 rounded-xl bg-card p-5 shadow-[var(--shadow-card)]",
        className
      )}
    >
      {item.rating ? (
        <span className="mb-3 flex gap-0.5" aria-hidden>
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={
                index < item.rating!
                  ? "size-3.5 fill-primary text-primary"
                  : "size-3.5 text-border"
              }
            />
          ))}
        </span>
      ) : null}
      <p className="text-sm text-secondary">&ldquo;{item.quote}&rdquo;</p>
      <footer className="mt-4 font-ui text-sm font-semibold text-muted-foreground">
        {item.name} · {item.source}
      </footer>
    </blockquote>
  )
}

function MarqueeRow({
  items,
  direction,
}: {
  items: readonly Review[]
  direction: "left" | "right"
}) {
  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden">
      <div
        className={cn(
          "flex w-max gap-4 px-4",
          direction === "left" ? "marquee-track-left" : "marquee-track-right"
        )}
      >
        {doubled.map((item, index) => (
          <ReviewCard key={`${item.name}-${index}`} item={item} />
        ))}
      </div>
    </div>
  )
}

export function ReviewList({
  variant = "cards",
  title,
  support,
  emptyMessage = "Reseñas por confirmar.",
  items,
  video,
  showGoogleBadge = false,
}: ReviewListProps) {
  const mid = Math.ceil(items.length / 2)
  const rowA = items.slice(0, mid)
  const rowB = items.slice(mid)

  return (
    <section className="overflow-x-hidden bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="flex flex-col items-center gap-3 lg:items-start">
          {showGoogleBadge ? <GoogleRatingBadge /> : null}
          <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
            {title}
          </h2>
        </div>
        {support ? (
          <p className="mt-3 text-center text-muted-foreground lg:text-left">
            {support}
          </p>
        ) : null}

        {video ? (
          <div className="mt-8 overflow-hidden rounded-2xl border border-border/70 bg-secondary shadow-[var(--shadow-card)]">
            {video.src ? (
              <div className="relative aspect-[4/3] w-full md:aspect-[3/2]">
                <iframe
                  src={video.src}
                  title={video.title ?? "Video de la escuela"}
                  className="absolute inset-0 size-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-secondary px-6 text-center md:aspect-[3/2]">
                <p className="max-w-md font-ui text-sm text-cream/75">
                  {video.placeholder ??
                    "Pronto compartiremos un video de cómo se vive la escuela."}
                </p>
              </div>
            )}
          </div>
        ) : null}

        {items.length === 0 && !video ? (
          <div className="mt-8 rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted-foreground">
            {emptyMessage}
          </div>
        ) : null}

        {items.length > 0 && variant === "cards" ? (
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {items.map((item) => (
              <ReviewCard key={`${item.name}-${item.source}`} item={item} />
            ))}
          </div>
        ) : null}
      </div>

      {items.length > 0 && variant === "marquee" ? (
        <div className="relative mt-8 left-1/2 w-screen max-w-[100vw] -translate-x-1/2">
          <div className="hidden px-5 motion-reduce:grid motion-reduce:gap-4 motion-reduce:md:grid-cols-3 lg:px-12">
            {items.map((item) => (
              <ReviewCard key={`${item.name}-${item.source}`} item={item} />
            ))}
          </div>
          <div className="space-y-4 motion-reduce:hidden">
            <MarqueeRow items={rowA.length ? rowA : items} direction="right" />
            <MarqueeRow items={rowB.length ? rowB : items} direction="left" />
          </div>
        </div>
      ) : null}
    </section>
  )
}
