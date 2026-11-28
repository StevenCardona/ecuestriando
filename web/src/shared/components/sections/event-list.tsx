"use client"

import { useMemo, useState } from "react"
import { ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/shared/components/ui/button"
import { siteConfig } from "@/shared/config/site"
import { cn } from "@/shared/lib/utils"
import { EventCard, type EventItem } from "./event-card"

const INITIAL_COUNT = 8
const LOAD_MORE_DELAY_MS = 700

function sortByDateDescending(events: readonly EventItem[]) {
  return [...events].sort((a, b) => b.date.localeCompare(a.date))
}

type EventListProps = {
  title?: string
  support?: string
  events: readonly EventItem[]
  className?: string
}

export function EventList({
  title = "Próximos eventos",
  support,
  events,
  className,
}: EventListProps) {
  const sorted = useMemo(() => sortByDateDescending(events), [events])
  const [expanded, setExpanded] = useState(false)
  const [loading, setLoading] = useState(false)

  const visible = expanded ? sorted : sorted.slice(0, INITIAL_COUNT)
  const hasMore = sorted.length > INITIAL_COUNT && !expanded
  const remainingCount = Math.max(0, sorted.length - INITIAL_COUNT)

  async function handleShowAll() {
    if (loading || expanded) return
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, LOAD_MORE_DELAY_MS))
    setExpanded(true)
    setLoading(false)
  }

  return (
    <section className={cn("bg-cream py-14 lg:py-20", className)}>
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="text-center lg:text-left">
          <h2 className="font-display text-3xl font-bold text-secondary lg:text-4xl">
            {title}
          </h2>
          {support ? (
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground lg:mx-0">
              {support}
            </p>
          ) : null}
        </div>

        {sorted.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-peach/60 px-6 py-12 text-center">
            <p className="font-ui text-lg font-semibold text-secondary">
              Próximos eventos por confirmar.
            </p>
            <p className="mt-2 text-muted-foreground">
              Síguenos escribiendo por WhatsApp al{" "}
              <span className="font-medium text-secondary">
                {siteConfig.phoneDisplay}
              </span>{" "}
              o revisa esta página más adelante.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {visible.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}

              {loading
                ? Array.from({ length: remainingCount }).map((_, index) => (
                    <EventCardSkeleton key={`skeleton-${index}`} />
                  ))
                : null}
            </div>

            {hasMore || loading ? (
              <div className="mt-10 flex justify-center">
                <Button
                  type="button"
                  size="lg"
                  disabled={loading}
                  onClick={handleShowAll}
                  aria-busy={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                      Cargando eventos…
                    </>
                  ) : (
                    <>
                      Ver todos los eventos
                      <ArrowRight className="size-4" aria-hidden />
                    </>
                  )}
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  )
}

function EventCardSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)]"
      aria-hidden
    >
      <div className="aspect-[4/3] animate-pulse bg-peach" />
      <div className="space-y-3 p-5">
        <div className="h-5 w-3/4 animate-pulse rounded bg-peach" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-peach/80" />
        <div className="h-4 w-2/5 animate-pulse rounded bg-peach/70" />
      </div>
    </div>
  )
}
