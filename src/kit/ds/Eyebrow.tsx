import type { ReactNode } from "react"
import { cx } from "./cx"

// Text style Preheader. Color comes from the surface.
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("type-preheader", className)}>{children}</p>
}
