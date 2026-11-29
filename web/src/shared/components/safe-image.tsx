import Image, { type ImageProps } from "next/image"
import { cn } from "@/shared/lib/utils"

type SafeImageProps = Omit<ImageProps, "alt"> & {
  alt: string
  aspectClassName?: string
  frameClassName?: string
}

export function SafeImage({
  alt,
  aspectClassName = "aspect-[4/3]",
  frameClassName,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
  quality = 70,
  ...props
}: SafeImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-peach",
        aspectClassName,
        frameClassName
      )}
    >
      <Image
        alt={alt}
        className={cn("object-cover", className)}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        {...props}
      />
    </div>
  )
}
