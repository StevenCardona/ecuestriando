import Link from "next/link"
import { CalendarDays, Heart, Medal, Trees } from "lucide-react"
import { cn } from "@/shared/lib/utils"

type QuickLinkIcon = "horse" | "heart" | "trees" | "calendar"

type QuickLink = {
  lines: readonly [string, string]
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

function QuickLinkLabel({ lines }: { lines: readonly [string, string] }) {
  return (
    <>
      <span className="flex flex-col leading-tight lg:hidden">
        <span className="font-ui text-[11px] font-semibold text-secondary">
          {lines[0]}
        </span>
        <span className="font-ui text-[11px] font-semibold text-secondary">
          {lines[1]}
        </span>
      </span>
      <span className="hidden font-ui text-base font-semibold text-secondary lg:inline">
        {lines[0]} {lines[1]}
      </span>
    </>
  )
}

export function QuickLinksStrip({ items }: QuickLinksStripProps) {
  return (
    <section className="relative z-10 -mt-6 px-5 lg:-mt-12 lg:px-12">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-border/70 bg-card/95 shadow-[var(--shadow-card)] backdrop-blur">
        <ul className="grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon]
            const className =
              "flex min-h-[3.5rem] flex-col items-center justify-center gap-1 px-3 py-2 text-center transition-colors hover:bg-peach/50 lg:min-h-[5.5rem] lg:gap-1.5 lg:py-5"
            const external =
              item.href.startsWith("http://") ||
              item.href.startsWith("https://")
            return (
              <li
                key={`${item.lines[0]}-${item.lines[1]}`}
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
                    <Icon
                      className="size-4 text-secondary lg:size-6"
                      strokeWidth={1.5}
                    />
                    <QuickLinkLabel lines={item.lines} />
                  </a>
                ) : (
                  <Link href={item.href} className={className}>
                    <Icon
                      className="size-4 text-secondary lg:size-6"
                      strokeWidth={1.5}
                    />
                    <QuickLinkLabel lines={item.lines} />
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
