import Image from "next/image"
import { cn } from "@/shared/lib/utils"

type GalleryItem = {
  src: string
  alt: string
  title: string
  caption: string
}

type MediaGalleryProps = {
  variant?: "featured" | "grid" | "strip"
  /** Optional section background. Omit to keep the previous transparent look. */
  tone?: "cream" | "peach"
  title?: string
  support?: string
  items: readonly GalleryItem[]
}

const toneClass = {
  cream: "bg-cream",
  peach: "bg-peach",
} as const

function GalleryTile({
  item,
  className,
  sizes = "(max-width: 1024px) 100vw, 33vw",
}: {
  item: GalleryItem
  className?: string
  sizes?: string
}) {
  return (
    <article
      className={`relative min-h-0 overflow-hidden rounded-2xl shadow-[var(--shadow-card)] ${className ?? ""}`}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        className="object-cover"
        sizes={sizes}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 via-secondary/35 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <h3 className="font-ui text-base font-semibold text-cream sm:text-lg">
          {item.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-cream/85">
          {item.caption}
        </p>
      </div>
    </article>
  )
}

export function MediaGallery({
  variant = "featured",
  tone,
  title,
  support,
  items,
}: MediaGalleryProps) {
  const [featured, ...rest] = items

  return (
    <section
      className={cn(
        "pt-8 pb-14 lg:pt-12 lg:pb-20",
        tone ? toneClass[tone] : null
      )}
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        {title ? (
          <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
            {title}
          </h2>
        ) : null}
        {support ? (
          <p className="mt-3 text-center text-muted-foreground lg:text-left">
            {support}
          </p>
        ) : null}

        {variant === "featured" && featured ? (
          <>
            {/* Mobile: one full-width tile per row, equal aspect */}
            <div className="mt-8 flex flex-col gap-4 lg:hidden">
              {items.map((item) => (
                <GalleryTile
                  key={item.src + item.title}
                  item={item}
                  className="aspect-[4/3] w-full"
                  sizes="100vw"
                />
              ))}
            </div>

            {/* Desktop: featured + 2×2 */}
            <div className="mt-8 hidden gap-4 lg:grid lg:grid-cols-2 lg:items-stretch">
              <GalleryTile
                item={featured}
                className="min-h-[28rem]"
                sizes="50vw"
              />
              <div className="grid h-full min-h-[28rem] grid-cols-2 grid-rows-2 gap-4">
                {rest.slice(0, 4).map((item) => (
                  <GalleryTile
                    key={item.src + item.title}
                    item={item}
                    className="h-full min-h-0"
                    sizes="25vw"
                  />
                ))}
              </div>
            </div>
          </>
        ) : variant === "strip" ? (
          <div className="mt-8 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
            {items.map((item) => (
              <GalleryTile
                key={item.src + item.title}
                item={item}
                className="aspect-[4/3] w-[85%] shrink-0 snap-start sm:w-[45%] md:w-[30%]"
                sizes="85vw"
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
            {items.map((item) => (
              <GalleryTile
                key={item.src + item.title}
                item={item}
                className="aspect-[4/3]"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
