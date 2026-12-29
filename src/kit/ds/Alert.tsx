import type { ReactNode } from "react"

import { Button } from "./Button"
import { cx } from "./cx"
import { Icon, type IconName } from "./Icon"

// Read by the component library page.
export const alertTones = ["info", "success", "warning", "error"] as const

export type AlertTone = (typeof alertTones)[number]

export type AlertAction = { label: string; href?: string; onClick?: () => void }

export type AlertProps = {
  tone?: AlertTone
  // Says what happened. With the icon it carries the meaning, never the color alone.
  title?: string
  // The message, one or two sentences.
  children: ReactNode
  action?: AlertAction
  // Shows a dismiss button. Leave it out to keep an error on screen until it is fixed.
  onDismiss?: () => void
  dismissLabel?: string
  // Hides the leading status icon.
  hideIcon?: boolean
  className?: string
}

const toneClasses: Record<AlertTone, { root: string; icon: string }> = {
  info: { root: "bg-info-bg", icon: "text-info-base" },
  success: { root: "bg-success-bg", icon: "text-success-base" },
  warning: { root: "bg-warning-bg", icon: "text-warning-base" },
  error: { root: "bg-error-bg", icon: "text-error-base" },
}

const toneIcons: Record<AlertTone, IconName> = {
  info: "info",
  success: "check",
  warning: "warning",
  error: "error",
}

// An inline status message. Errors block progress, so they interrupt (role="alert"); the rest are announced politely.
export function Alert({
  tone = "info",
  title,
  children,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  hideIcon = false,
  className,
}: AlertProps) {
  const classes = toneClasses[tone]

  return (
    <div
      className={cx("flex items-start gap-12 rounded-md p-16 text-text-primary", classes.root, className)}
      role={tone === "error" ? "alert" : "status"}
    >
      {hideIcon ? null : (
        <span className={cx("flex h-24 shrink-0 items-center", classes.icon)}>
          <Icon name={toneIcons[tone]} size={20} />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col items-start gap-4">
        {title ? <p className="type-label-l">{title}</p> : null}
        <div className="type-body-s">{children}</div>
        {action ? (
          <div className="pt-4">
            {action.href ? (
              <Button href={action.href} size="small" variant="link">
                {action.label}
              </Button>
            ) : (
              <Button onClick={action.onClick} size="small" variant="link">
                {action.label}
              </Button>
            )}
          </div>
        ) : null}
      </div>
      {onDismiss ? (
        <Button
          aria-label={dismissLabel}
          icon={<Icon name="close" size={16} />}
          iconOnly
          onClick={onDismiss}
          size="small"
          variant="ghost"
        />
      ) : null}
    </div>
  )
}
