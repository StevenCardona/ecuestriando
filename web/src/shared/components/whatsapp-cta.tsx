import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/shared/components/ui/button"
import { WhatsAppIcon } from "@/shared/components/brand-icons/whatsapp-icon"
import { getWhatsAppUrl } from "@/shared/config/site"
import { cn } from "@/shared/lib/utils"

type WhatsAppCtaProps = {
  size?: "sm" | "default" | "lg"
  label?: string
  message?: string
  className?: string
  showArrow?: boolean
  /** Icon-only below lg; full label from lg up (tablet = icon) */
  compactOnNarrow?: boolean
  onClick?: () => void
}

export function WhatsAppCta({
  size = "default",
  label = "Agenda tu clase",
  message,
  className,
  showArrow = false,
  compactOnNarrow = false,
  onClick,
}: WhatsAppCtaProps) {
  return (
    <a
      href={message ? getWhatsAppUrl(message) : getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label={label}
      className={cn(
        buttonVariants({
          variant: "whatsapp",
          size: compactOnNarrow ? "icon" : size,
        }),
        compactOnNarrow && "lg:min-h-11 lg:w-auto lg:gap-2 lg:px-6 lg:py-2.5",
        className
      )}
    >
      <WhatsAppIcon className="size-4" />
      {compactOnNarrow ? (
        <span className="hidden lg:inline">{label}</span>
      ) : (
        label
      )}
      {showArrow ? (
        <ArrowRight className={cn(compactOnNarrow && "hidden lg:inline")} />
      ) : null}
    </a>
  )
}
