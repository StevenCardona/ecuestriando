import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/shared/components/ui/accordion"
import { cn } from "@/shared/lib/utils"

type FaqItem = {
  question: string
  answer: string
}

type FaqListProps = {
  title: string
  items: readonly FaqItem[]
  /** Section background. Soft peach is the existing default. */
  tone?: "cream" | "peach" | "peach-soft"
  /** Opens this item on first render (uncontrolled). */
  defaultOpenIndex?: number
}

const toneClass = {
  cream: "bg-cream",
  peach: "bg-peach",
  "peach-soft": "bg-peach/40",
} as const

export function FaqList({
  title,
  items,
  tone = "peach-soft",
  defaultOpenIndex,
}: FaqListProps) {
  const defaultValue =
    defaultOpenIndex != null && items[defaultOpenIndex]
      ? [`faq-${defaultOpenIndex}`]
      : undefined

  return (
    <section className={cn(toneClass[tone], "py-14 lg:py-20")}>
      <div className="mx-auto max-w-3xl px-5 lg:max-w-7xl lg:px-12">
        <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
          {title}
        </h2>
        <Accordion
          className="mt-8 w-full rounded-2xl border border-border/70 bg-card px-4 shadow-[var(--shadow-card)] lg:px-6"
          defaultValue={defaultValue}
        >
          {items.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`}>
              <AccordionTrigger className="font-ui text-left text-base font-semibold text-secondary">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
