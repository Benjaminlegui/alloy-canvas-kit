import { useId } from "react"

import { Avatar, Carousel, cx, Icon, Section, SectionHeader, type Surface } from "../ds"
import { ClickToPlay, type VideoSource } from "./Video"

export const testimonialsVariations = ["grid", "carousel", "featured", "ratings", "masonry", "video"] as const
export type TestimonialsVariation = (typeof testimonialsVariations)[number]

export type Testimonial = {
  // The quote itself, without quotation marks: the block adds them.
  quote: string
  name: string
  role?: string
  company?: string
  // The author's photo. Without it the avatar shows their initials.
  avatar?: string
  // 1 to 5, shown by the ratings variation.
  rating?: number
  // The video variation: a YouTube/Vimeo embed URL or a self-hosted file, loaded only after the play click.
  embedUrl?: string
  video?: VideoSource
}

export type TestimonialsLabels = {
  // Read after the stars: "Rated 5 out of 5".
  rating?: (rating: number) => string
  // Play button and video title: "Play video: Priya Nair".
  play?: string
  // Names the carousel when there is no title.
  carousel?: string
}

export type TestimonialsProps = {
  id?: string
  surface?: Surface
  variation?: TestimonialsVariation
  eyebrow?: string
  title?: string
  description?: string
  headingLevel?: "h1" | "h2"
  // The featured variation shows the first one.
  testimonials: Testimonial[]
  labels?: TestimonialsLabels
}

const defaultLabels: Required<TestimonialsLabels> = {
  rating: (rating) => `Rated ${rating} out of 5`,
  play: "Play video",
  carousel: "Testimonials",
}

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(", ")

function Attribution({ item, muted = "text-text-secondary" }: { item: Testimonial; muted?: string }) {
  const detail = join(item.role, item.company)
  return (
    <figcaption className="flex items-center gap-12">
      <Avatar decorative name={item.name} src={item.avatar} />
      <div className="flex flex-col">
        <p className="type-label-l">{item.name}</p>
        {detail ? <p className={cx("type-body-s", muted)}>{detail}</p> : null}
      </div>
    </figcaption>
  )
}

function Stars({ rating, label }: { rating: number; label: string }) {
  const value = Math.max(0, Math.min(5, Math.round(rating)))
  return (
    <p className="flex items-center gap-4">
      {Array.from({ length: 5 }, (_, index) => (
        <Icon className={index < value ? "text-text-primary" : "text-text-disabled"} key={index} name="star" size={20} />
      ))}
      <span className="sr-only">{label}</span>
    </p>
  )
}

// A card on the surface color. It stays light on dark sections, so its text switches back with data-tone.
function Tile({ item, variation, l, className }: { item: Testimonial; variation: TestimonialsVariation; l: Required<TestimonialsLabels>; className?: string }) {
  return (
    <figure className={cx("flex flex-col items-start gap-24 rounded-lg border border-border-default bg-surface p-24 text-text-primary", className)} data-tone="light">
      {variation === "video" ? (
        <ClickToPlay embedUrl={item.embedUrl} label={l.play} video={item.video} videoTitle={item.name} />
      ) : null}
      {variation === "ratings" && item.rating !== undefined ? <Stars label={l.rating(item.rating)} rating={item.rating} /> : null}
      <blockquote className="type-body-l">
        <p>“{item.quote}”</p>
      </blockquote>
      <Attribution item={item} />
    </figure>
  )
}

export function Testimonials({
  id,
  surface = "page",
  variation = "grid",
  eyebrow,
  title,
  description,
  headingLevel = "h2",
  testimonials,
  labels,
}: TestimonialsProps) {
  const l = { ...defaultLabels, ...labels }
  const headingId = useId()
  const [first] = testimonials

  let body
  if (variation === "carousel") {
    body = (
      <div className="mx-auto w-full max-w-3xl">
        <Carousel aria-labelledby={title ? headingId : undefined} label={title ? undefined : l.carousel}>
          {testimonials.map((item, index) => (
            <Tile item={item} key={index} l={l} variation={variation} />
          ))}
        </Carousel>
      </div>
    )
  } else if (variation === "featured") {
    const muted = surface === "page" || surface === "subtle" ? "text-text-secondary" : ""
    body = first ? (
      <figure className="mx-auto flex w-full max-w-4xl flex-col items-center gap-24 text-center">
        <blockquote className="type-h3">
          <p>“{first.quote}”</p>
        </blockquote>
        <div className="text-left">
          <Attribution item={first} muted={muted} />
        </div>
      </figure>
    ) : null
  } else if (variation === "masonry") {
    body = (
      <ul className="columns-1 gap-24 md:columns-3">
        {testimonials.map((item, index) => (
          <li className="mb-24 break-inside-avoid last:mb-0 md:last:mb-24" key={index}>
            <Tile item={item} l={l} variation={variation} />
          </li>
        ))}
      </ul>
    )
  } else {
    body = (
      <ul className="grid grid-cols-1 items-start gap-24 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <li key={index}>
            <Tile item={item} l={l} variation={variation} />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <Section aria-labelledby={title ? headingId : undefined} id={id} surface={surface}>
      <div className="flex flex-col gap-32 md:gap-48">
        {title ? (
          <SectionHeader align="center" description={description} eyebrow={eyebrow} headingId={headingId} headingLevel={headingLevel} title={title} />
        ) : null}
        {body}
      </div>
    </Section>
  )
}
