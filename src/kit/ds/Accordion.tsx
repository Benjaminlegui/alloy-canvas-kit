import { type ReactNode, useEffect, useId, useRef, useState } from "react"

import { cx } from "./cx"
import type { HeadingLevel } from "./Heading"
import { Icon, type IconName } from "./Icon"

export const accordionStyles = ["bordered", "flush", "icon-led"] as const
export type AccordionStyle = (typeof accordionStyles)[number]

export const accordionTypes = ["single", "multiple"] as const
export type AccordionType = (typeof accordionTypes)[number]

export type AccordionItem = {
  id: string
  title: string
  content: ReactNode
  // Icon led only: replaces the leading plus and minus, and a chevron on the right shows the state instead.
  icon?: IconName
}

export type AccordionProps = {
  items: AccordionItem[]
  style?: AccordionStyle
  // Single keeps one item open at a time; multiple lets several stay open.
  type?: AccordionType
  defaultOpen?: string[]
  // The heading level that wraps each question. Pick it from the page outline.
  headingAs?: HeadingLevel
  className?: string
}

const rootClasses: Record<AccordionStyle, string> = {
  bordered: "flex flex-col gap-8",
  flush: "flex flex-col",
  "icon-led": "flex flex-col",
}

const itemClasses: Record<AccordionStyle, string> = {
  bordered: "rounded-md border border-border-default bg-surface",
  flush: "border-b border-border-default",
  "icon-led": "border-b border-border-default",
}

// Padding lives on the button and the panel's inner box, so the whole header is the click target
// and a closed item is exactly as tall as its header.
const buttonPadding: Record<AccordionStyle, string> = {
  bordered: "rounded-md px-16 py-16 aria-expanded:pb-12",
  flush: "py-16 aria-expanded:pb-12",
  "icon-led": "py-16 aria-expanded:pb-12",
}

const panelPadding: Record<AccordionStyle, string> = {
  bordered: "px-16 pb-16",
  flush: "pb-16",
  "icon-led": "pb-16 pl-32",
}

// Closed panels use hidden="until-found", so find-in-page still reaches them; the browser fires beforematch to open one.
function Panel({
  id,
  labelledBy,
  open,
  region,
  onFound,
  className,
  children,
}: {
  id: string
  labelledBy: string
  open: boolean
  region: boolean
  onFound: () => void
  className: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (open) node.removeAttribute("hidden")
    else node.setAttribute("hidden", "until-found")
    node.addEventListener("beforematch", onFound)
    return () => node.removeEventListener("beforematch", onFound)
  }, [open, onFound])
  return (
    <div aria-labelledby={region ? labelledBy : undefined} id={id} ref={ref} role={region ? "region" : undefined}>
      <div className={cx("type-body-m text-text-secondary", className)}>{children}</div>
    </div>
  )
}

export function Accordion({
  items,
  style = "bordered",
  type = "single",
  defaultOpen = [],
  headingAs: HeadingTag = "h3",
  className,
}: AccordionProps) {
  const baseId = useId()
  const multiple = type === "multiple"
  const [open, setOpen] = useState<string[]>(multiple ? defaultOpen : defaultOpen.slice(0, 1))
  const toggle = (id: string, force?: boolean) =>
    setOpen((current) => {
      const isOpen = current.includes(id)
      const next = force ?? !isOpen
      if (next === isOpen) return current
      if (!next) return current.filter((other) => other !== id)
      return multiple ? [...current, id] : [id]
    })
  // Regions help with a few panels and become noise with many.
  const region = items.length <= 6

  return (
    <div className={cx(rootClasses[style], className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id)
        const buttonId = `${baseId}-button-${item.id}`
        const panelId = `${baseId}-panel-${item.id}`
        const chevron = <Icon name={isOpen ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={20} />
        const leading = style === "icon-led" ? (item.icon ?? (isOpen ? "remove" : "add")) : null
        return (
          <div className={itemClasses[style]} key={item.id}>
            <HeadingTag className="type-label-l text-text-primary">
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className={cx(
                  "flex w-full items-center gap-12 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring",
                  buttonPadding[style],
                )}
                id={buttonId}
                onClick={() => toggle(item.id)}
                type="button"
              >
                {leading ? <Icon name={leading} size={20} /> : null}
                <span className="min-w-0 flex-1">{item.title}</span>
                {style !== "icon-led" || item.icon ? chevron : null}
              </button>
            </HeadingTag>
            <Panel
              className={panelPadding[style]}
              id={panelId}
              labelledBy={buttonId}
              onFound={() => toggle(item.id, true)}
              open={isOpen}
              region={region}
            >
              {item.content}
            </Panel>
          </div>
        )
      })}
    </div>
  )
}
