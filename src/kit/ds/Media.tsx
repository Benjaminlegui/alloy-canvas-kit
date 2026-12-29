import { Icon } from "./Icon"
import { cx } from "./cx"

// An image from the content. Without a src it draws the design system's placeholder: the subtle fill with the
// image glyph in the middle, as every image slot in the Figma blocks does.
export type ImageAsset = {
  src?: string
  // Describe what the image shows. An empty string marks it decorative.
  alt: string
  width?: number
  height?: number
}

export const mediaRatios = ["16/9", "4/3", "3/2", "1/1", "2/1", "3/4", "auto"] as const
export type MediaRatio = (typeof mediaRatios)[number]

const ratioClass: Record<MediaRatio, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-4/3",
  "3/2": "aspect-3/2",
  "1/1": "aspect-square",
  "2/1": "aspect-2/1",
  "3/4": "aspect-3/4",
  auto: "",
}

// The placeholder fill. Subtle is the page default; pressed is for media on a subtle tile (Bento Grid), where the
// subtle fill would vanish. On dark surfaces pressed switches to the inverse hover fill and inverse text.
export const mediaTones = ["subtle", "pressed"] as const
export type MediaTone = (typeof mediaTones)[number]

const toneClasses: Record<MediaTone, string> = {
  subtle: "bg-bg-subtle text-text-secondary",
  pressed: "bg-bg-pressed text-text-secondary on-dark:bg-inverse-bg-hover on-dark:text-inverse-text-hover",
}

export type MediaProps = {
  image: ImageAsset
  ratio?: MediaRatio
  // Rounded corners (radius lg) or square, for full-bleed images.
  rounded?: boolean
  // Lazy unless the image is above the fold (the first block of a page).
  priority?: boolean
  tone?: MediaTone
  className?: string
}

export function Media({ image, ratio = "16/9", rounded = true, priority = false, tone = "subtle", className }: MediaProps) {
  const frame = cx("relative w-full overflow-clip", toneClasses[tone], ratioClass[ratio], rounded && "rounded-lg", className)
  if (!image.src) {
    return (
      <div className={cx(frame, "flex items-center justify-center", ratio === "auto" && "h-full")} role={image.alt ? "img" : undefined} aria-label={image.alt || undefined}>
        <Icon name="image" size={24} />
      </div>
    )
  }
  return (
    <div className={frame}>
      <img
        alt={image.alt}
        className="size-full object-cover"
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        src={image.src}
        width={image.width}
      />
    </div>
  )
}
