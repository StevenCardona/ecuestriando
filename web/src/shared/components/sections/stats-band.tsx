"use client"

import { useEffect, useRef, useState } from "react"
import { Clock, Medal, Trophy, Users } from "lucide-react"

type StatIcon = "medal" | "clock" | "users" | "trophy"

type StatItem = {
  value: number
  label: string
  icon: StatIcon
  suffix?: string
}

type StatsBandProps = {
  title?: string
  items: readonly StatItem[]
}

const iconMap = {
  medal: Medal,
  clock: Clock,
  users: Users,
  trophy: Trophy,
}

function useCountUp(target: number, active: boolean, durationMs = 1400) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, durationMs])

  return value
}

function StatCard({
  item,
  active,
}: {
  item: StatItem
  active: boolean
}) {
  const count = useCountUp(item.value, active)
  const Icon = iconMap[item.icon]

  return (
    <article className="rounded-xl border border-white/15 bg-white/5 px-3 py-4 text-left shadow-[var(--shadow-card)] backdrop-blur-sm">
      <div className="flex items-center gap-2.5">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
          <Icon className="size-4" strokeWidth={1.75} aria-hidden />
        </div>
        <p className="font-ui text-sm font-semibold leading-tight text-cream/90">
          {item.label}
        </p>
      </div>
      <p className="mt-2 font-display text-2xl font-bold text-primary md:text-3xl">
        {count}
        {item.suffix}
      </p>
    </article>
  )
}

export function StatsBand({ title, items }: StatsBandProps) {
  const ref = useRef<HTMLElement>(null)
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
    <section ref={ref} className="bg-secondary py-12 text-cream lg:py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        {title ? (
          <h2 className="text-center font-display text-3xl font-bold lg:text-left lg:text-4xl">
            {title}
          </h2>
        ) : null}

        <div
          className={`grid grid-cols-2 gap-3 md:grid-cols-4 ${title ? "mt-6" : ""}`}
        >
          {items.map((item) => (
            <StatCard
              key={`${item.label}-${item.value}`}
              item={item}
              active={active}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
