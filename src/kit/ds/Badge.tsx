import type { ReactNode } from "react"

import { cx } from "./cx"
import { Icon, type IconName } from "./Icon"

// Read by the component library page.
export const badgeTones = ["neutral", "primary", "success", "warning", "error", "info"] as const
export const badgeLeadings = ["none", "dot", "icon"] as const

export type BadgeTone = (typeof badgeTones)[number]
export type BadgeLeading = (typeof badgeLeadings)[number]

// Fill, and the text color that the dot and icon follow.
const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-secondary-sand text-secondary-umber-text",
  primary: "bg-primary-default text-primary-on",
  success: "bg-success-bg text-success-base",
  warning: "bg-warning-bg text-warning-base",
  error: "bg-error-bg text-error-base",
  info: "bg-info-bg text-info-base",
}

export type BadgeProps = {
  // The text says the status; the color never carries it alone.
  children: ReactNode
  tone?: BadgeTone
  leading?: BadgeLeading
  // The glyph shown when leading is "icon".
  icon?: IconName
  className?: string
}

// A static status or count label. Not interactive.
export function Badge({ children, tone = "neutral", leading = "none", icon = "check", className }: BadgeProps) {
  return (
    <span
      className={cx(
        "inline-flex h-24 items-center gap-4 rounded-full px-8 type-label-s whitespace-nowrap",
        toneClasses[tone],
        className,
      )}
    >
      {leading === "dot" ? <span aria-hidden="true" className="size-8 shrink-0 rounded-full bg-current" /> : null}
      {leading === "icon" ? <Icon name={icon} size={16} /> : null}
      {children}
    </span>
  )
}

// Deprecated aliases kept so existing imports still resolve. Figma has no outline badge.
/** @deprecated Use badgeTones. */
export const tones = badgeTones
/** @deprecated Use BadgeTone. */
export type Tone = BadgeTone
/** @deprecated Figma has one badge style. */
export const badgeStyles = ["soft"] as const
/** @deprecated Figma has one badge style. */
export type BadgeStyle = (typeof badgeStyles)[number]
