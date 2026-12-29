import { useId, useState } from "react"

import { Button, Carousel, cx, Icon, type ImageAsset, Media, Modal, Section, SectionHeader, type Surface } from "../ds"

export const imageVariations = ["single", "slider", "grid", "masonry", "lightbox"] as const
export type ImageVariation = (typeof imageVariations)[number]

export type ImageItem = {
  image: ImageAsset
  caption?: string
}

export type ImageLabels = {
  // Accessible name of a lightbox thumbnail: "Open image: Team at the offsite".
  open?: (name: string) => string
  previous?: string
  next?: string
  close?: string
  // Lightbox counter: "2 of 6".
  count?: (index: number, total: number) => string
  // Names the slider when there is no title.
  slider?: string
}

export type ImageProps = {
  id?: string
  surface?: Surface
  variation?: ImageVariation
  eyebrow?: string
  title?: string
  description?: string
  headingLevel?: "h1" | "h2"
  // The single variation shows the first image; the others show them all.
  images: ImageItem[]
  // One caption under the whole block ("Select an image to open it in a lightbox.").
  caption?: string
  labels?: ImageLabels
}

const defaultLabels: Required<ImageLabels> = {
  open: (name) => `Open image: ${name}`,
  previous: "Previous image",
  next: "Next image",
  close: "Close",
  count: (index, total) => `${index} of ${total}`,
  slider: "Image gallery",
}

// Placeholder shapes for the masonry wall, in the order the Figma frames stack them (CSS columns fill top to bottom):
// a tall, short, short, tall rhythm in the single mobile column, six shapes across the three desktop columns.
const masonryShapesMobile = ["aspect-15/8", "aspect-3/1", "aspect-3/1", "aspect-15/8"]
const masonryShapes = ["md:aspect-6/5", "md:aspect-2/1", "md:aspect-2/1", "md:aspect-6/5", "md:aspect-3/2", "md:aspect-3/2"]

function Caption({ children, className }: { children: string; className?: string }) {
  return <p className={cx("type-caption text-center text-text-secondary on-dark:text-inherit", className)}>{children}</p>
}

export function Image({ id, surface = "page", variation = "single", eyebrow, title, description, headingLevel = "h2", images, caption, labels }: ImageProps) {
  const l = { ...defaultLabels, ...labels }
  const headingId = useId()
  const [open, setOpen] = useState<number | null>(null)
  const nameOf = (item: ImageItem, index: number) => item.caption || item.image.alt || l.count(index + 1, images.length)

  let body
  if (variation === "single") {
    const [item] = images
    body = item ? (
      <figure className="flex flex-col gap-12">
        <Media className="aspect-15/16 md:aspect-15/8" image={item.image} ratio="auto" />
        {item.caption || caption ? (
          <figcaption className="type-caption text-center text-text-secondary on-dark:text-inherit">{item.caption ?? caption}</figcaption>
        ) : null}
      </figure>
    ) : null
  } else if (variation === "slider") {
    body = (
      <Carousel aria-labelledby={title ? headingId : undefined} label={title ? undefined : l.slider}>
        {images.map((item, index) => (
          <figure className="flex flex-col gap-12" key={index}>
            <Media className="aspect-16/15 md:aspect-15/7" image={item.image} ratio="auto" />
            {item.caption ? <figcaption className="type-caption text-center text-text-secondary on-dark:text-inherit">{item.caption}</figcaption> : null}
          </figure>
        ))}
      </Carousel>
    )
  } else if (variation === "grid") {
    body = (
      <ul className="grid grid-cols-2 gap-x-16 gap-y-24 md:grid-cols-3 md:gap-24">
        {images.map((item, index) => (
          <li key={index}>
            <figure className="flex flex-col gap-12">
              <Media className="aspect-57/56 md:aspect-11/8" image={item.image} ratio="auto" />
              {item.caption ? <figcaption className="type-caption text-text-secondary on-dark:text-inherit">{item.caption}</figcaption> : null}
            </figure>
          </li>
        ))}
      </ul>
    )
  } else if (variation === "masonry") {
    body = (
      <ul className="columns-1 gap-24 md:columns-3">
        {images.map((item, index) => {
          const known = item.image.width && item.image.height
          return (
            <li className="mb-24 break-inside-avoid" key={index}>
              <figure className="flex flex-col gap-12">
                {/* A real image keeps its own proportions; placeholders follow the Figma rhythm. */}
                <div
                  style={
                    known
                      ? {
                          aspectRatio: `${item.image.width} / ${item.image.height}`,
                        }
                      : undefined
                  }
                >
                  <Media className={known ? "h-full" : cx(masonryShapesMobile[index % masonryShapesMobile.length], masonryShapes[index % masonryShapes.length])} image={item.image} ratio="auto" />
                </div>
                {item.caption ? <figcaption className="type-caption text-text-secondary on-dark:text-inherit">{item.caption}</figcaption> : null}
              </figure>
            </li>
          )
        })}
      </ul>
    )
  } else {
    const current = open === null ? null : images[open]
    body = (
      <>
        <ul className="grid grid-cols-1 gap-24 md:grid-cols-3">
          {images.map((item, index) => (
            <li key={index}>
              <button
                aria-haspopup="dialog"
                aria-label={l.open(nameOf(item, index))}
                className="group relative flex w-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                onClick={() => setOpen(index)}
                type="button"
              >
                <Media className="aspect-9/4 md:aspect-11/8" image={item.image} ratio="auto" />
                {/* Looks like the secondary icon button; the whole thumbnail is the control. */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 m-auto flex size-icon-button-size-large items-center justify-center rounded-icon-button border border-icon-button-secondary-border-default bg-surface text-icon-button-secondary-icon-default transition-colors group-hover:bg-icon-button-secondary-bg-hover motion-reduce:transition-none"
                >
                  <Icon name="search" size={24} />
                </span>
              </button>
            </li>
          ))}
        </ul>
        {/* Always mounted, so closing it hands focus back to the thumbnail that opened it. */}
        <Modal
          closeLabel={l.close}
          footer={
            current && open !== null && images.length > 1 ? (
              <div className="flex w-full items-center justify-between gap-8">
                <Button
                  aria-label={l.previous}
                  icon="chevron-left"
                  iconOnly
                  onClick={() => setOpen((open - 1 + images.length) % images.length)}
                  variant="secondary"
                />
                <p aria-live="polite" className="type-label-m text-text-primary">
                  {l.count(open + 1, images.length)}
                </p>
                <Button aria-label={l.next} icon="chevron-right" iconOnly onClick={() => setOpen((open + 1) % images.length)} variant="secondary" />
              </div>
            ) : undefined
          }
          onClose={() => setOpen(null)}
          open={current !== null}
          size="large"
          title={current && open !== null ? nameOf(current, open) : ""}
        >
          {current ? <Media className={current.image.src ? undefined : "aspect-4/3"} image={current.image} priority ratio="auto" /> : null}
        </Modal>
      </>
    )
  }

  return (
    <Section aria-labelledby={title ? headingId : undefined} id={id} surface={surface}>
      <div className={cx("flex flex-col", title ? "gap-48" : "gap-12")}>
        {title ? <SectionHeader description={description} eyebrow={eyebrow} headingId={headingId} headingLevel={headingLevel} title={title} /> : null}
        {body}
        {caption && variation !== "single" ? <Caption>{caption}</Caption> : null}
      </div>
    </Section>
  )
}
