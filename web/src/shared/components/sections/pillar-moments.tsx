import { BookOpen, HeartHandshake, Sparkles } from "lucide-react"
import { RichText } from "@/shared/components/rich-text"
import { SafeImage } from "@/shared/components/safe-image"

type Pillar = {
  title: string
  description: string
}

type GalleryImage = {
  src: string
  alt: string
}

type PillarMomentsProps = {
  title: string
  support?: string
  images?: readonly GalleryImage[]
  items: readonly Pillar[]
}

const icons = [BookOpen, HeartHandshake, Sparkles]

export function PillarMoments({
  title,
  support,
  images,
  items,
}: PillarMomentsProps) {
  return (
    <section className="bg-peach py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <div className="max-w-3xl text-center lg:text-left">
          <h2 className="font-display text-3xl font-bold text-secondary lg:text-4xl">
            {title}
          </h2>
          {support ? (
            <RichText
              as="p"
              className="mt-3 text-muted-foreground lg:text-lg"
            >
              {support}
            </RichText>
          ) : null}
        </div>

        {images?.length ? (
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {images.slice(0, 4).map((item) => (
              <SafeImage
                key={item.src + item.alt}
                src={item.src}
                alt={item.alt}
                aspectClassName="aspect-[4/3]"
                frameClassName="shadow-[var(--shadow-card)]"
                sizes="(max-width: 1024px) 50vw, 25vw"
                quality={65}
              />
            ))}
          </div>
        ) : null}

        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 md:snap-none [&::-webkit-scrollbar]:hidden">
          {items.map((item, index) => {
            const Icon = icons[index % icons.length]
            return (
              <article
                key={item.title}
                className="w-[85%] shrink-0 snap-center rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)] md:w-auto md:shrink"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-ui text-base font-semibold text-secondary">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
