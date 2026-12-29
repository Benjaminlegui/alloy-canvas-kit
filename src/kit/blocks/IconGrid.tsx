import { useId } from "react"

import { type Action, Button, cx, Heading, Icon, type IconName, Section, SectionHeader, type Surface } from "../ds"

export const iconGridVariations = ["three-column", "four-column", "two-column", "with-links", "dividers"] as const
export type IconGridVariation = (typeof iconGridVariations)[number]

export type IconGridItem = {
  icon: IconName
  title: string
  // Not shown in the four-column compact layout.
  description?: string
  // Shown as a link under the description in the with-links variation.
  link?: Action
}

export type IconGridProps = {
  id?: string
  surface?: Surface
  variation?: IconGridVariation
  eyebrow?: string
  title: string
  headingLevel?: "h1" | "h2"
  description?: string
  items: IconGridItem[]
}

const gridClasses: Record<IconGridVariation, string> = {
  "three-column": "grid gap-24 md:grid-cols-3",
  "four-column": "grid grid-cols-2 gap-24 md:grid-cols-4",
  "two-column": "grid gap-24 md:grid-cols-2 md:gap-48",
  "with-links": "grid gap-24 md:grid-cols-3",
  // Items sit in cells separated by 1px rules: rows on mobile, rows and columns from md.
  dividers: "grid md:grid-cols-3",
}

export function IconGrid({
  id,
  surface = "page",
  variation = "three-column",
  headingLevel = "h2",
  items,
  ...header
}: IconGridProps) {
  const headingId = useId()
  const itemLevel = headingLevel === "h1" ? "h2" : "h3"
  const compact = variation === "four-column"
  const large = variation === "two-column"

  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <SectionHeader {...header} align="center" headingId={headingId} headingLevel={headingLevel} />
      <ul className={cx("mt-32 md:mt-48", gridClasses[variation])}>
        {items.map((item, index) => (
          <li
            className={cx(
              "flex flex-col items-start",
              large ? "gap-12" : "gap-8",
              variation === "dividers" &&
                cx(
                  // Mobile: a rule above every item and none below the last, as in the mobile frame.
                  "border-t border-border-default py-24 last:pb-0 on-dark:border-inverse-border md:px-24 md:last:pb-24",
                  // From md: a rule above every row after the first and left of every column after the first.
                  index < 3 && "md:border-t-0",
                  index % 3 !== 0 && "md:border-l",
                  index % 3 === 0 && "md:pl-0",
                ),
            )}
            key={`${item.title}-${index}`}
          >
            <Icon name={item.icon} size={24} />
            <Heading as={itemLevel} size={compact ? "h6" : large ? "h4" : "h5"}>
              {item.title}
            </Heading>
            {!compact && item.description ? (
              <p className={cx(large ? "type-body-l" : "type-body-m", "text-text-secondary on-dark:text-inherit")}>
                {item.description}
              </p>
            ) : null}
            {variation === "with-links" && item.link ? (
              <Button href={item.link.href} variant={item.link.variant ?? "link"}>
                {item.link.label}
                <span className="sr-only">: {item.title}</span>
              </Button>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  )
}
