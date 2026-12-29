import { useId, useMemo, useState } from "react"
import { Avatar, Badge, type BadgeTone, Button, cx, Icon, Pagination, Section, SectionHeader, type Surface } from "../ds"

export const tableVariations = ["standard", "responsive", "sortable", "striped", "sticky"] as const
export type TableVariation = (typeof tableVariations)[number]

export const tableColumnTypes = ["person", "text", "number", "status"] as const
export type TableColumnType = (typeof tableColumnTypes)[number]

export type TableColumn = {
  key: string
  label: string
  // person: avatar + name; text: secondary copy; number: right aligned, sorts numerically; status: a Badge.
  type?: TableColumnType
  // status: the Badge tone for each value ("Active" → "success"). Unlisted values are neutral.
  tones?: Record<string, BadgeTone>
  // Drops the column below md in the table layouts (not in "responsive", which stacks instead).
  hideOnMobile?: boolean
}

export type TableRow = {
  id: string
  cells: Record<string, string | number>
}

export type TablePagination = {
  page: number
  total: number
  getHref?: (page: number) => string
  onChange?: (page: number) => void
}

export type TableProps = {
  id?: string
  surface?: Surface
  variation?: TableVariation
  eyebrow?: string
  // Optional intro above the table; the Figma frames have none.
  title?: string
  description?: string
  headingLevel?: "h1" | "h2"
  // Names the table for screen readers. Shown only when showCaption is set.
  caption: string
  showCaption?: boolean
  columns: TableColumn[]
  rows: TableRow[]
  // Adds the trailing more-actions button per row. Its name is "<rowActionLabel> <first cell>".
  rowActionLabel?: string
  onRowAction?: (rowId: string) => void
  pagination?: TablePagination
}

type Sort = { key: string; direction: "ascending" | "descending" }

const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" })

