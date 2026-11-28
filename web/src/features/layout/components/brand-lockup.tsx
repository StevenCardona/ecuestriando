import Link from "next/link"
import Image from "next/image"
import { cn } from "@/shared/lib/utils"
import { siteConfig } from "@/shared/config/site"

type BrandLockupProps = {
  className?: string
  inverted?: boolean
  showSlogan?: boolean
}

export function BrandLockup({
  className,
  inverted = false,
  showSlogan = false,
}: BrandLockupProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      aria-label={`${siteConfig.name} — inicio`}
    >
      <Image
        src="/images/logo.jpg"
        alt=""
        width={48}
        height={48}
        className="size-11 rounded-full object-cover"
        priority
      />
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "font-ui text-sm font-bold tracking-wide uppercase sm:text-base",
            inverted ? "text-cream" : "text-secondary"
          )}
        >
          {siteConfig.name}
        </span>
        {showSlogan ? (
          <span
            className={cn(
              "text-xs",
              inverted ? "text-cream/80" : "text-muted-foreground"
            )}
          >
            {siteConfig.slogan}
          </span>
        ) : null}
      </span>
    </Link>
  )
}
