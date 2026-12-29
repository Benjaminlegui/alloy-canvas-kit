import { useEffect, useId, useMemo, useRef, useState } from "react"

import { type Action, Button, Card, cx, Heading, type ImageAsset, Media, Section, SectionHeader, Select, type Surface } from "../ds"

export const cardsVariations = ["three-column", "dynamic", "horizontal", "featured", "four-column"] as const
export type CardsVariation = (typeof cardsVariations)[number]

export type CardsItem = {
  title: string
  eyebrow?: string
  description?: string
  image?: ImageAsset
  // Makes the whole card one link (interactive card). An interactive card shows no actions.
  href?: string
  // Footer buttons of a static card: the first is secondary, the second ghost. The horizontal card shows the first as a link.
  actions?: Action[]
  // Matched against the filters of the dynamic grid.
  category?: string
}

export type CardsFilter = {
  label: string
  // Items whose category equals this one show. Leave it out for the "all items" filter.
  category?: string
  disabled?: boolean
}

export type CardsProps = {
  id?: string
  surface?: Surface
  variation?: CardsVariation
  eyebrow?: string
  title: string
  headingLevel?: "h1" | "h2"
  description?: string
  primaryAction?: Action
  secondaryAction?: Action
  items: CardsItem[]
  // Dynamic grid: filter pills over the items. The first enabled filter starts active.
  filters?: CardsFilter[]
  filtersLabel?: string
  // Dynamic grid: how many cards show before "Load more".
  pageSize?: number
  loadMoreLabel?: string
  // Dynamic grid: the result count read to screen readers when the filter or page changes.
  statusLabel?: (shown: number, total: number) => string
}

type ItemLevel = "h2" | "h3"

const footerVariants = ["secondary", "ghost"] as const

function GridCard({ item, titleAs }: { item: CardsItem; titleAs: ItemLevel }) {
  const media = item.image ? <Media image={item.image} ratio="auto" rounded={false} className="size-full" /> : undefined
  if (item.href) {
    return <Card className="h-full w-full" description={item.description} eyebrow={item.eyebrow} href={item.href} media={media} title={item.title} titleAs={titleAs} />
  }
  const footer = item.actions?.length
    ? item.actions.slice(0, 2).map((action, index) => (
        <Button href={action.href} key={`${action.label}-${index}`} size="small" variant={action.variant ?? footerVariants[index]}>
          {action.label}
        </Button>
      ))
    : undefined
  return <Card className="h-full w-full" description={item.description} eyebrow={item.eyebrow} footer={footer} media={media} title={item.title} titleAs={titleAs} />
}

// Image beside the copy from md, stacked above it on mobile.
function HorizontalCard({ item, titleAs }: { item: CardsItem; titleAs: ItemLevel }) {
  const action = item.actions?.[0]
  return (
    <article className="flex flex-col gap-24 rounded-lg border border-border-default bg-surface p-24 text-text-primary md:flex-row md:items-center">
      <div className="w-full shrink-0 md:w-3xs">
        <Media image={item.image ?? { alt: "" }} ratio="auto" className="aspect-16/5 md:aspect-3/2" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col items-start gap-8">
        {item.eyebrow ? <p className="type-preheader text-text-secondary">{item.eyebrow}</p> : null}
        <Heading as={titleAs} size="h5">
          {item.title}
        </Heading>
        {item.description ? <p className="type-body-m text-text-secondary">{item.description}</p> : null}
        {action ? (
          <Button href={action.href} variant={action.variant ?? "link"}>
            {action.label}
          </Button>
        ) : null}
      </div>
    </article>
  )
}

const gridColumns: Record<"three" | "four", string> = {
  three: "md:grid-cols-2 lg:grid-cols-3",
  four: "md:grid-cols-2 lg:grid-cols-4",
}

function CardGrid({
  items,
  titleAs,
  columns = "three",
  focusIndex,
}: {
  items: CardsItem[]
  titleAs: ItemLevel
  columns?: "three" | "four"
  // The item that takes focus after "Load more", so keyboard users land on the first new card.
  focusIndex?: number
}) {
  const focusRef = useRef<HTMLLIElement>(null)
  useEffect(() => {
    if (focusIndex !== undefined) focusRef.current?.focus()
  }, [focusIndex])
  return (
    <ul className={cx("grid grid-cols-1 items-start gap-24", gridColumns[columns])}>
      {items.map((item, index) => (
        <li
          className="flex h-full outline-none"
          key={`${item.title}-${index}`}
          ref={index === focusIndex ? focusRef : undefined}
          tabIndex={index === focusIndex ? -1 : undefined}
        >
          <GridCard item={item} titleAs={titleAs} />
        </li>
      ))}
    </ul>
  )
}

