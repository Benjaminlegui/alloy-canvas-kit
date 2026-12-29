import { cx } from "./cx"
import { iconPaths, type IconName } from "./icon-paths"

export type { IconName }
export type IconSize = 16 | 20 | 24

// Read by the component library page.
export const iconNames = Object.keys(iconPaths) as IconName[]
export const iconSizes: IconSize[] = [16, 20, 24]

export type IconProps = {
  name: IconName
  size?: IconSize
  // Gives the icon an accessible name. Leave it out when text next to the icon already says the same thing.
  title?: string
  className?: string
}

// Size 24 draws the 24px optical glyph; 20 and 16 draw the 20px optical glyph, which holds up better small.
export function Icon({ name, size = 16, title, className }: IconProps) {
  const optical = size === 24 ? 24 : 20
  return (
    <svg
      aria-hidden={title ? undefined : true}
      className={cx("shrink-0", className)}
      fill="currentColor"
      focusable="false"
      height={size}
      role={title ? "img" : undefined}
      viewBox={`0 0 ${optical} ${optical}`}
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      {title ? <title>{title}</title> : null}
      <path d={iconPaths[name][optical]} />
    </svg>
  )
}
