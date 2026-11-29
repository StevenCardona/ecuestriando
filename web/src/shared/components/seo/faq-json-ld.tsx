type FaqItem = {
  question: string
  answer: string
}

/** FAQPage JSON-LD for pages that render FaqList. */
export function FaqJsonLd({ items }: { items: readonly FaqItem[] }) {
  if (!items.length) return null

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
