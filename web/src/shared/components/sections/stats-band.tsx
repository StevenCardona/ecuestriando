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
  eyebrow?: string
  title?: string
  support?: string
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

function StatItemView({
  item,
  active,
}: {
  item: StatItem
  active: boolean
}) {
  const count = useCountUp(item.value, active)
  const Icon = iconMap[item.icon]

  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex size-10 items-center justify-center rounded-lg bg-white/8 text-primary">
        <Icon className="size-5" strokeWidth={1.5} aria-hidden />
      </div>
      <p className="mt-3 font-display text-3xl font-bold text-cream tabular-nums md:text-4xl">
        {count}
        {item.suffix}
      </p>
      <p className="mt-1.5 max-w-[11rem] font-ui text-[11px] font-semibold tracking-[0.08em] text-cream/75 uppercase sm:text-xs">
        {item.label}
      </p>
    </div>
  )
}

export function StatsBand({ eyebrow, title, support, items }: StatsBandProps) {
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
    <section ref={ref} className="bg-secondary py-10 text-cream lg:py-12">
      <div className="mx-auto max-w-7xl px-5 text-center lg:px-12">
        {eyebrow ? (
          <p className="font-ui text-xs font-bold tracking-[0.16em] text-primary uppercase">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-cream md:text-4xl">
            {title}
          </h2>
        ) : null}
        {support ? (
          <p className="mx-auto mt-2 max-w-xl text-sm text-cream/75">
            {support}
          </p>
        ) : null}

        <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-5 lg:gap-8">
          {items.map((item) => (
            <StatItemView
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
