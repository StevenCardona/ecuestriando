import { InstagramIcon } from "@/shared/components/brand-icons/instagram-icon"
import { TikTokIcon } from "@/shared/components/brand-icons/tiktok-icon"
import { siteConfig } from "@/shared/config/site"
import { cn } from "@/shared/lib/utils"

type SocialLinksProps = {
  /** icon = solo icono; button = icono + texto estilo botón; text = icono + texto enlace */
  variant?: "icon" | "button" | "text"
  className?: string
  linkClassName?: string
}

const socials = [
  {
    key: "instagram" as const,
    label: "Instagram",
    href: () => siteConfig.socials.instagram,
    Icon: InstagramIcon,
    iconClassName: "text-white",
    iconButtonClassName: "bg-[#E4405F] hover:bg-[#d13652]",
    buttonClassName:
      "bg-[#E4405F] text-white hover:bg-[#d13652]",
  },
  {
    key: "tiktok" as const,
    label: "TikTok",
    href: () => siteConfig.socials.tiktok,
    Icon: TikTokIcon,
    iconClassName: "text-white",
    iconButtonClassName: "bg-[#010101] hover:bg-black",
    buttonClassName:
      "bg-[#010101] text-white ring-1 ring-white/35 hover:bg-black",
  },
]

export function SocialLinks({
  variant = "icon",
  className,
  linkClassName,
}: SocialLinksProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {socials.map(
        ({
          key,
          label,
          href,
          Icon,
          iconClassName,
          iconButtonClassName,
          buttonClassName,
        }) => {
        if (variant === "button") {
          return (
            <a
              key={key}
              href={href()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 font-ui text-sm font-semibold transition-colors",
                buttonClassName,
                linkClassName
              )}
            >
              <Icon className="size-4" />
              {label}
            </a>
          )
        }

        if (variant === "text") {
          return (
            <a
              key={key}
              href={href()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-2 text-sm text-cream/85 transition-colors hover:text-primary",
                linkClassName
              )}
            >
              <Icon className="size-4 shrink-0" />
              {label}
            </a>
          )
        }

        return (
          <a
            key={key}
            href={href()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full shadow-sm transition-colors",
              iconButtonClassName,
              linkClassName
            )}
          >
            <Icon className={cn("size-5", iconClassName)} />
          </a>
        )
        }
      )}
    </div>
  )
}
