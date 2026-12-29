import { useId } from "react"

import { Heading, Section, type Surface, cx } from "../ds"

export const textBlockVariations = ["single", "two-column", "centered", "large-lead", "pull-quote"] as const
export type TextBlockVariation = (typeof textBlockVariations)[number]

export type TextBlockQuote = {
  text: string
  // Who said it; shown under the quote when given.
  attribution?: string
}

export type TextBlockProps = {
  id?: string
  surface?: Surface
  variation?: TextBlockVariation
  title: string
  headingLevel?: "h2" | "h3"
  // The opening paragraph: Body L, or H4 in "large-lead". Two-column leaves it out in Figma but shows it above the columns when given.
  lead?: string
  // Body paragraphs. In "two-column" each paragraph is a column (two per row from md).
  paragraphs?: string[]
  // "pull-quote" only: set between the lead and the paragraphs.
  quote?: TextBlockQuote
}

const bodyText = "type-body-m text-text-secondary on-dark:text-inherit"

export function TextBlock({
  id,
  surface = "page",
  variation = "single",
  headingLevel = "h2",
  title,
  lead,
  paragraphs = [],
  quote,
}: TextBlockProps) {
  const headingId = useId()
  const centered = variation === "centered"
  const twoColumn = variation === "two-column"

  const leadParagraph = lead ? (
    <p
      className={
        variation === "large-lead"
          ? "type-h4"
          : "type-body-l text-text-secondary on-dark:text-inherit"
      }
    >
      {lead}
    </p>
  ) : null

  if (twoColumn) {
    return (
      <Section id={id} surface={surface} aria-labelledby={headingId}>
        <div className="flex flex-col gap-24">
          <Heading as={headingLevel} id={headingId} size="h2">
            {title}
          </Heading>
          {leadParagraph}
          {paragraphs.length > 0 ? (
            <div className="grid gap-32 md:grid-cols-2 md:gap-48">
              {paragraphs.map((paragraph, index) => (
                <p key={index} className={bodyText}>
                  {paragraph}
                </p>
              ))}
            </div>
          ) : null}
        </div>
      </Section>
    )
  }

  return (
    <Section id={id} surface={surface} aria-labelledby={headingId}>
      <div className={cx("flex max-w-3xl flex-col gap-16", centered && "mx-auto items-center text-center")}>
        <Heading as={headingLevel} id={headingId} size="h2">
          {title}
        </Heading>
        {leadParagraph}
        {variation === "pull-quote" && quote ? (
          <figure className="flex gap-24">
            <span aria-hidden className="w-4 shrink-0 self-stretch bg-primary-default" />
            <div className="flex flex-col gap-8">
              <blockquote className="type-h3">
                <p>{quote.text}</p>
              </blockquote>
              {quote.attribution ? <figcaption className={bodyText}>{quote.attribution}</figcaption> : null}
            </div>
          </figure>
        ) : null}
        {paragraphs.map((paragraph, index) => (
          <p key={index} className={bodyText}>
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  )
}
