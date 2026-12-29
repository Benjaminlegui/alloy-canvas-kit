import { Button, type ButtonSize, type ButtonVariant } from "./Button"
import { Eyebrow } from "./Eyebrow"
import { Heading, type HeadingLevel, type HeadingSize } from "./Heading"
import { cx } from "./cx"

export type Action = {
  label: string
  href: string
  // The first action defaults to primary, the second to secondary.
  variant?: ButtonVariant
}

// Default is a section intro (Figma "Intro" frames, hero, call to action): 12 from the eyebrow to the title, 24 from
// the title to the description and to the actions. Compact is a text column beside media (Media & Text, Spotlight,
// Page Header): 16 between everything.
export const sectionHeaderSpacings = ["default", "compact"] as const
export type SectionHeaderSpacing = (typeof sectionHeaderSpacings)[number]

export const sectionHeaderActionSizes = ["large", "medium"] as const
export type SectionHeaderActionSize = Extract<ButtonSize, (typeof sectionHeaderActionSizes)[number]>

export type SectionHeaderProps = {
  eyebrow?: string
  title: string
  description?: string
  primaryAction?: Action
  secondaryAction?: Action
  headingLevel?: Extract<HeadingLevel, "h1" | "h2" | "h3">
  headingSize?: Extract<HeadingSize, "display" | "h1" | "h2" | "h3" | "h4">
  headingId?: string
  align?: "left" | "center"
  spacing?: SectionHeaderSpacing
  // Most blocks use Large buttons; Media & Text uses Medium.
  actionSize?: SectionHeaderActionSize
  className?: string
}

// Eyebrow and description are secondary text: text/secondary on light surfaces, inverse/text-hover on dark ones.
const secondaryText = "text-text-secondary on-dark:text-inverse-text-hover"

export function SectionHeader({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  headingLevel = "h2",
  headingSize,
  headingId,
  align = "left",
  spacing = "default",
  actionSize = "large",
  className,
}: SectionHeaderProps) {
  const compact = spacing === "compact"
  const heading = (
    <Heading as={headingLevel} id={headingId} size={headingSize}>
      {title}
    </Heading>
  )
  return (
    <div
      className={cx(
        "flex max-w-3xl flex-col",
        compact ? "gap-16" : "gap-24",
        align === "center" && "mx-auto items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <div className={cx("flex flex-col", compact ? "gap-16" : "gap-12", align === "center" && "items-center")}>
          <Eyebrow className={secondaryText}>{eyebrow}</Eyebrow>
          {heading}
        </div>
      ) : (
        heading
      )}
      {description && <p className={cx("type-body-l", secondaryText)}>{description}</p>}
      {(primaryAction || secondaryAction) && (
        <div className={cx("flex flex-col gap-12 sm:flex-row", align === "center" && "justify-center")}>
          {primaryAction && (
            <Button href={primaryAction.href} size={actionSize} variant={primaryAction.variant}>
              {primaryAction.label}
            </Button>
          )}
          {secondaryAction && (
            <Button href={secondaryAction.href} size={actionSize} variant={secondaryAction.variant ?? "secondary"}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
