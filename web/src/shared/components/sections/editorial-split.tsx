import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { RichText } from "@/shared/components/rich-text"
import { SafeImage } from "@/shared/components/safe-image"
import { SectionEyebrow } from "@/shared/components/ui/section-eyebrow"
import { WhatsAppCta } from "@/shared/components/whatsapp-cta"
import { buttonVariants } from "@/shared/components/ui/button"
import { cn } from "@/shared/lib/utils"

type Pulse = { label: string; text: string }

type GalleryImage = { src: string; alt: string }

type EditorialCta = {
  label: string
  href: string
  /** Prefills WhatsApp when CTA is external WhatsApp */
  message?: string
}

type EditorialSplitProps = {
  variant?: "overlay" | "side" | "dark" | "gallery"
  /** Media column side for side / dark / gallery. Default left. */
  imagePosition?: "left" | "right"
  headline: string
  eyebrow?: string
  quote?: string
  /** One or more body paragraphs */
  body: string | readonly string[]
  /** Short orange-dot bullets under the body */
  bullets?: readonly string[]
  pulses?: readonly Pulse[]
  cta?: EditorialCta
  /** Single media (overlay / side / dark) */
  image?: { src: string; alt: string }
  /** Collage (gallery) — prefer 4 images */
  images?: readonly GalleryImage[]
}

function isWhatsAppHref(href: string) {
  return href.includes("wa.me") || href.includes("whatsapp.com")
}

function EditorialCtaButton({ cta }: { cta: EditorialCta }) {
  if (cta.message || isWhatsAppHref(cta.href)) {
    return (
      <WhatsAppCta
        size="lg"
        label={cta.label}
        message={cta.message}
        showArrow
        className="mt-6"
      />
    )
  }

  if (cta.href.startsWith("http")) {
    return (
      <a
        href={cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "outline" }), "mt-6")}
      >
        {cta.label}
        <ArrowRight />
      </a>
    )
  }

  return (
    <Link
      href={cta.href}
      className={cn(buttonVariants({ variant: "outline" }), "mt-6")}
    >
      {cta.label}
      <ArrowRight />
    </Link>
  )
}

function BodyCopy({ body }: { body: string | readonly string[] }) {
  const paragraphs = typeof body === "string" ? [body] : body

  return (
    <div className="mt-4 space-y-3 text-muted-foreground">
      {paragraphs.map((paragraph) => (
        <RichText key={paragraph.slice(0, 48)} as="p">
          {paragraph}
        </RichText>
      ))}
    </div>
  )
}

function CopyBlock({
  eyebrow,
  quote,
  headline,
  body,
  bullets,
  pulses,
  cta,
  framed,
}: {
  eyebrow?: string
  quote?: string
  headline: string
  body: string | readonly string[]
  bullets?: readonly string[]
  pulses?: readonly Pulse[]
  cta?: EditorialCta
  framed?: boolean
}) {
  const lead = eyebrow ?? quote

  const content = (
    <>
      {lead ? <SectionEyebrow>{lead}</SectionEyebrow> : null}
      <h2
        className={cn(
          "font-display text-3xl font-bold text-secondary lg:text-4xl",
          lead ? "mt-2" : null
        )}
      >
        {headline}
      </h2>
      <BodyCopy body={body} />
      {bullets?.length ? (
        <ol className="mt-5 flex flex-col gap-4 text-left">
          {bullets.map((item, index) => (
            <li key={item} className="flex gap-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-ui text-sm font-bold text-primary-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <RichText as="p" className="text-muted-foreground">
                {item}
              </RichText>
            </li>
          ))}
        </ol>
      ) : null}
      {pulses?.length ? (
        <ol className="mt-6 flex flex-col gap-4">
          {pulses.map((pulse, index) => (
            <li key={pulse.label} className="flex gap-4 text-left">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-ui text-sm font-bold text-primary-foreground">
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
      {cta ? <EditorialCtaButton cta={cta} /> : null}
    </>
  )

  if (framed) {
    return (
      <div className="rounded-xl bg-card p-6 shadow-[var(--shadow-card)] lg:p-8">
        {content}
      </div>
    )
  }

  return <div className="text-center lg:text-left">{content}</div>
}

/** Subtle height variation without aggressive offsets */
const galleryAspects = [
  "aspect-[4/3]",
  "aspect-[5/4]",
  "aspect-[5/4]",
  "aspect-[4/3]",
] as const

export function EditorialSplit({
  variant = "overlay",
  imagePosition = "left",
  headline,
  eyebrow,
  quote,
  body,
  bullets,
  pulses,
  cta,
  image,
  images,
}: EditorialSplitProps) {
  const mediaFirst = imagePosition === "left"

  if (variant === "gallery" && images?.length) {
    const copy = (
      <CopyBlock
        eyebrow={eyebrow}
        headline={headline}
        body={body}
        bullets={bullets}
        pulses={pulses}
        cta={cta}
      />
    )
    const collage = (
      <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-3 sm:gap-4 lg:max-w-none">
        {images.slice(0, 4).map((item, index) => (
          <SafeImage
            key={item.src + item.alt}
            src={item.src}
            alt={item.alt}
            aspectClassName={galleryAspects[index % galleryAspects.length]}
            frameClassName="shadow-[var(--shadow-card)]"
            sizes="(max-width: 1024px) 50vw, 25vw"
            quality={65}
          />
        ))}
      </div>
    )

    return (
      <section className="bg-cream py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:gap-14 lg:px-12">
          {mediaFirst ? (
            <>
              {collage}
              {copy}
            </>
          ) : (
            <>
              {copy}
              {collage}
            </>
          )}
        </div>
      </section>
    )
  }

  const panel = (
    <CopyBlock
      eyebrow={eyebrow}
      quote={quote}
      headline={headline}
      body={body}
      bullets={bullets}
      pulses={pulses}
      cta={cta}
      framed
    />
  )

  if (variant === "overlay" && image) {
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

  if (variant === "dark" && image) {
    const media = (
      <SafeImage
        src={image.src}
        alt={image.alt}
        aspectClassName="aspect-[4/3]"
      />
    )
    const copy = (
      <div className="text-cream [&_h2]:text-cream [&_p]:text-cream/80 [&_.text-muted-foreground]:text-cream/75 [&_.text-secondary]:text-cream">
        <CopyBlock
          eyebrow={eyebrow}
          quote={quote}
          headline={headline}
          body={body}
          bullets={bullets}
          pulses={pulses}
          cta={cta}
        />
      </div>
    )

    return (
      <section className="bg-secondary py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:px-12">
          {mediaFirst ? (
            <>
              {media}
              {copy}
            </>
          ) : (
            <>
              {copy}
              {media}
            </>
          )}
        </div>
      </section>
    )
  }

  const sideMedia = image ? (
    <SafeImage
      src={image.src}
      alt={image.alt}
      aspectClassName="aspect-[4/3]"
    />
  ) : null

  return (
    <section className="bg-cream py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-2 lg:px-12">
        {mediaFirst ? (
          <>
            {sideMedia}
            {panel}
          </>
        ) : (
          <>
            {panel}
            {sideMedia}
          </>
        )}
      </div>
    </section>
  )
}
