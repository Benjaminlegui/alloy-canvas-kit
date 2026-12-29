import { type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState } from "react"

import { cx } from "./cx"
import { Icon, type IconName } from "./Icon"

export const tabsStyles = ["underline", "pill", "segmented"] as const
export type TabsStyle = (typeof tabsStyles)[number]

export const tabsAligns = ["start", "center"] as const
export type TabsAlign = (typeof tabsAligns)[number]

// Vertical is the sidebar list of Figma's "Vertical sidebar tabs": Menu Item rows (selected = subtle fill and a check),
// 240 wide beside the panel from md, stacked above it on phones. It ignores style and align.
export const tabsOrientations = ["horizontal", "vertical"] as const
export type TabsOrientation = (typeof tabsOrientations)[number]

export type TabItem = {
  id: string
  label: string
  content: ReactNode
  icon?: IconName
  disabled?: boolean
}

export type TabsProps = {
  items: TabItem[]
  // Names the tab list for screen readers ("Plan details").
  label: string
  style?: TabsStyle
  // Where a horizontal tab list sits over the panel.
  align?: TabsAlign
  orientation?: TabsOrientation
  defaultValue?: string
  value?: string
  onChange?: (id: string) => void
  // Mirrors the active tab in the URL fragment (#pricing) and opens it from there on load.
  syncHash?: boolean
  className?: string
}

const listClasses: Record<TabsStyle, string> = {
  underline: "flex max-w-full overflow-x-auto border-b border-border-default",
  pill: "flex max-w-full gap-8 overflow-x-auto",
  segmented: "flex max-w-full gap-4 overflow-x-auto rounded-md bg-bg-hover p-4",
}

const alignClasses: Record<TabsAlign, string> = {
  start: "self-start",
  center: "self-center",
}

// Menu Item: 40 tall, 12 side padding, Body M. Figma has no hover row for it; the kit uses bg/hover.
const verticalTabClasses = "flex h-40 w-full items-center gap-12 rounded-sm px-12 text-left type-body-m"
const verticalSelectedClasses = "bg-bg-subtle text-text-primary"
const verticalIdleClasses = "text-text-primary hover:bg-bg-hover"

const tabClasses: Record<TabsStyle, string> = {
  // -mb-px puts the 2px underline over the list's 1px border.
  underline: "-mb-px h-48 border-b-2 border-transparent px-16",
  pill: "h-40 rounded-full px-16",
  segmented: "h-32 rounded-sm border border-transparent px-12",
}

const selectedClasses: Record<TabsStyle, string> = {
  underline: "border-border-strong text-text-primary",
  pill: "bg-primary-default text-primary-on",
  segmented: "border-border-default bg-surface text-text-primary",
}

const idleClasses: Record<TabsStyle, string> = {
  underline: "text-text-secondary hover:border-border-control hover:text-text-primary",
  pill: "text-text-secondary hover:bg-bg-hover hover:text-text-primary",
  segmented: "text-text-secondary hover:bg-bg-pressed hover:text-text-primary",
}

// WAI-ARIA tabs: arrow keys (left/right, or up/down when vertical), Home and End move between enabled tabs and
// activate them; only the active tab is in the tab order. The panel sits 40 below the tab list (Figma Tabbed Content).
export function Tabs({
  items,
  label,
  style = "underline",
  align = "start",
  orientation = "horizontal",
  defaultValue,
  value,
  onChange,
  syncHash = false,
  className,
}: TabsProps) {
  const baseId = useId()
  const [internal, setInternal] = useState(defaultValue ?? items.find((item) => !item.disabled)?.id)
  const active = value ?? internal
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const vertical = orientation === "vertical"

  const select = (id: string) => {
    if (value === undefined) setInternal(id)
    onChange?.(id)
    if (syncHash) history.replaceState(null, "", `#${id}`)
  }

  useEffect(() => {
    if (!syncHash) return
    const fromHash = decodeURIComponent(location.hash.slice(1))
    if (items.some((item) => item.id === fromHash && !item.disabled)) select(fromHash)
    // Runs once on load; later changes come from the tabs themselves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const enabled = items.map((item, i) => (item.disabled ? -1 : i)).filter((i) => i !== -1)
    const position = enabled.indexOf(index)
    const [nextKey, previousKey] = vertical ? ["ArrowDown", "ArrowUp"] : ["ArrowRight", "ArrowLeft"]
    let target: number | undefined
    if (event.key === nextKey) target = enabled[(position + 1) % enabled.length]
    else if (event.key === previousKey) target = enabled[(position - 1 + enabled.length) % enabled.length]
    else if (event.key === "Home") target = enabled[0]
    else if (event.key === "End") target = enabled[enabled.length - 1]
    if (target === undefined) return
    event.preventDefault()
    select(items[target].id)
    tabRefs.current[target]?.focus()
  }

  return (
    <div className={cx("flex flex-col gap-40", vertical && "md:flex-row md:items-start md:gap-48", className)}>
      <div
        aria-label={label}
        aria-orientation={orientation}
        className={vertical ? "flex flex-col gap-4 md:w-1/5 md:shrink-0" : cx(listClasses[style], alignClasses[align])}
        role="tablist"
      >
        {items.map((item, index) => {
          const selected = item.id === active
          return (
            <button
              aria-controls={`${baseId}-panel-${item.id}`}
              aria-selected={selected}
              className={cx(
                "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none",
                vertical
                  ? cx(verticalTabClasses, item.disabled ? "text-text-disabled" : selected ? verticalSelectedClasses : verticalIdleClasses)
                  : cx(
                      "flex shrink-0 items-center justify-center gap-8 whitespace-nowrap type-label-m",
                      tabClasses[style],
                      item.disabled ? "text-text-disabled" : selected ? selectedClasses[style] : idleClasses[style],
                    ),
              )}
              disabled={item.disabled}
              id={`${baseId}-tab-${item.id}`}
              key={item.id}
              onClick={() => select(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
            >
              {item.icon ? <Icon name={item.icon} size={vertical ? 20 : 16} /> : null}
              {vertical ? <span className="min-w-0 flex-1">{item.label}</span> : item.label}
              {vertical && selected ? <Icon name="check" size={20} /> : null}
            </button>
          )
        })}
      </div>
      {items.map((item) => (
        <div
          aria-labelledby={`${baseId}-tab-${item.id}`}
          className={cx(
            "type-body-m focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
            vertical && "md:min-w-0 md:flex-1",
          )}
          hidden={item.id !== active}
          id={`${baseId}-panel-${item.id}`}
          key={item.id}
          role="tabpanel"
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
    </div>
  )
}
