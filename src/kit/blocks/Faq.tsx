import { useId, useMemo, useState } from "react"

import { type Action, Accordion, type AccordionItem, Button, Input, Reveal, Section, SectionHeader, type Surface, Tabs, cx } from "../ds"

export const faqVariations = ["single", "two-column", "search", "tabs"] as const
export type FaqVariation = (typeof faqVariations)[number]

export type FaqItem = {
  id: string
  question: string
  // Plain text, so the same answer can feed the FAQPage structured data.
  answer: string
  // Tabs only: the category id the question belongs to.
  category?: string
}

export type FaqCategory = {
  id: string
  label: string
  disabled?: boolean
}

export type FaqProps = {
  id?: string
  surface?: Surface
  variation?: FaqVariation
  eyebrow?: string
  title: string
  description?: string
  headingLevel?: "h2" | "h3"
  items: FaqItem[]
  // Tabs only.
  categories?: FaqCategory[]
  categoriesLabel?: string
  // Search only. The count line is announced politely as the list filters.
  searchLabel?: string
  resultLabel?: (count: number, query: string) => string
  // The line under the list: "Still have questions?" and a link.
  supportText?: string
  supportAction?: Action
  // Renders FAQPage JSON-LD for search engines. Use it on one FAQ per page, with answers that are visible on it.
  structuredData?: boolean
}

const defaultResultLabel = (count: number, query: string) =>
  query ? (count === 0 ? `No questions match “${query}”.` : `${count} ${count === 1 ? "question matches" : "questions match"} “${query}”.`) : `${count} questions`

const toAccordion = (items: FaqItem[]): AccordionItem[] => items.map((item) => ({ id: item.id, title: item.question, content: item.answer }))

function FaqList({ items, headingAs, className }: { items: FaqItem[]; headingAs: "h3" | "h4"; className?: string }) {
  return (
    <Accordion
      className={className}
      defaultOpen={items[0] ? [items[0].id] : []}
      headingAs={headingAs}
      items={toAccordion(items)}
      style="flush"
      type="single"
    />
  )
}

function StructuredData({ items }: { items: FaqItem[] }) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }).replace(/</g, "\\u003c")
  // The JSON is escaped above, so no content can close the script element.
  return <script dangerouslySetInnerHTML={{ __html: json }} type="application/ld+json" />
}

export function Faq({
  id,
  surface = "page",
  variation = "single",
  headingLevel = "h2",
  eyebrow,
  title,
  description,
  items,
  categories = [],
  categoriesLabel = "Question categories",
  searchLabel = "Search questions",
  resultLabel = defaultResultLabel,
  supportText,
  supportAction,
  structuredData = false,
}: FaqProps) {
  const headingId = useId()
  const itemHeading = headingLevel === "h2" ? "h3" : "h4"
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return items
    return items.filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(needle))
  }, [items, query])

  let body
  if (variation === "two-column") {
    const half = Math.ceil(items.length / 2)
    body = (
      <div className="grid grid-cols-1 gap-y-32 md:grid-cols-2 md:gap-x-48">
        <FaqList headingAs={itemHeading} items={items.slice(0, half)} />
        <FaqList headingAs={itemHeading} items={items.slice(half)} />
      </div>
    )
  } else if (variation === "search") {
    body = (
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-24">
        <form action="" onSubmit={(event) => event.preventDefault()} role="search">
          <Input
            hideLabel
            label={searchLabel}
            leadingIcon="search"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchLabel}
            type="search"
            value={query}
          />
        </form>
        <p aria-live="polite" className="type-body-s text-text-secondary on-dark:text-inverse-text-hover">
          {resultLabel(filtered.length, query.trim())}
        </p>
        {filtered.length ? <FaqList headingAs={itemHeading} items={filtered} /> : null}
      </div>
    )
  } else if (variation === "tabs" && categories.length) {
    body = (
      <div className="mx-auto w-full max-w-3xl">
        <Tabs
          items={categories.map((category) => ({
            id: category.id,
            label: category.label,
            disabled: category.disabled,
            content: <FaqList headingAs={itemHeading} items={items.filter((item) => item.category === category.id)} />,
          }))}
          align="center"
          label={categoriesLabel}
          style="pill"
        />
      </div>
    )
  } else {
    body = <FaqList className="mx-auto w-full max-w-3xl" headingAs={itemHeading} items={items} />
  }

  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <Reveal>
        <div className="flex flex-col gap-32 md:gap-48">
          <SectionHeader align="center" description={description} eyebrow={eyebrow} headingId={headingId} headingLevel={headingLevel} title={title} />
          {body}
          {supportText || supportAction ? (
            <p className={cx("flex flex-wrap items-center justify-center gap-x-8 type-body-m text-text-secondary on-dark:text-inverse-text-hover")}>
              {supportText}
              {supportAction ? (
                <Button href={supportAction.href} variant={supportAction.variant ?? "link"}>
                  {supportAction.label}
                </Button>
              ) : null}
            </p>
          ) : null}
        </div>
      </Reveal>
      {structuredData ? <StructuredData items={items} /> : null}
    </Section>
  )
}
