import Image from "next/image"

type GalleryItem = {
  src: string
  alt: string
  title: string
  caption: string
}

type MediaGalleryProps = {
  variant?: "featured" | "grid" | "strip"
  title?: string
  support?: string
  items: readonly GalleryItem[]
}

function GalleryTile({
  item,
  className,
}: {
  item: GalleryItem
  className?: string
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
        sizes="(max-width: 1024px) 50vw, 33vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <h3 className="font-ui text-sm font-semibold text-cream sm:text-base">
          {item.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-cream/85 sm:text-sm">
          {item.caption}
        </p>
      </div>
    </article>
  )
}

export function MediaGallery({
  variant = "featured",
  title,
  support,
  items,
}: MediaGalleryProps) {
  const [featured, ...rest] = items

  return (
    <section className="py-14 lg:py-20">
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
          <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:items-stretch lg:gap-4">
            <GalleryTile
              item={featured}
              className="aspect-[4/3] lg:aspect-auto lg:min-h-[28rem]"
            />
            <div className="grid grid-cols-2 grid-rows-2 gap-4 lg:h-full lg:min-h-[28rem]">
              {rest.slice(0, 4).map((item) => (
                <GalleryTile
                  key={item.src + item.title}
                  item={item}
                  className="h-full min-h-[9rem]"
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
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
