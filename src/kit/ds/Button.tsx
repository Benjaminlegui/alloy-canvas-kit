import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactElement,
  ReactNode,
  Ref,
} from "react"

import { cx } from "./cx"
import { Icon, type IconName, type IconSize } from "./Icon"

export type ButtonVariant = "primary" | "secondary" | "link" | "ghost"
export type ButtonSize = "small" | "medium" | "large"
export type ButtonIconPosition = "left" | "right"

// Read by the component library page, so a new variant or size shows up there by itself.
export const buttonVariants: ButtonVariant[] = ["primary", "secondary", "link", "ghost"]
export const buttonSizes: ButtonSize[] = ["small", "medium", "large"]
export const buttonIconPositions: ButtonIconPosition[] = ["left", "right"]

// An icon name draws the kit Icon at the size the design gives each button size; an element is rendered as is.
type ButtonIcon = IconName | ReactElement

type SharedButtonBase = {
  size?: ButtonSize
  loading?: boolean
  disabled?: boolean
  className?: string
}

type StandardButtonContent = {
  variant?: ButtonVariant
  icon?: ButtonIcon
  iconPosition?: ButtonIconPosition
  iconOnly?: false
  children: ReactNode
  "aria-label"?: string
}

// Icon Button in Figma: square, no label, no link style. The aria-label is its name.
type IconOnlyButtonContent = {
  variant?: Exclude<ButtonVariant, "link">
  icon: ButtonIcon
  iconPosition?: never
  iconOnly: true
  children?: never
  "aria-label": string
}

type SharedButtonProps = SharedButtonBase & (StandardButtonContent | IconOnlyButtonContent)

type ButtonAsButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "children" | "className" | "disabled"> & {
    href?: undefined
    // Passed through to the button (React 19 ref as a prop), e.g. to return focus to a menu toggle.
    ref?: Ref<HTMLButtonElement>
  }

type ButtonAsLinkProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "aria-label" | "children" | "className" | "href"> & {
    href: string
    ref?: Ref<HTMLAnchorElement>
  }

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

type VariantClasses = { base: string; interactive: string; disabled: string; icon: string; iconDisabled: string }

// Secondary and Link switch to their inverse tokens on dark surfaces. Ghost has no inverse tokens in the design, so on
// dark surfaces it uses the inverse text, icon and hover colors. Primary keeps its fill everywhere.
// Ghost has no resting fill: Figma binds it to bg/default (white), which only reads as "no fill" on the page color.
const variantClasses: Record<ButtonVariant, VariantClasses> = {
  primary: {
    base: "bg-button-primary-bg-default text-button-primary-label-default",
    interactive: "hover:bg-button-primary-bg-hover active:bg-button-primary-bg-pressed",
    disabled: "bg-button-primary-bg-disabled text-button-primary-label-disabled",
    icon: "text-button-primary-icon-default",
    iconDisabled: "text-button-primary-icon-disabled",
  },
  secondary: {
    base: "border border-button-secondary-border-default text-button-secondary-label-default on-dark:border-button-secondary-inverse-border-default on-dark:text-button-secondary-inverse-label-default",
    interactive:
      "hover:bg-button-secondary-bg-hover active:bg-button-secondary-bg-pressed on-dark:hover:bg-button-secondary-inverse-bg-hover on-dark:active:bg-button-secondary-inverse-bg-pressed",
    disabled:
      "border border-button-secondary-border-disabled text-button-secondary-label-disabled on-dark:border-button-secondary-inverse-border-disabled on-dark:text-button-secondary-inverse-label-disabled",
    icon: "text-button-secondary-icon-default on-dark:text-button-secondary-inverse-icon-default",
    iconDisabled: "text-button-secondary-icon-disabled on-dark:text-button-secondary-inverse-icon-disabled",
  },
  link: {
    base: "group text-text-link-label-default on-dark:text-text-link-inverse-label-default",
    interactive:
      "hover:text-text-link-label-hover hover:underline active:text-text-link-label-pressed on-dark:hover:text-text-link-inverse-label-hover on-dark:active:text-text-link-inverse-label-pressed",
    disabled: "text-text-link-label-disabled on-dark:text-text-link-inverse-label-disabled",
    icon: "text-text-link-icon-default group-hover:text-text-link-icon-hover group-active:text-text-link-icon-pressed on-dark:text-text-link-inverse-icon-default on-dark:group-hover:text-text-link-inverse-icon-hover on-dark:group-active:text-text-link-inverse-icon-pressed",
    iconDisabled: "text-text-link-icon-disabled on-dark:text-text-link-inverse-icon-disabled",
  },
  ghost: {
    base: "text-button-ghost-label-default on-dark:text-inverse-text",
    interactive:
      "hover:bg-button-ghost-bg-hover active:bg-button-ghost-bg-pressed on-dark:hover:bg-inverse-bg-hover on-dark:active:bg-inverse-bg-pressed",
    disabled: "bg-button-ghost-bg-disabled text-button-ghost-label-disabled on-dark:bg-transparent on-dark:text-inverse-disabled",
    icon: "text-button-ghost-icon-default on-dark:text-inverse-icon",
    iconDisabled: "text-button-ghost-icon-disabled on-dark:text-inverse-disabled",
  },
}

