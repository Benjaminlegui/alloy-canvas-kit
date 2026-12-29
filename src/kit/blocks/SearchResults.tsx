import { useId, useMemo, useState } from "react"

import { Checkbox, Divider, Heading, Input, Pagination, Section, SectionHeader, Select, type Surface, Tag, cx } from "../ds"
import type { LinkItem } from "./types"

export const searchResultsVariations = ["list", "facets", "grouped", "suggested"] as const
export type SearchResultsVariation = (typeof searchResultsVariations)[number]

export type SearchResult = {
  title: string
  href: string
  // Where the page lives, "Docs / Automations".
  breadcrumb?: string
  description?: string
  // The group heading in the "grouped" variation, "Docs".
  category?: string
  // Facet name → the values this result has, matched against the facet options.
  facets?: Record<string, string | string[]>
}

export type SearchFacet = {
  // Key into each result's facets.
  name: string
  label: string
  // Checkboxes keep any checked value; a select narrows to one value.
  type?: "checkbox" | "select"
  options: { value: string; label: string }[]
  // Checked on load.
  defaultValue?: string[]
}

export type SearchResultsLabels = {
  heading: string
  search: string
  // "{count} results for “{query}”"; {count} and {query} are replaced.
  count: string
  noResults: string
  // The select's option that clears it.
  any: string
  filters: string
}

export type SearchResultsProps = {
  id?: string
  surface?: Surface
  variation?: SearchResultsVariation
  eyebrow?: string
  // Shown above the field when given; otherwise labels.heading names the section for screen readers.
  title?: string
  headingLevel?: "h1" | "h2"
  description?: string
  // The search page URL. The field submits ?q= to it with GET.
  action: string
  query: string
  results: SearchResult[]
  // The number of matches across every page, when results is one page of them.
  total?: number
  facets?: SearchFacet[]
  // 1-based. Pagination shows when totalPages is more than 1.
  page?: number
  totalPages?: number
  getPageHref?: (page: number) => string
  // "Related searches" and its links, in the "suggested" variation.
  related?: { title: string; items: LinkItem[] }
  labels?: Partial<SearchResultsLabels>
}

const defaultLabels: SearchResultsLabels = {
  heading: "Search results",
  search: "Search",
  count: "{count} results for “{query}”",
  noResults: "No results match these filters.",
  any: "Any time",
  filters: "Filters",
}

const valuesOf = (result: SearchResult, name: string) => {
  const value = result.facets?.[name]
  return value === undefined ? [] : Array.isArray(value) ? value : [value]
}

