import { type ReactElement, cloneElement, useEffect, useId, useRef, useState } from "react"

import { cx } from "./cx"

// Read by the component library page.
export const tooltipPlacements = ["top", "right", "bottom", "left"] as const
export const tooltipThemes = ["dark", "light"] as const

// Where the tooltip sits relative to its control.
export type TooltipPlacement = (typeof tooltipPlacements)[number]
export type TooltipTheme = (typeof tooltipThemes)[number]

export type TooltipProps = {
  // One short line of plain text. Anything with a title, links or more than one line is a popover, not a tooltip.
  content: string
  placement?: TooltipPlacement
  theme?: TooltipTheme
  // The control it describes: one focusable element that accepts aria-describedby.
  children: ReactElement<{ "aria-describedby"?: string }>
  className?: string
}

// The bubble sits 8px from the control, so the arrow tip (about 6px) stays clear of it.
const bubblePosition: Record<TooltipPlacement, string> = {
  top: "bottom-full left-1/2 mb-8 -translate-x-1/2",
  right: "left-full top-1/2 ml-8 -translate-y-1/2",
  bottom: "top-full left-1/2 mt-8 -translate-x-1/2",
  left: "right-full top-1/2 mr-8 -translate-y-1/2",
}

// A rotated square, half of it under the body: a 12 x 6 triangle on the side facing the control.
const arrowPosition: Record<TooltipPlacement, string> = {
  top: "-bottom-4 left-1/2 -translate-x-1/2",
  right: "-left-4 top-1/2 -translate-y-1/2",
  bottom: "-top-4 left-1/2 -translate-x-1/2",
  left: "-right-4 top-1/2 -translate-y-1/2",
}

const themeClasses: Record<TooltipTheme, { body: string; arrow: string }> = {
  dark: { body: "bg-secondary-umber text-secondary-on-umber", arrow: "bg-secondary-umber" },
  light: { body: "border border-border-default bg-surface text-text-primary", arrow: "bg-border-default" },
}

// A short hint for a control (WAI-ARIA tooltip pattern). Shows on hover and on keyboard focus, stays while the
// pointer is over it, and hides on Escape or blur. It only adds to the control's name, never replaces it.
export function Tooltip({ content, placement = "top", theme = "dark", children, className }: TooltipProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const hideTimer = useRef<number | undefined>(undefined)

  const show = () => {
    window.clearTimeout(hideTimer.current)
    setOpen(true)
  }
  // A short delay lets the pointer cross the gap between the control and the bubble.
  const hideSoon = () => {
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setOpen(false), 100)
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  useEffect(() => () => window.clearTimeout(hideTimer.current), [])

  const describedBy = [children.props["aria-describedby"], id].filter(Boolean).join(" ")
  const classes = themeClasses[theme]

  return (
    <span
      className={cx("relative inline-flex", className)}
      onBlur={() => setOpen(false)}
      onFocus={show}
      onPointerEnter={show}
      onPointerLeave={hideSoon}
    >
      {cloneElement(children, { "aria-describedby": describedBy })}
      <span
        className={cx("absolute z-10 rounded-sm shadow-overlay", bubblePosition[placement], !open && "hidden")}
        id={id}
        role="tooltip"
      >
        <span aria-hidden="true" className={cx("absolute size-8 rotate-45", classes.arrow, arrowPosition[placement])} />
        <span className={cx("relative block rounded-sm px-12 py-8 type-label-s whitespace-nowrap", classes.body)}>
          {content}
        </span>
      </span>
    </span>
  )
}