// Icon Button has its own token set; its secondary also has inverse tokens.
const iconOnlyVariantClasses: Record<Exclude<ButtonVariant, "link">, VariantClasses> = {
  primary: {
    base: "bg-icon-button-primary-bg-default",
    interactive: "hover:bg-icon-button-primary-bg-hover active:bg-icon-button-primary-bg-pressed",
    disabled: "bg-icon-button-primary-bg-disabled",
    icon: "text-icon-button-primary-icon-default",
    iconDisabled: "text-icon-button-primary-icon-disabled",
  },
  secondary: {
    base: "border border-icon-button-secondary-border-default on-dark:border-icon-button-secondary-inverse-border-default",
    interactive:
      "hover:bg-icon-button-secondary-bg-hover active:bg-icon-button-secondary-bg-pressed on-dark:hover:bg-icon-button-secondary-inverse-bg-hover on-dark:active:bg-icon-button-secondary-inverse-bg-pressed",
    disabled:
      "border border-icon-button-secondary-border-disabled on-dark:border-icon-button-secondary-inverse-border-disabled",
    icon: "text-icon-button-secondary-icon-default on-dark:text-icon-button-secondary-inverse-icon-default",
    iconDisabled: "text-icon-button-secondary-icon-disabled on-dark:text-icon-button-secondary-inverse-icon-disabled",
  },
  ghost: {
    base: "",
    interactive:
      "hover:bg-icon-button-ghost-bg-hover active:bg-icon-button-ghost-bg-pressed on-dark:hover:bg-inverse-bg-hover on-dark:active:bg-inverse-bg-pressed",
    disabled: "",
    icon: "text-icon-button-ghost-icon-default on-dark:text-inverse-icon",
    iconDisabled: "text-icon-button-ghost-icon-disabled on-dark:text-inverse-disabled",
  },
}

const sizeClasses: Record<ButtonSize, string> = {
  small: "h-button-height-small px-button-padding-x-small type-label-m",
  medium: "h-button-height-medium px-button-padding-x-medium type-label-m",
  large: "h-button-height-large px-button-padding-x-large type-label-l",
}

// Link keeps the button height but has no side padding.
const linkSizeClasses: Record<ButtonSize, string> = {
  small: "h-button-height-small type-label-m",
  medium: "h-button-height-medium type-label-m",
  large: "h-button-height-large type-label-l",
}

const iconOnlySizeClasses: Record<ButtonSize, string> = {
  small: "size-icon-button-size-small",
  medium: "size-icon-button-size-medium",
  large: "size-icon-button-size-large",
}

const iconSizes: Record<ButtonSize, IconSize> = { small: 16, medium: 20, large: 20 }
const iconOnlyIconSizes: Record<ButtonSize, IconSize> = { small: 16, medium: 20, large: 24 }

// The focus ring sits 2px outside the button (Figma button/focus/offset) with its own radius, so it is drawn
// on ::after rather than with outline, which would follow the button's radius.
const baseClasses =
  "relative inline-flex shrink-0 items-center justify-center gap-button-gap whitespace-nowrap rounded-button transition-colors outline-none motion-reduce:transition-none focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:-inset-4 focus-visible:after:rounded-button-focus focus-visible:after:border-2 focus-visible:after:border-button-focus-ring on-dark:focus-visible:after:border-inverse-border"

function ButtonGlyph({ icon, size, className }: { icon: ButtonIcon; size: IconSize; className: string }) {
  return (
    <span aria-hidden="true" className={cx("inline-flex shrink-0", className)}>
      {typeof icon === "string" ? <Icon name={icon} size={size} /> : icon}
    </span>
  )
}

function Spinner({ size, className }: { size: IconSize; className: string }) {
  return (
    <span aria-hidden="true" className={cx("inline-flex shrink-0 animate-spin motion-reduce:animate-none", className)}>
      <Icon name="progress-activity" size={size} />
    </span>
  )
}

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "medium",
    icon,
    iconPosition = "left",
    iconOnly = false,
    loading = false,
    disabled = false,
    children,
    className,
    href,
    ...rest
  } = props

  const colors = iconOnly
    ? iconOnlyVariantClasses[variant === "link" ? "primary" : variant]
    : variantClasses[variant]
  const glyphSize = iconOnly ? iconOnlyIconSizes[size] : iconSizes[size]
  const iconColor = disabled ? colors.iconDisabled : colors.icon
  const blocked = disabled || loading

  const classes = cx(
    baseClasses,
    iconOnly ? iconOnlySizeClasses[size] : variant === "link" ? linkSizeClasses[size] : sizeClasses[size],
    colors.base,
    disabled ? cx(colors.disabled, "cursor-not-allowed") : loading ? "cursor-progress" : colors.interactive,
    className,
  )

  // Loading shows the spinner in place of the icon, before the label.
  const content = iconOnly ? (
    loading ? <Spinner className={iconColor} size={glyphSize} /> : <ButtonGlyph className={iconColor} icon={icon!} size={glyphSize} />
  ) : (
    <>
      {loading ? <Spinner className={iconColor} size={glyphSize} /> : null}
      {!loading && icon && iconPosition === "left" ? <ButtonGlyph className={iconColor} icon={icon} size={glyphSize} /> : null}
      {children}
      {!loading && icon && iconPosition === "right" ? <ButtonGlyph className={iconColor} icon={icon} size={glyphSize} /> : null}
    </>
  )

  if (href !== undefined) {
    const { onClick, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a
        {...anchorProps}
        aria-busy={loading || undefined}
        aria-disabled={blocked || undefined}
        className={classes}
        // A disabled link has no href, so it is not followed or focused.
        href={disabled ? undefined : href}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (blocked) {
            event.preventDefault()
            return
          }
          onClick?.(event)
        }}
      >
        {content}
      </a>
    )
  }

  const { onClick, type, ...buttonProps } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button
      {...buttonProps}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={classes}
      disabled={disabled}
      onClick={(event) => {
        if (loading) {
          event.preventDefault()
          return
        }
        onClick?.(event)
      }}
      type={type ?? "button"}
    >
      {content}
    </button>
  )
}
