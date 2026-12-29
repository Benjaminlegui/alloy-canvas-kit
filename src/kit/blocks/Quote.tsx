import { Avatar, Carousel, cx, Section, type Surface } from "../ds"

export const quoteVariations = ["standard", "large", "photo", "rotating"] as const
export type QuoteVariation = (typeof quoteVariations)[number]

export type QuoteItem = {
  // The quote itself, without quotation marks: the block adds them.
  quote: string
  name: string
  role?: string
  company?: string
  // The author's photo. Without it the avatar shows their initials (the photo variation shows the image placeholder).
  avatar?: string
}

export type QuoteProps = {
  id?: string
  surface?: Surface
  variation?: QuoteVariation
  // One quote, or several for the rotating variation (the others show the first).
  quotes: QuoteItem[]
  // Names the rotating set for screen readers.
  label?: string
  // Seconds between quotes in the rotating variation.
  interval?: number
}

const join = (...parts: (string | undefined)[]) => parts.filter(Boolean).join(", ")

function QuoteFigure({ item, variation, muted }: { item: QuoteItem; variation: QuoteVariation; muted: string }) {
  const detail = join(item.role, item.company)
  return (
    <figure className={cx("mx-auto flex w-full flex-col items-center gap-24 text-center", variation === "large" ? "max-w-5xl" : "max-w-4xl")}>
      <blockquote className={variation === "large" ? "type-h1" : "type-h3"}>
        <p>“{item.quote}”</p>
      </blockquote>
      <figcaption>
        {variation === "large" ? (
          <p className="type-label-l">{join(item.name, item.company)}</p>
        ) : variation === "photo" ? (
          <div className="flex flex-col items-center gap-8">
            <Avatar decorative name={item.name} size="large" src={item.avatar} type="image" />
            <p className="type-label-l">{item.name}</p>
            {detail ? <p className={cx("type-body-s", muted)}>{detail}</p> : null}
          </div>
        ) : (
          <div className="flex items-center gap-12 text-left">
            <Avatar decorative name={item.name} src={item.avatar} />
            <div className="flex flex-col">
              <p className="type-label-l">{item.name}</p>
              {detail ? <p className={cx("type-body-s", muted)}>{detail}</p> : null}
            </div>
          </div>
        )}
      </figcaption>
    </figure>
  )
}

export function Quote({ id, surface = "page", variation = "standard", quotes, label = "Quotes", interval = 8 }: QuoteProps) {
  // The role is secondary text on neutral surfaces; on colored ones it keeps the surface's text color.
  const muted = surface === "page" || surface === "subtle" ? "text-text-secondary" : ""
  const [first] = quotes
  return (
    <Section id={id} surface={surface}>
      {variation === "rotating" && quotes.length > 1 ? (
        <Carousel autoplay interval={interval * 1000} label={label} loop>
          {quotes.map((item, index) => (
            <QuoteFigure item={item} key={index} muted={muted} variation="standard" />
          ))}
        </Carousel>
      ) : first ? (
        <QuoteFigure item={first} muted={muted} variation={variation === "rotating" ? "standard" : variation} />
      ) : null}
    </Section>
  )
}
