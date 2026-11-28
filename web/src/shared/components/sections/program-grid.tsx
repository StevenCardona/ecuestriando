import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/shared/components/ui/button"
import { cn } from "@/shared/lib/utils"

type ProgramItem = {
  title: string
  description: string
  href: string
  image: { src: string; alt: string }
}

type ProgramGridProps = {
  variant?: "overlay" | "cards-4" | "cards-3" | "list"
  eyebrow?: string
  title: string
  support?: string
  items: readonly ProgramItem[]
}

export function ProgramGrid({
  variant = "overlay",
  eyebrow,
  title,
  support,
  items,
}: ProgramGridProps) {
  if (variant === "overlay") {
    return (
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-12">
          <div className="max-w-2xl text-center lg:text-left">
            {eyebrow ? (
              <p className="font-ui text-xs font-bold tracking-[0.1em] text-primary uppercase">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="mt-2 font-display text-3xl font-bold text-secondary lg:text-4xl">
              {title}
            </h2>
            {support ? (
              <p className="mt-3 text-muted-foreground">{support}</p>
            ) : null}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative block min-h-[22rem] overflow-hidden rounded-2xl shadow-[var(--shadow-card)]"
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/95 via-secondary/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-ui text-lg font-semibold text-cream">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-cream/80">
                    {item.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 font-ui text-sm font-semibold text-primary">
                    Saber más
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-peach/40 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
          {title}
        </h2>
        {support ? (
          <p className="mt-3 text-center text-muted-foreground lg:text-left">
            {support}
          </p>
        ) : null}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.href}
              className="overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="flex flex-col gap-3 p-5">
                <h3 className="font-ui text-lg font-semibold text-secondary">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className={cn(
                    buttonVariants({ variant: "link" }),
                    "h-auto justify-start px-0"
                  )}
                >
                  Saber más
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
