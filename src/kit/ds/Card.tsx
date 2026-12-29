import type { ReactNode } from "react"

import { cx } from "./cx"
import { Heading, type HeadingLevel } from "./Heading"

// Read by the component library page. Interactive is not a prop: a card with href is interactive.
export const cardTypes = ["static", "interactive"] as const

export type CardType = (typeof cardTypes)[number]

type CardContent = {
  title: string
  // The HTML level of the title. Pick it from the page outline; the look stays H5.
  titleAs?: HeadingLevel
  eyebrow?: string
  // Supporting copy, one or two lines.
  description?: ReactNode
  // An image or video. It fills the 2:1 media frame.
  media?: ReactNode
  className?: string
}

type StaticCardProps = CardContent & {
  href?: undefined
  // The card's own actions, usually small secondary and ghost Buttons.
  footer?: ReactNode
}

type InteractiveCardProps = CardContent & {
  // Makes the whole card one link. An interactive card holds no other controls, so it has no footer.
  href: string
  footer?: never
}

export type CardProps = StaticCardProps | InteractiveCardProps

export function Card(props: CardProps) {
  const { title, titleAs = "h3", eyebrow, description, media, href, className } = props
  const footer = href === undefined ? props.footer : null

  const content = (
    <>
      {media ? (
        <div className="flex aspect-2/1 w-full shrink-0 items-center justify-center overflow-clip bg-bg-subtle text-text-secondary [&>img]:size-full [&>img]:object-cover [&>video]:size-full [&>video]:object-cover">
          {media}
        </div>
      ) : null}
      <div className={cx("flex w-full flex-col gap-4 px-24 pt-24", !description && "pb-24")}>
        {eyebrow ? <p className="type-preheader text-text-secondary">{eyebrow}</p> : null}
        <Heading as={titleAs} size="h5">
          {title}
        </Heading>
      </div>
      {description ? <div className="w-full px-24 pt-8 pb-24 type-body-m text-text-secondary">{description}</div> : null}
      {footer ? <div className="flex w-full flex-wrap gap-8 px-24 pb-24">{footer}</div> : null}
    </>
  )

  const base = "flex flex-col items-start overflow-clip rounded-lg border bg-surface text-text-primary"

  if (href !== undefined) {
    return (
      <a
        className={cx(
          base,
          "border-border-default transition-colors hover:border-border-strong hover:bg-bg-subtle focus-visible:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none",
          className,
        )}
        href={href}
      >
        {content}
      </a>
    )
  }

  return <article className={cx(base, "border-border-default", className)}>{content}</article>
}

// Deprecated aliases kept so existing imports still resolve. Figma has one card layout.
/** @deprecated Figma has one card layout. */
export const cardLayouts = ["vertical"] as const
/** @deprecated Figma has one card layout. */
export type CardLayout = (typeof cardLayouts)[number]
