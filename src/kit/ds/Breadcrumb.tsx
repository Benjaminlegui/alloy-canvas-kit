import { Fragment, useEffect, useRef, useState } from "react"

import { Button } from "./Button"
import { Icon } from "./Icon"

export const breadcrumbTypes = ["default", "collapsed"] as const
export type BreadcrumbType = (typeof breadcrumbTypes)[number]

export type BreadcrumbItem = {
  label: string
  // Every level but the last links somewhere; the last one is the current page.
  href?: string
}

export type BreadcrumbProps = {
  // From the home page down to the current page.
  items: BreadcrumbItem[]
  // Collapsed hides the levels between the first and the parent of the current page behind a "more" button.
  // Use it with more than four levels; with three or fewer there is nothing to hide.
  type?: BreadcrumbType
  // Accessible name of the nav landmark.
  label?: string
  // Accessible name of the "more" button; receives the number of hidden levels.
  expandLabel?: (hidden: number) => string
  className?: string
}

const plainText = "type-label-m text-text-secondary on-dark:text-inverse-text"

// Where the current page sits in the site. The current page is plain text with aria-current="page".
export function Breadcrumb({
  items,
  type = "default",
  label = "Breadcrumb",
  expandLabel = (hidden) => `Show ${hidden} more levels`,
  className,
}: BreadcrumbProps) {
  const [expanded, setExpanded] = useState(false)
  const collapse = type === "collapsed" && !expanded && items.length > 3
  const hidden = items.length - 3
  const listRef = useRef<HTMLOListElement>(null)

  // The "more" button disappears once used, so focus moves to the first level it revealed.
  useEffect(() => {
    if (!expanded) return
    const level = listRef.current?.querySelectorAll("li:not([aria-hidden])")[1]
    level?.querySelector<HTMLElement>("a, [tabindex]")?.focus()
  }, [expanded])

  const visible: (BreadcrumbItem | "more")[] = collapse
    ? [items[0], "more", ...items.slice(-2)]
    : items

  return (
    <nav aria-label={label} className={className}>
      <ol className="flex flex-wrap items-center gap-8" ref={listRef}>
        {visible.map((entry, position) => {
          const index = entry === "more" ? -1 : items.indexOf(entry)
          const isCurrent = index === items.length - 1
          return (
            <Fragment key={entry === "more" ? "more" : `${index}-${entry.label}`}>
              {position > 0 ? (
                <li aria-hidden="true" className="flex text-text-secondary on-dark:text-inverse-text">
                  <Icon name="chevron-right" size={16} />
                </li>
              ) : null}
              <li className="flex items-center">
                {entry === "more" ? (
                  <Button
                    aria-expanded={false}
                    aria-label={expandLabel(hidden)}
                    icon="more-horiz"
                    iconOnly
                    onClick={() => setExpanded(true)}
                    size="small"
                    variant="ghost"
                  />
                ) : isCurrent ? (
                  <span aria-current="page" className={plainText}>
                    {entry.label}
                  </span>
                ) : entry.href ? (
                  <Button href={entry.href} size="small" variant="link">
                    {entry.label}
                  </Button>
                ) : (
                  <span className={plainText} tabIndex={-1}>
                    {entry.label}
                  </span>
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}
