"use client"

import { useRef, type ReactNode } from "react"
import Image from "next/image"
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Focus,
  Scale,
  Wrench,
  type LucideIcon,
} from "lucide-react"
import { SectionEyebrow } from "@/shared/components/ui/section-eyebrow"
import { cn } from "@/shared/lib/utils"

type Fact = {
  label: string
  value: string
}

type Topic = {
  title: string
  description: string
  icon?: "equilibrio" | "conduccion" | "concentracion" | "preparacion"
}

type ClassSessionProps = {
  eyebrow?: string
  headline: string
  body: ReactNode
  facts: readonly Fact[]
  image: { src: string; alt: string }
  topicsTitle?: string
  topics?: readonly Topic[]
}

const topicIcons: Record<NonNullable<Topic["icon"]>, LucideIcon> = {
  equilibrio: Scale,
  conduccion: Compass,
  concentracion: Focus,
  preparacion: Wrench,
}

export function ClassSession({
  eyebrow = "Cómo es la clase",
  headline,
  body,
  facts,
  image,
  topicsTitle,
  topics,
}: ClassSessionProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)

  function scrollTopics(direction: "prev" | "next") {
    const node = scrollerRef.current
    if (!node) return
    const amount = Math.min(320, node.clientWidth * 0.8)
    node.scrollBy({
      left: direction === "next" ? amount : -amount,
      behavior: "smooth",
    })
  }

  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="text-left">
            <SectionEyebrow className="justify-start">{eyebrow}</SectionEyebrow>
            <h2 className="mt-3 font-display text-3xl font-bold text-secondary lg:text-4xl">
              {headline}
            </h2>
            <p className="mt-4 text-muted-foreground">{body}</p>

            <ol className="mt-8 space-y-5 text-left">
              {facts.map((fact, index) => (
                <li key={fact.label} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-ui text-sm font-bold text-primary-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-ui text-sm font-semibold text-secondary">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {fact.value}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[var(--shadow-card)]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        {topicsTitle && topics?.length ? (
          <div className="mt-14 lg:mt-16">
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-center font-display text-2xl font-bold text-secondary lg:text-left lg:text-3xl">
                {topicsTitle}
              </h3>
              <div className="hidden shrink-0 gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollTopics("prev")}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-secondary transition-colors hover:bg-peach/60"
                  aria-label="Temas anteriores"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTopics("next")}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-secondary transition-colors hover:bg-peach/60"
                  aria-label="Temas siguientes"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>

            <div
              ref={scrollerRef}
              className="mt-6 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {topics.map((topic) => {
                const Icon = topic.icon ? topicIcons[topic.icon] : Scale
                return (
                  <article
                    key={topic.title}
                    className={cn(
                      "w-[78%] shrink-0 snap-start rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]",
                      "sm:w-[45%] lg:w-[calc(25%-0.75rem)]"
                    )}
                  >
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                    </div>
                    <h4 className="mt-4 font-ui text-base font-semibold text-secondary">
                      {topic.title}
                    </h4>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {topic.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
