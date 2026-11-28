import Image from "next/image"
import { MapPin } from "lucide-react"
import { WhatsAppIcon } from "@/shared/components/brand-icons/whatsapp-icon"
import { getWhatsAppUrl } from "@/shared/config/site"
import { cn } from "@/shared/lib/utils"

export type EventItem = {
  id: string
  title: string
  /** ISO date YYYY-MM-DD */
  date: string
  location: string
  image: { src: string; alt: string }
}

const MONTHS_SHORT = [
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
] as const

const MONTHS_LONG = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
] as const

function parseEventDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number)
  return { year, month, day }
}

function isPastEvent(iso: string, now = new Date()) {
  const { year, month, day } = parseEventDate(iso)
  const eventDay = new Date(year, month - 1, day)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  return eventDay < today
}

export function formatEventWhatsAppMessage(event: EventItem) {
  const { day, month } = parseEventDate(event.date)
  const monthName = MONTHS_LONG[month - 1] ?? ""
  return `Hola Ecuestriando, me interesa el evento "${event.title}" del ${day} de ${monthName}. ¿Me pueden dar más información?`
}

type EventCardProps = {
  event: EventItem
  className?: string
}

export function EventCard({ event, className }: EventCardProps) {
  const { day, month } = parseEventDate(event.date)
  const past = isPastEvent(event.date)
  const message = formatEventWhatsAppMessage(event)
  const href = getWhatsAppUrl(message)

  return (
    <article
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-card)]",
        past && "opacity-70",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={event.image.src}
          alt={event.image.alt}
          fill
          className={cn("object-cover", past && "grayscale-[40%]")}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div
          className={cn(
            "absolute top-3 left-3 flex size-12 flex-col items-center justify-center rounded-lg shadow-sm",
            past
              ? "bg-secondary/70 text-cream"
              : "bg-primary text-primary-foreground"
          )}
        >
          <span className="font-ui text-lg leading-none font-bold">{day}</span>
          <span className="font-ui text-[10px] leading-tight font-semibold uppercase">
            {MONTHS_SHORT[month - 1]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3
          className={cn(
            "font-ui text-base font-semibold sm:text-lg",
            past ? "text-secondary/80" : "text-secondary"
          )}
        >
          {event.title}
        </h3>
        <p
          className={cn(
            "mt-2 flex items-start gap-1.5 text-sm",
            past ? "text-muted-foreground/80" : "text-muted-foreground"
          )}
        >
          <MapPin
            className={cn(
              "mt-0.5 size-4 shrink-0",
              past ? "text-muted-foreground" : "text-primary"
            )}
            aria-hidden
          />
          <span>{event.location}</span>
        </p>

        {!past ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-1.5 pt-4 font-ui text-sm font-semibold text-[#25D366] transition-colors hover:text-[#1ebe57]"
          >
            <WhatsAppIcon className="size-4" aria-hidden />
            Escríbenos
          </a>
        ) : (
          <div className="mt-auto pt-4" aria-hidden />
        )}
      </div>
    </article>
  )
}
