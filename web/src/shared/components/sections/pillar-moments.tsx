import { BookOpen, HeartHandshake, Sparkles } from "lucide-react"

type Pillar = {
  title: string
  description: string
}

type PillarMomentsProps = {
  title: string
  items: readonly Pillar[]
}

const icons = [BookOpen, HeartHandshake, Sparkles]

export function PillarMoments({ title, items }: PillarMomentsProps) {
  return (
    <section className="bg-peach py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
          {title}
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = icons[index % icons.length]
            return (
              <article
                key={item.title}
                className="text-center lg:text-left"
              >
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/15 text-primary lg:mx-0">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-ui text-lg font-semibold text-secondary">
                  {item.title}
                </h3>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
