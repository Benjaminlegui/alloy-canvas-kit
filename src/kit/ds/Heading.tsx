import type { ReactNode } from "react"
import { cx } from "./cx"

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
export type HeadingSize = "display" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"

// Text styles Display and H1–H6 (Figma: Desktop/* and Mobile/*, switched at md by the theme).
const sizes: Record<HeadingSize, string> = {
  display: "type-display",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
  h4: "type-h4",
  h5: "type-h5",
  h6: "type-h6",
}

// Read by the component library page.
export const headingSizes = Object.keys(sizes) as HeadingSize[]

// Color comes from the surface the heading sits on.
export function Heading({
  as: Component,
  size,
  id,
  children,
  className,
}: {
  as: HeadingLevel
  size?: HeadingSize
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <Component className={cx(sizes[size ?? Component], className)} id={id}>
      {children}
    </Component>
  )
}
