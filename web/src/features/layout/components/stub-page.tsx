export default function StubPage({ title }: { title: string }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 text-center lg:px-12 lg:text-left">
      <h1 className="font-display text-3xl font-bold text-secondary">{title}</h1>
      <p className="mt-3 text-muted-foreground">
        Esta sección se construye en la siguiente unidad del plan de fase 1.
      </p>
    </section>
  )
}
