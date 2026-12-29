import { Button } from "./Button"
import { cx } from "./cx"

export const paginationTypes = ["numbered", "previous-next", "compact"] as const
export type PaginationType = (typeof paginationTypes)[number]

export type PaginationLabels = {
  nav?: string
  // Accessible names of the arrow controls.
  previous?: string
  next?: string
  // Visible text of the previous-next type's buttons.
  previousText?: string
  nextText?: string
  page?: (page: number) => string
  // Visible text of the compact type: "Page 1 of 12".
  status?: (page: number, total: number) => string
}

export type PaginationProps = {
  // 1-based.
  page: number
  total: number
  type?: PaginationType
  // Archives are deep-linkable: pass getHref to render links. Without it, controls are buttons that call onChange.
  getHref?: (page: number) => string
  onChange?: (page: number) => void
  labels?: PaginationLabels
  className?: string
}

const defaultLabels: Required<PaginationLabels> = {
  nav: "Pagination",
  previous: "Previous page",
  next: "Next page",
  previousText: "Previous",
  nextText: "Next",
  page: (page) => `Page ${page}`,
  status: (page, total) => `Page ${page} of ${total}`,
}

// Pages to show: the first, the last, and three in a row around the current one. Gaps become an ellipsis.
export function pageWindow(page: number, total: number): (number | "ellipsis")[] {
  const start = Math.max(1, Math.min(page - 1, total - 2))
  const pages = new Set([1, total, start, start + 1, start + 2].filter((p) => p >= 1 && p <= total))
  const sorted = [...pages].sort((a, b) => a - b)
  const result: (number | "ellipsis")[] = []
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push(p - sorted[i - 1] === 2 ? p - 1 : "ellipsis")
    result.push(p)
  })
  return result
}

const itemClasses =
  "flex size-40 items-center justify-center rounded-md type-label-m focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"

// A link when the page has a URL, a button otherwise. Disabled controls are always buttons, never links.
const target = (to: number, disabled: boolean, getHref?: (page: number) => string, onChange?: (page: number) => void) =>
  disabled ? { disabled: true } : getHref ? { href: getHref(to) } : { onClick: () => onChange?.(to) }

// Moves through a paged list. Previous and Next are disabled at the ends instead of disappearing.
export function Pagination({ page, total, type = "numbered", getHref, onChange, labels, className }: PaginationProps) {
  const l = { ...defaultLabels, ...labels }
  const atStart = page <= 1
  const atEnd = page >= total

  if (type === "previous-next") {
    return (
      <nav aria-label={l.nav} className={cx("flex w-full items-center justify-between gap-8", className)}>
        <Button icon="arrow-back" iconPosition="left" variant="secondary" {...target(page - 1, atStart, getHref, onChange)}>
          {l.previousText}
        </Button>
        <Button icon="arrow-forward" iconPosition="right" variant="secondary" {...target(page + 1, atEnd, getHref, onChange)}>
          {l.nextText}
        </Button>
      </nav>
    )
  }

  const previousControl = (
    <Button aria-label={l.previous} icon="chevron-left" iconOnly variant="ghost" {...target(page - 1, atStart, getHref, onChange)} />
  )
  const nextControl = (
    <Button aria-label={l.next} icon="chevron-right" iconOnly variant="ghost" {...target(page + 1, atEnd, getHref, onChange)} />
  )

  if (type === "compact") {
    return (
      <nav aria-label={l.nav} className={cx("flex items-center gap-8", className)}>
        {previousControl}
        <p className="type-label-m text-text-primary">{l.status(page, total)}</p>
        {nextControl}
      </nav>
    )
  }

  return (
    <nav aria-label={l.nav} className={className}>
      <ul className="flex flex-wrap items-center gap-4">
        <li>{previousControl}</li>
        {pageWindow(page, total).map((entry, i) => {
          if (entry === "ellipsis") {
            return (
              <li aria-hidden="true" className={cx(itemClasses, "text-text-secondary")} key={`ellipsis-${i}`}>
                …
              </li>
            )
          }
          const current = entry === page
          const className = cx(
            itemClasses,
            current
              ? "bg-primary-default text-primary-on"
              : "text-text-primary hover:bg-bg-hover",
          )
          return (
            <li key={entry}>
              {getHref ? (
                <a aria-current={current ? "page" : undefined} aria-label={l.page(entry)} className={className} href={getHref(entry)}>
                  {entry}
                </a>
              ) : (
                <button
                  aria-current={current ? "page" : undefined}
                  aria-label={l.page(entry)}
                  className={className}
                  onClick={() => onChange?.(entry)}
                  type="button"
                >
                  {entry}
                </button>
              )}
            </li>
          )
        })}
        <li>{nextControl}</li>
      </ul>
    </nav>
  )
}
