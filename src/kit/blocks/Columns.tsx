import { Fragment, useId } from "react"
import { type Action, Divider, Heading, Section, SectionHeader, type Surface, cx } from "../ds"

export const columnsVariations = ["two", "three", "four", "mixed", "dividers"] as const
export type ColumnsVariation = (typeof columnsVariations)[number]

export type ColumnItem = {
  title: string
  description: string
}

export type ColumnsProps = {
  id?: string
  surface?: Surface
  variation?: ColumnsVariation
  // Optional intro above the columns. Figma shows the columns on their own.
  eyebrow?: string
  title?: string
  headingLevel?: "h1" | "h2"
  description?: string
  primaryAction?: Action
  secondaryAction?: Action
  items: ColumnItem[]
}

// Columns stack below md. Four columns go two-up from md and four-up from lg.
const gridClasses: Record<Exclude<ColumnsVariation, "dividers">, string> = {
  two: "md:grid-cols-2",
  three: "md:grid-cols-3",
  four: "md:grid-cols-2 lg:grid-cols-4",
  mixed: "md:grid-cols-3",
}

export function Columns({
  id,
  surface = "page",
  variation = "two",
  headingLevel = "h2",
  title,
  items,
  ...intro
}: ColumnsProps) {
  const headingId = useId()
  const itemLevel = headingLevel === "h1" ? "h2" : "h3"

  const column = (item: ColumnItem, className?: string) => (
    <div className={cx("flex flex-col gap-8", className)}>
      <Heading as={itemLevel} size="h4">
        {item.title}
      </Heading>
      <p className="type-body-m text-text-secondary on-dark:text-inherit">{item.description}</p>
    </div>
  )

  return (
    <Section id={id} surface={surface} aria-labelledby={title ? headingId : undefined}>
      <div className="flex flex-col gap-32 md:gap-48">
        {title ? <SectionHeader {...intro} title={title} headingId={headingId} headingLevel={headingLevel} /> : null}

        {variation === "dividers" ? (
          <div className="flex flex-col gap-32 md:flex-row">
            {items.map((item, index) => (
              <Fragment key={index}>
                {index > 0 ? (
                  <>
                    <Divider className="md:hidden on-dark:border-inverse-border" />
                    <Divider orientation="vertical" className="max-md:hidden on-dark:border-inverse-border" />
                  </>
                ) : null}
                {column(item, "md:flex-1")}
              </Fragment>
            ))}
          </div>
        ) : (
          <div className={cx("grid gap-32 md:gap-48", gridClasses[variation])}>
            {items.map((item, index) => (
              <Fragment key={index}>
                {column(item, variation === "mixed" && index % 2 === 1 ? "md:col-span-2" : undefined)}
              </Fragment>
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}
