import { cx } from "./cx"

// Read by the component library page.
export const dividerOrientations = ["horizontal", "vertical"] as const

export type DividerOrientation = (typeof dividerOrientations)[number]

export type DividerProps = {
  orientation?: DividerOrientation
  // Short text in the middle of a horizontal rule ("or"). It stays readable to screen readers.
  label?: string
  className?: string
}

// A 1px rule between pieces of content. Decorative: hidden from screen readers unless it carries a label.
export function Divider({ orientation = "horizontal", label, className }: DividerProps) {
  if (orientation === "vertical") {
    return <span aria-hidden="true" className={cx("block w-0 self-stretch border-l border-border-default", className)} />
  }

  if (label) {
    return (
      <div className={cx("flex w-full items-center gap-12", className)}>
        <span aria-hidden="true" className="flex-1 border-t border-border-default" />
        <span className="type-label-s whitespace-nowrap text-text-secondary">{label}</span>
        <span aria-hidden="true" className="flex-1 border-t border-border-default" />
      </div>
    )
  }

  return <hr aria-hidden="true" className={cx("w-full border-0 border-t border-border-default", className)} />
}

// Deprecated aliases kept so existing imports still resolve. Figma has one line style.
/** @deprecated Figma has one line style. */
export const dividerStyles = ["solid"] as const
/** @deprecated Figma has one line style. */
export type DividerStyle = (typeof dividerStyles)[number]
