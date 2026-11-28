import Link from "next/link"
import { CalendarDays, Heart, Medal, Trees } from "lucide-react"
import { cn } from "@/shared/lib/utils"

type QuickLinkIcon = "horse" | "heart" | "trees" | "calendar"

type QuickLink = {
  label: string
  href: string
  icon: QuickLinkIcon
}

type QuickLinksStripProps = {
  items: readonly QuickLink[]
}

const iconMap = {
  horse: Medal,
  heart: Heart,
  trees: Trees,
  calendar: CalendarDays,
}

export function QuickLinksStrip({ items }: QuickLinksStripProps) {
  return (
    <section className="relative z-10 -mt-8 px-5 lg:-mt-10 lg:px-12">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-[var(--shadow-card)] backdrop-blur">
        <ul className="grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon]
            const className =
              "flex min-h-[5.5rem] flex-col items-center justify-center gap-2 px-4 py-5 text-center transition-colors hover:bg-peach/50"
            const external =
              item.href.startsWith("http://") ||
              item.href.startsWith("https://")
            return (
              <li
                key={item.label}
                className={cn(
                  index < 2 && "border-b border-border lg:border-b-0"
                )}
              >
                {external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={className}
                  >
                    <Icon className="size-6 text-secondary" strokeWidth={1.5} />
                    <span className="font-ui text-sm font-semibold text-secondary">
                      {item.label}
                    </span>
                  </a>
                ) : (
                  <Link href={item.href} className={className}>
                    <Icon className="size-6 text-secondary" strokeWidth={1.5} />
                    <span className="font-ui text-sm font-semibold text-secondary">
                      {item.label}
                    </span>
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
