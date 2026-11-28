import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SafeImage } from "@/shared/components/safe-image"
import { buttonVariants } from "@/shared/components/ui/button"
import { cn } from "@/shared/lib/utils"

type Pulse = { label: string; text: string }

type EditorialSplitProps = {
  variant?: "overlay" | "side" | "dark"
  headline: string
  quote?: string
  body: string
  pulses?: readonly Pulse[]
  cta?: { label: string; href: string }
  image: { src: string; alt: string }
}

export function EditorialSplit({
  variant = "overlay",
  headline,
  quote,
  body,
  pulses,
  cta,
  image,
}: EditorialSplitProps) {
  const panel = (
    <div className="rounded-xl bg-card p-6 shadow-[var(--shadow-card)] lg:p-8">
      {quote ? (
        <p className="font-ui text-sm font-bold tracking-wide text-primary uppercase">
          {quote}
        </p>
      ) : null}
      <h2 className="mt-2 font-display text-3xl font-bold text-secondary">
        {headline}
      </h2>
      <p className="mt-4 text-muted-foreground">{body}</p>
      {pulses?.length ? (
        <ol className="mt-6 flex flex-col gap-4">
          {pulses.map((pulse, index) => (
            <li key={pulse.label} className="flex gap-3 text-left">
              <span className="font-ui text-sm font-bold text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-ui text-sm font-semibold text-secondary">
                  {pulse.label}
                </p>
                <p className="text-sm text-muted-foreground">{pulse.text}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {cta ? (
        <Link
          href={cta.href}
          className={cn(buttonVariants({ variant: "outline" }), "mt-6")}
        >
          {cta.label}
          <ArrowRight />
        </Link>
      ) : null}
    </div>
  )

  if (variant === "overlay") {
    return (
      <section className="bg-cream py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-12">
          <div className="relative">
            <SafeImage
              src={image.src}
              alt={image.alt}
              aspectClassName="aspect-[16/11] lg:aspect-[21/9]"
            />
            <div className="mt-6 lg:absolute lg:bottom-8 lg:left-8 lg:mt-0 lg:max-w-lg">
              {panel}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:px-12">
        <SafeImage
          src={image.src}
          alt={image.alt}
          aspectClassName="aspect-[4/3]"
        />
        {panel}
      </div>
    </section>
  )
}
