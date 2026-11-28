import { Star } from "lucide-react"
import { GoogleIcon } from "@/shared/components/brand-icons/google-icon"
import { cn } from "@/shared/lib/utils"

type GoogleRatingBadgeProps = {
  rating?: string
  reviewCount?: string
  className?: string
}

export function GoogleRatingBadge({
  rating = "4,6",
  reviewCount = "67 opiniones",
  className,
}: GoogleRatingBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-[#2B2B2B] px-3 py-1.5 shadow-sm sm:gap-2.5 sm:px-3.5",
        className
      )}
      aria-label={`Google · ${rating} · ${reviewCount}`}
    >
      <GoogleIcon className="size-4 shrink-0 sm:size-[1.125rem]" />
      <span className="font-ui text-sm font-bold text-white tabular-nums">
        {rating}
      </span>
      <span className="flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className="size-3.5 fill-[#FBBC04] text-[#FBBC04] sm:size-4"
          />
        ))}
      </span>
      <span className="font-ui text-xs font-medium text-white/75 sm:text-sm">
        {reviewCount}
      </span>
    </div>
  )
}