export function SearchResults({
  id,
  surface = "page",
  variation = "list",
  headingLevel = "h2",
  title,
  eyebrow,
  description,
  action,
  query,
  results,
  total,
  facets = [],
  page = 1,
  totalPages = 1,
  getPageHref,
  related,
  labels,
}: SearchResultsProps) {
  const headingId = useId()
  const text = { ...defaultLabels, ...labels }
  const itemLevel = headingLevel === "h1" ? "h2" : "h3"
  // Group and related headings sit one level below the section, in a label style rather than a heading size.
  const GroupHeading = itemLevel
  const withFacets = variation === "facets" && facets.length > 0
  const [selected, setSelected] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(facets.map((facet) => [facet.name, facet.defaultValue ?? []])),
  )

  const shown = useMemo(() => {
    if (!withFacets) return results
    return results.filter((result) =>
      facets.every((facet) => {
        const chosen = selected[facet.name] ?? []
        return chosen.length === 0 || valuesOf(result, facet.name).some((value) => chosen.includes(value))
      }),
    )
  }, [withFacets, results, facets, selected])

  const filtered = withFacets && Object.values(selected).some((values) => values.length > 0)
  const count = filtered ? shown.length : (total ?? results.length)

  const set = (name: string, values: string[]) => setSelected((current) => ({ ...current, [name]: values }))

  const searchForm = (
    <form action={action} className={cx("w-full", !withFacets && "max-w-3xl")} method="get" role="search">
      <Input defaultValue={query} hideLabel label={text.search} leadingIcon="search" name="q" type="search" />
    </form>
  )

  const summary = (
    <p aria-live="polite" className="type-body-s text-text-secondary on-dark:text-inverse-text-hover">
      {count === 0 ? text.noResults : text.count.replace("{count}", String(count)).replace("{query}", query)}
    </p>
  )

  const list = (items: SearchResult[]) => (
    <ul className="flex flex-col">
      {items.map((result) => (
        <li className="border-b border-border-default py-24 first:pt-0 last:border-b-0 last:pb-0" key={result.href}>
          <ResultItem level={variation === "grouped" ? (itemLevel === "h2" ? "h3" : "h4") : itemLevel} result={result} />
        </li>
      ))}
    </ul>
  )

  const groups = useMemo(() => {
    const map = new Map<string, SearchResult[]>()
    for (const result of shown) {
      const key = result.category ?? ""
      map.set(key, [...(map.get(key) ?? []), result])
    }
    return [...map.entries()]
  }, [shown])

  const body = (
    <div className={cx("flex min-w-0 flex-1 flex-col", withFacets ? "gap-24" : "gap-32 md:gap-24")}>
      {summary}
      {variation === "grouped" ? (
        <div className="flex flex-col gap-32">
          {groups.map(([category, items]) => (
            <section aria-label={category || undefined} className="flex flex-col gap-16" key={category}>
              {category ? (
                <GroupHeading className="type-preheader text-text-secondary on-dark:text-inverse-text-hover">{category}</GroupHeading>
              ) : null}
              {list(items)}
            </section>
          ))}
        </div>
      ) : (
        list(shown)
      )}
      {totalPages > 1 && variation !== "facets" ? (
        <>
          {/* Numbered from md, "Page 1 of 10" below it. */}
          <Pagination className="md:hidden" getHref={getPageHref} page={page} total={totalPages} type="compact" />
          <Pagination className="hidden md:block" getHref={getPageHref} page={page} total={totalPages} />
        </>
      ) : null}
      {variation === "suggested" && related ? (
        <div className="flex flex-col gap-16 border-t border-border-default pt-24">
          <GroupHeading className="type-label-l">{related.title}</GroupHeading>
          <ul className="flex flex-wrap gap-8">
            {related.items.map((item) => (
              <li key={item.href}>
                <Tag href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )

  return (
    <Section id={id} surface={surface} aria-labelledby={headingId}>
      <div className="flex flex-col gap-32 md:gap-40">
        {title ? (
          <SectionHeader description={description} eyebrow={eyebrow} headingId={headingId} headingLevel={headingLevel} title={title} />
        ) : (
          <Heading as={headingLevel} className="sr-only" id={headingId}>
            {text.heading}
          </Heading>
        )}
        {searchForm}
        {withFacets ? (
          <div className="flex flex-col gap-32 md:flex-row md:gap-72">
            <div aria-label={text.filters} className="flex w-full flex-col gap-12 md:max-w-2xs md:shrink-0 md:gap-16" role="group">
              {facets.map((facet, index) => (
                <div className="flex flex-col gap-12 md:gap-16" key={facet.name}>
                  {index > 0 ? <Divider /> : null}
                  {facet.type === "select" ? (
                    <Select
                      label={facet.label}
                      onChange={(event) => set(facet.name, event.target.value ? [event.target.value] : [])}
                      options={facet.options}
                      placeholder={text.any}
                      placeholderSelectable
                      value={selected[facet.name]?.[0] ?? ""}
                    />
                  ) : (
                    <fieldset className="flex flex-col gap-12">
                      <legend className="mb-12 type-label-l">{facet.label}</legend>
                      {facet.options.map((option) => {
                        const chosen = selected[facet.name] ?? []
                        return (
                          <Checkbox
                            checked={chosen.includes(option.value)}
                            key={option.value}
                            label={option.label}
                            onChange={(event) =>
                              set(
                                facet.name,
                                event.target.checked ? [...chosen, option.value] : chosen.filter((value) => value !== option.value),
                              )
                            }
                          />
                        )
                      })}
                    </fieldset>
                  )}
                </div>
              ))}
            </div>
            {body}
          </div>
        ) : (
          <div className="max-w-3xl">{body}</div>
        )}
      </div>
    </Section>
  )
}

function ResultItem({ result, level }: { result: SearchResult; level: "h2" | "h3" | "h4" }) {
  return (
    <article className="flex flex-col gap-4">
      {result.breadcrumb ? <p className="type-caption text-text-secondary on-dark:text-inverse-text-hover">{result.breadcrumb}</p> : null}
      <Heading as={level} size="h5">
        <a
          className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          href={result.href}
        >
          {result.title}
        </a>
      </Heading>
      {result.description ? <p className="type-body-m text-text-secondary on-dark:text-inverse-text-hover">{result.description}</p> : null}
    </article>
  )
}
