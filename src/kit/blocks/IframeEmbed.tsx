import { useId, useState } from "react"

import { Icon, Section, SectionHeader, type Surface, cx } from "../ds"

export const iframeEmbedVariations = ["responsive", "full-width", "fixed-height", "loading"] as const
export type IframeEmbedVariation = (typeof iframeEmbedVariations)[number]

export const iframeEmbedRatios = ["16/9", "4/3", "1/1", "5/2", "21/9"] as const
export type IframeEmbedRatio = (typeof iframeEmbedRatios)[number]

const ratioClass: Record<IframeEmbedRatio, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-4/3",
  "1/1": "aspect-square",
  "5/2": "aspect-5/2",
  "21/9": "aspect-21/9",
}

export type IframeEmbedProps = {
  id?: string
  surface?: Surface
  variation?: IframeEmbedVariation
  eyebrow?: string
  title?: string
  headingLevel?: "h1" | "h2"
  description?: string
  // The page to embed. Without it the placeholder shows.
  src?: string
  // Names the iframe for screen readers: say what it holds ("Pricing calculator").
  embedTitle: string
  // Shape of the responsive and loading wrappers.
  ratio?: IframeEmbedRatio
  // Fixed-height variation: the visible height in px, and optionally the embed's full height when it does not
  // scroll on its own (the wrapper then scrolls).
  height?: number
  contentHeight?: number
  caption?: string
  allow?: string
  // Placeholder copy shown while there is no src.
  placeholderTitle?: string
  placeholderText?: string
  loadingLabel?: string
}

export function IframeEmbed({
  id,
  surface = "page",
  variation = "responsive",
  headingLevel = "h2",
  src,
  embedTitle,
  ratio = "16/9",
  height = 400,
  contentHeight,
  caption,
  allow,
  placeholderTitle = "Embedded content",
  placeholderText,
  loadingLabel = "Loading embedded content",
  ...header
}: IframeEmbedProps) {
  const headingId = useId()
  const [loaded, setLoaded] = useState(false)
  const fullWidth = variation === "full-width"
  const fixed = variation === "fixed-height"
  // The loading variation shows its spinner until the iframe's load event; without a src it stays in that state.
  const showLoading = variation === "loading" && !loaded

  const frame = (
    <div
      aria-busy={showLoading || undefined}
      className={cx(
        "relative w-full bg-bg-subtle",
        !fullWidth && "rounded-lg border border-border-default",
        fullWidth ? "aspect-39/32 overflow-clip md:aspect-9/4" : fixed ? "overflow-y-auto" : cx("overflow-clip", ratioClass[ratio]),
      )}
      // Fixed height is content data from the CMS, not a look.
      style={fixed ? { height } : undefined}
    >
      {src ? (
        <iframe
          allow={allow}
          className={cx("block w-full border-0", fixed && contentHeight ? "" : "absolute inset-0 h-full")}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          src={src}
          style={fixed && contentHeight ? { height: contentHeight } : undefined}
          title={embedTitle}
        />
      ) : null}
      {showLoading ? (
        <div aria-live="polite" className="absolute inset-0 flex flex-col items-center justify-center gap-8 bg-bg-subtle text-text-secondary" role="status">
          <span className="animate-spin motion-reduce:animate-none">
            <Icon name="progress-activity" size={20} />
          </span>
          <p className="type-body-s">{loadingLabel}</p>
        </div>
      ) : !src ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 p-24 text-center">
          <Icon className="text-text-secondary" name="open-in-new" size={20} />
          <p className="type-label-l text-text-primary">{placeholderTitle}</p>
          {placeholderText ? <p className="type-body-s text-text-secondary">{placeholderText}</p> : null}
        </div>
      ) : null}
    </div>
  )

  const figure = (
    <figure className="flex flex-col gap-16">
      {fullWidth ? (
        // Full bleed: the embed breaks out of the content width and the section padding.
        <div className={cx("relative left-1/2 w-screen -translate-x-1/2", !header.title && "-mt-layout-section-padding", !caption && "-mb-layout-section-padding")}>
          {frame}
        </div>
      ) : (
        frame
      )}
      {caption ? <figcaption className="text-center type-caption text-text-secondary on-dark:text-inverse-text-hover">{caption}</figcaption> : null}
    </figure>
  )

  return (
    <Section id={id} surface={surface} aria-labelledby={header.title ? headingId : undefined}>
      <div className="flex flex-col gap-48">
        {header.title ? <SectionHeader {...header} headingId={headingId} headingLevel={headingLevel} title={header.title} /> : null}
        {figure}
      </div>
    </Section>
  )
}
