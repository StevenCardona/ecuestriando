import type { ReactNode } from "react"
import { cn } from "@/shared/lib/utils"

type SectionEyebrowProps = {
  children: ReactNode
  className?: string
}

/** Orange uppercase ceja with a short rule to the left of the label. */
export function SectionEyebrow({ children, className }: SectionEyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center justify-center gap-2.5 font-ui text-xs font-bold tracking-[0.14em] text-primary uppercase lg:justify-start",
        className
      )}
    >
      <span className="h-px w-6 shrink-0 bg-current" aria-hidden />
      <span>{children}</span>
    </p>
  )
}
