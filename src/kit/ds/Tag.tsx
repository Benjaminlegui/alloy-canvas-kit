import { cx } from "./cx"
import { Icon } from "./Icon"

// Read by the component library page. Removable is not a variant: it comes from onRemove.
export const tagVariants = ["default", "colored"] as const

export type TagVariant = (typeof tagVariants)[number]

const variantClasses: Record<TagVariant, string> = {
  default: "border border-border-default bg-surface",
  colored: "bg-primary-subtle",
}

// Figma has no hover state for Tag; a link tag takes the hover fill the kit uses for neutral controls.
const linkHoverClasses: Record<TagVariant, string> = {
  default: "hover:bg-bg-hover",
  colored: "hover:underline",
}

const baseClasses = "inline-flex h-32 items-center gap-4 rounded-sm px-12 type-label-m whitespace-nowrap text-text-primary"

export type TagProps = {
  label: string
  variant?: TagVariant
  className?: string
} & (
  | {
      // Shows a remove button named "Remove {label}".
      onRemove?: () => void
      href?: never
    }
  | {
      // Makes the whole tag a link (a related search, a tag archive page). A link tag can't be removable.
      href: string
      onRemove?: never
    }
)

// Labels, filters or categorises content.
export function Tag({ label, variant = "default", onRemove, href, className }: TagProps) {
  if (href !== undefined) {
    return (
      <a
        className={cx(
          baseClasses,
          variantClasses[variant],
          linkHoverClasses[variant],
          "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none",
          className,
        )}
        href={href}
      >
        {label}
      </a>
    )
  }
  return (
    <span className={cx(baseClasses, variantClasses[variant], className)}>
      {label}
      {onRemove ? (
        <button
          aria-label={`Remove ${label}`}
          // The ::after widens the touch target to 48 x 48 without changing the tag's size.
          className="relative inline-flex rounded-sm after:absolute after:-inset-16 hover:bg-bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          onClick={onRemove}
          type="button"
        >
          <Icon name="close" size={16} />
        </button>
      ) : null}
    </span>
  )
}

// Deprecated aliases kept so existing imports still resolve. Figma has one tag size.
/** @deprecated Figma has one tag size. */
export const tagSizes = ["medium"] as const
/** @deprecated Figma has one tag size. */
export type TagSize = (typeof tagSizes)[number]