const pillClasses =
  "h-40 shrink-0 rounded-full px-16 type-label-m transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none disabled:cursor-not-allowed disabled:text-text-disabled"

function DynamicGrid({
  items,
  titleAs,
  filters,
  filtersLabel,
  pageSize,
  loadMoreLabel,
  statusLabel,
}: {
  items: CardsItem[]
  titleAs: ItemLevel
  filters?: CardsFilter[]
  filtersLabel: string
  pageSize: number
  loadMoreLabel: string
  statusLabel: (shown: number, total: number) => string
}) {
  const firstEnabled = filters?.findIndex((filter) => !filter.disabled) ?? -1
  const [active, setActive] = useState(Math.max(firstEnabled, 0))
  const [limit, setLimit] = useState(pageSize)
  const [focusIndex, setFocusIndex] = useState<number>()
  const [announce, setAnnounce] = useState(false)

  const category = filters?.[active]?.category
  const matching = useMemo(() => (category ? items.filter((item) => item.category === category) : items), [items, category])
  const shown = matching.slice(0, limit)

  const select = (index: number) => {
    setActive(index)
    setLimit(pageSize)
    setFocusIndex(undefined)
    setAnnounce(true)
  }

  return (
    <>
      {filters?.length ? (
        // Pills from md up; the same filter as a native select on small screens, as in the mobile frame.
        <div aria-label={filtersLabel} className="-my-4 hidden max-w-full gap-8 overflow-x-auto py-4 md:flex" role="group">
          {filters.map((filter, index) => {
            const pressed = index === active
            return (
              <button
                aria-pressed={pressed}
                className={cx(
                  pillClasses,
                  pressed ? "bg-primary-default text-primary-on" : "text-text-secondary enabled:hover:bg-bg-hover enabled:hover:text-text-primary",
                )}
                disabled={filter.disabled}
                key={filter.label}
                onClick={() => select(index)}
                type="button"
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      ) : null}
      {filters?.length ? (
        <Select
          className="md:hidden"
          label={filtersLabel}
          onChange={(event) => select(Number(event.target.value))}
          options={filters.map((filter, index) => ({ value: String(index), label: filter.label, disabled: filter.disabled }))}
          value={String(active)}
        />
      ) : null}
      <p aria-live="polite" className="sr-only">
        {announce ? statusLabel(shown.length, matching.length) : ""}
      </p>
      <CardGrid focusIndex={focusIndex} items={shown} titleAs={titleAs} />
      {shown.length < matching.length ? (
        <div className="flex justify-center">
          <Button
            onClick={() => {
              setFocusIndex(limit)
              setLimit(limit + pageSize)
              setAnnounce(true)
            }}
            variant="secondary"
          >
            {loadMoreLabel}
          </Button>
        </div>
      ) : null}
    </>
  )
}

export function Cards({
  id,
  surface = "page",
  variation = "three-column",
  headingLevel = "h2",
  items,
  filters,
  filtersLabel = "Filter cards",
  pageSize = 6,
  loadMoreLabel = "Load more",
  statusLabel = (shown, total) => `Showing ${shown} of ${total}`,
  ...header
}: CardsProps) {
  const headingId = useId()
  const titleAs: ItemLevel = headingLevel === "h1" ? "h2" : "h3"

  let body
  if (variation === "dynamic") {
    body = (
      <DynamicGrid
        filters={filters}
        filtersLabel={filtersLabel}
        items={items}
        loadMoreLabel={loadMoreLabel}
        pageSize={pageSize}
        statusLabel={statusLabel}
        titleAs={titleAs}
      />
    )
  } else if (variation === "horizontal") {
    body = (
      <ul className="flex flex-col gap-24">
        {items.map((item, index) => (
          <li key={`${item.title}-${index}`}>
            <HorizontalCard item={item} titleAs={titleAs} />
          </li>
        ))}
      </ul>
    )
  } else if (variation === "featured") {
    const [featured, ...rest] = items
    body = (
      <div className="flex flex-col gap-24">
        {featured ? <HorizontalCard item={featured} titleAs={titleAs} /> : null}
        <CardGrid items={rest} titleAs={titleAs} />
      </div>
    )
  } else {
    body = <CardGrid columns={variation === "four-column" ? "four" : "three"} items={items} titleAs={titleAs} />
  }

  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader {...header} headingId={headingId} headingLevel={headingLevel} />
        {body}
      </div>
    </Section>
  )
}
