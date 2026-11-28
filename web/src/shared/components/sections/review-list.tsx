type Review = {
  quote: string
  name: string
  source: string
}

type ReviewListProps = {
  title: string
  support?: string
  emptyMessage: string
  items: readonly Review[]
}

export function ReviewList({
  title,
  support,
  emptyMessage,
  items,
}: ReviewListProps) {
  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-12">
        <h2 className="text-center font-display text-3xl font-bold text-secondary lg:text-left lg:text-4xl">
          {title}
        </h2>
        {support ? (
          <p className="mt-3 text-center text-muted-foreground lg:text-left">
            {support}
          </p>
        ) : null}

        {items.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted-foreground">
            {emptyMessage}
          </div>
        ) : (
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {items.map((item) => (
              <blockquote
                key={`${item.name}-${item.source}`}
                className="rounded-xl bg-card p-5 shadow-[var(--shadow-card)]"
              >
                <p className="text-secondary">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-4 font-ui text-sm font-semibold text-muted-foreground">
                  {item.name} · {item.source}
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
