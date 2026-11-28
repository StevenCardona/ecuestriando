import type { LucideIcon } from "lucide-react"
import { cn } from "@/shared/lib/utils"

type FactItem = {
  label: string
  value: string
  icon?: LucideIcon
}

type InfoFactsProps = {
  variant?: "row" | "stacked"
  /** Section background. Default cream keeps existing pages unchanged. */
  tone?: "cream" | "peach"
  /** Tighter vertical padding for denser pages. */
  compact?: boolean
  title?: string
  support?: string
  items: readonly FactItem[]
  className?: string
}

const toneClass = {
  cream: "bg-cream",
  peach: "bg-peach",
} as const

export function InfoFacts({
  variant = "row",
  tone = "cream",
  compact = false,
  title,
  support,
  items,
  className,
}: InfoFactsProps) {
  return (
    <section
      className={cn(
        toneClass[tone],
        compact ? "py-10 lg:py-12" : "py-14 lg:py-20",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        {title ? (
          <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
            {title}
          </h2>
        ) : null}
        {support ? (
          <p className="mt-3 text-center text-muted-foreground lg:text-left">
            {support}
          </p>
        ) : null}

        {variant === "stacked" ? (
          <ul className={cn("max-w-3xl space-y-4", title || support ? "mt-8" : "mt-0")}>
            {items.map((item) => (
              <li key={item.label} className="text-left">
                <p className="font-ui text-sm font-semibold text-secondary">
                  {item.label}
                </p>
                <p className="mt-1 text-muted-foreground">{item.value}</p>
              </li>
            ))}
          </ul>
        ) : (
          <ul
            className={cn(
              "grid gap-4 sm:grid-cols-2",
              title || support ? "mt-8" : "mt-0",
              items.length <= 3
                ? "lg:grid-cols-3"
                : "lg:grid-cols-3 xl:grid-cols-5"
            )}
          >
            {items.map((item) => {
              const Icon = item.icon
              return (
                <li
                  key={item.label}
                  className="rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-center gap-3">
                    {Icon ? (
                      <Icon
                        className="size-5 shrink-0 text-primary"
                        aria-hidden
                        strokeWidth={1.75}
                      />
                    ) : null}
                    <p className="font-ui text-xs font-bold tracking-[0.08em] text-primary uppercase">
                      {item.label}
                    </p>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {item.value}
                  </p>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