export function Table({
  id,
  surface = "page",
  variation = "standard",
  eyebrow,
  title,
  description,
  headingLevel = "h2",
  caption,
  showCaption = false,
  columns,
  rows,
  rowActionLabel,
  onRowAction,
  pagination,
}: TableProps) {
  const headingId = useId()
  const captionId = useId()
  const [sort, setSort] = useState<Sort | null>(null)
  const sortable = variation === "sortable"
  const stacked = variation === "responsive"
  const striped = variation === "striped"
  const sticky = variation === "sticky"
  const hasActions = Boolean(rowActionLabel)
  // Stacked rows are display:block below md; explicit roles keep the table semantics there.
  const role = (name: string) => (stacked ? name : undefined)

  const sortedRows = useMemo(() => {
    if (!sort) return rows
    const column = columns.find((c) => c.key === sort.key)
    const factor = sort.direction === "ascending" ? 1 : -1
    return [...rows].sort((a, b) => {
      const x = a.cells[sort.key]
      const y = b.cells[sort.key]
      if (column?.type === "number" && typeof x === "number" && typeof y === "number") return (x - y) * factor
      return collator.compare(String(x ?? ""), String(y ?? "")) * factor
    })
  }, [rows, columns, sort])

  const toggleSort = (key: string) =>
    setSort((current) =>
      current?.key === key ? { key, direction: current.direction === "ascending" ? "descending" : "ascending" } : { key, direction: "ascending" },
    )

  const sortedColumn = sort ? columns.find((c) => c.key === sort.key) : undefined
  const firstKey = columns[0]?.key

  return (
    <Section id={id} surface={surface} aria-labelledby={title ? headingId : captionId}>
      <div className="flex flex-col gap-16">
        {title ? (
          <SectionHeader
            className="mb-32"
            description={description}
            eyebrow={eyebrow}
            headingId={headingId}
            headingLevel={headingLevel}
            title={title}
          />
        ) : null}

        {/* The card keeps its light fill on dark sections. overflow-clip (not hidden) rounds the corners without
            becoming a scroll container, so the sticky header follows the page scroll. */}
        <div
          className={cx(
            "surface-raised rounded-lg border border-border-default",
            sticky ? "overflow-clip" : "overflow-x-auto",
            stacked && "max-md:overflow-visible max-md:rounded-none max-md:border-0 max-md:bg-transparent",
          )}
          data-tone="light"
        >
          <table className={cx("w-full border-collapse text-left", stacked && "max-md:block")} role={role("table")}>
            <caption className={cx(showCaption ? "p-16 text-left type-label-l" : "sr-only")} id={captionId}>
              {caption}
            </caption>
            <thead className={cx(stacked && "max-md:sr-only")} role={role("rowgroup")}>
              <tr role={role("row")}>
                {columns.map((column) => {
                  const active = sort?.key === column.key
                  return (
                    <th
                      aria-sort={sortable ? (active ? sort.direction : "none") : undefined}
                      className={cx(
                        "h-56 bg-bg-subtle px-8 type-label-m whitespace-nowrap text-text-secondary first:pl-16 last:pr-16",
                        !striped && "border-b border-border-default",
                        sticky && "sticky top-0 z-10 shadow-overlay",
                        column.type === "number" && "text-right",
                        column.type === "status" && "w-96",
                        column.hideOnMobile && !stacked && "max-md:hidden",
                      )}
                      key={column.key}
                      role={role("columnheader")}
                      scope="col"
                    >
                      {sortable ? (
                        <button
                          className="-mx-4 inline-flex items-center gap-4 rounded-sm px-4 py-4 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                          onClick={() => toggleSort(column.key)}
                          type="button"
                        >
                          {column.label}
                          <Icon
                            className={cx(!active && "text-text-secondary")}
                            name={active ? (sort.direction === "ascending" ? "arrow-upward" : "arrow-downward") : "keyboard-arrow-down"}
                            size={16}
                          />
                        </button>
                      ) : (
                        column.label
                      )}
                    </th>
                  )
                })}
                {hasActions ? (
                  <th
                    className={cx(
                      "h-56 w-40 bg-bg-subtle px-8 pr-16",
                      !striped && "border-b border-border-default",
                      sticky && "sticky top-0 z-10 shadow-overlay",
                    )}
                    role={role("columnheader")}
                    scope="col"
                  >
                    <span className="sr-only">Actions</span>
                  </th>
                ) : null}
              </tr>
            </thead>
            <tbody className={cx(stacked && "max-md:flex max-md:flex-col max-md:gap-12")} role={role("rowgroup")}>
              {sortedRows.map((row) => (
                <tr
                  className={cx(
                    striped ? "even:bg-bg-subtle" : "border-t border-border-default first:border-t-0",
                    stacked &&
                      "max-md:relative max-md:flex max-md:flex-col max-md:gap-12 max-md:rounded-lg max-md:border max-md:border-border-default max-md:bg-surface max-md:p-16 max-md:first:border-t",
                  )}
                  key={row.id}
                  role={role("row")}
                >
                  {columns.map((column, index) => {
                    const value = row.cells[column.key]
                    const isHeader = index === 0
                    const Cell = isHeader ? "th" : "td"
                    return (
                      <Cell
                        className={cx(
                          "h-56 px-8 first:pl-16 last:pr-16",
                          column.type === "number" && "text-right tabular-nums",
                          column.hideOnMobile && !stacked && "max-md:hidden",
                          stacked && "max-md:flex max-md:h-auto max-md:items-center max-md:justify-between max-md:gap-16 max-md:p-0 max-md:first:pl-0 max-md:last:pr-0",
                          stacked && isHeader && "max-md:pr-48",
                        )}
                        key={column.key}
                        role={role(isHeader ? "rowheader" : "cell")}
                        scope={isHeader ? "row" : undefined}
                      >
                        {stacked && !isHeader ? (
                          <span aria-hidden="true" className="type-body-s text-text-secondary md:hidden">
                            {column.label}
                          </span>
                        ) : null}
                        <CellContent column={column} stacked={stacked} value={value} />
                      </Cell>
                    )
                  })}
                  {hasActions ? (
                    <td
                      className={cx("h-56 w-40 px-8 pr-16", stacked && "max-md:absolute max-md:top-16 max-md:right-16 max-md:h-auto max-md:p-0")}
                      role={role("cell")}
                    >
                      <Button
                        aria-label={`${rowActionLabel} ${row.cells[firstKey] ?? ""}`.trim()}
                        icon="more-vert"
                        iconOnly
                        onClick={() => onRowAction?.(row.id)}
                        variant="ghost"
                      />
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortable ? (
          <p aria-live="polite" className="sr-only">
            {sort && sortedColumn ? `Sorted by ${sortedColumn.label}, ${sort.direction}` : ""}
          </p>
        ) : null}

        {pagination ? (
          <div className="flex justify-end">
            <Pagination
              getHref={pagination.getHref}
              onChange={pagination.onChange}
              page={pagination.page}
              total={pagination.total}
              type="compact"
            />
          </div>
        ) : null}
      </div>
    </Section>
  )
}

function CellContent({ column, value, stacked }: { column: TableColumn; value: string | number | undefined; stacked: boolean }) {
  if (value === undefined || value === "") return <span className="text-text-secondary">–</span>
  const text = typeof value === "number" ? value.toLocaleString("en-US") : value
  switch (column.type) {
    case "person":
      return (
        <span className={cx("flex items-center gap-12 type-body-m whitespace-nowrap text-text-primary", stacked && "max-md:type-label-l")}>
          <Avatar decorative name={String(value)} size="small" />
          {text}
        </span>
      )
    case "status":
      return (
        <Badge leading="dot" tone={column.tones?.[String(value)] ?? "neutral"}>
          {text}
        </Badge>
      )
    default:
      return (
        <span className={cx("type-body-m", stacked ? "text-text-secondary max-md:text-right max-md:type-body-s max-md:text-text-primary" : "text-text-secondary")}>
          {text}
        </span>
      )
  }
}
