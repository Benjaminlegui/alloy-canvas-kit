import type { ElementType, ReactNode } from "react"
import { cx } from "./cx"

// The page-section surfaces of the design system (Figma: Component tokens → surface/*).
export const surfaces = ["page", "subtle", "inverse", "brand", "brand-strong", "brand-subtle", "mint", "teal", "sand", "umber"] as const
export type Surface = (typeof surfaces)[number]

// Surfaces whose text color is light. Components inside them switch to their inverse tokens (the on-dark variant).
const darkSurfaces: ReadonlySet<Surface> = new Set(["inverse", "brand-strong", "teal", "umber"])
export const isDarkSurface = (surface: Surface) => darkSurfaces.has(surface)

// Vertical padding. Default is the layout section padding (56 mobile / 96 desktop); the others are the values the
// Figma blocks use where a section is shorter or taller than that (mobile / desktop):
// spacious 64 / 120 (full-bleed spotlight, ambient video), compact 40 / 64 (interior hero, page header, logo strip,
// inline newsletter), small 32 / 40 (inline call to action, inline alerts), strip 24 / 24 (footer strip), none.
export const sectionPaddings = ["default", "spacious", "compact", "small", "strip", "none"] as const
export type SectionPadding = (typeof sectionPaddings)[number]

const paddingClasses: Record<SectionPadding, string> = {
  default: "py-layout-section-padding",
  spacious: "py-64 md:py-120",
  compact: "py-40 md:py-64",
  small: "py-32 md:py-40",
  strip: "py-24",
  none: "py-0",
}

export type SectionProps = {
  surface?: Surface
  padding?: SectionPadding
  as?: "section" | "div" | "footer" | "header"
  id?: string
  "aria-labelledby"?: string
  children: ReactNode
  className?: string
}

export function Section({ surface = "page", padding = "default", as = "section", children, className, ...props }: SectionProps) {
  const Component = as as ElementType
  return (
    <Component
      className={cx(`surface-${surface}`, "px-layout-margin", paddingClasses[padding], className)}
      data-tone={isDarkSurface(surface) ? "dark" : "light"}
      {...props}
    >
      <div className="mx-auto max-w-content">{children}</div>
    </Component>
  )
}
