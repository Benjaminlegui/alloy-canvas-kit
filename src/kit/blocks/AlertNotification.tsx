import { useEffect, useState } from "react"

import { Alert, type AlertAction, type AlertTone, Button, Icon, type IconName, Section, type Surface, cx } from "../ds"

export const alertNotificationVariations = ["inline", "banner"] as const
export type AlertNotificationVariation = (typeof alertNotificationVariations)[number]

export type AlertNotificationProps = {
  id?: string
  // The page section behind the inline alert. The banner fills with its tone instead.
  surface?: Surface
  variation?: AlertNotificationVariation
  tone?: AlertTone
  // Says what happened. The banner shows the message only.
  title?: string
  message: string
  action?: AlertAction
  // Shows the dismiss button. The banner is always dismissible.
  dismissible?: boolean
  dismissLabel?: string
  // Remembers a dismissal in localStorage under this key, so the banner stays closed on the next visit.
  storageKey?: string
}

const bannerTone: Record<AlertTone, { root: string; icon: string; glyph: IconName }> = {
  info: { root: "bg-info-bg", icon: "text-info-base", glyph: "info" },
  success: { root: "bg-success-bg", icon: "text-success-base", glyph: "check" },
  warning: { root: "bg-warning-bg", icon: "text-warning-base", glyph: "warning" },
  error: { root: "bg-error-bg", icon: "text-error-base", glyph: "error" },
}

const readDismissed = (key?: string) => {
  if (!key) return false
  try {
    return window.localStorage.getItem(key) === "dismissed"
  } catch {
    return false
  }
}

export function AlertNotification({
  id,
  surface = "page",
  variation = "inline",
  tone = "info",
  title,
  message,
  action,
  dismissible = false,
  dismissLabel = "Dismiss",
  storageKey,
}: AlertNotificationProps) {
  const [dismissed, setDismissed] = useState(false)

  // Read after mount so the server render and the first client render agree.
  useEffect(() => {
    if (readDismissed(storageKey)) setDismissed(true)
  }, [storageKey])

  const dismiss = () => {
    setDismissed(true)
    if (!storageKey) return
    try {
      window.localStorage.setItem(storageKey, "dismissed")
    } catch {
      // Storage can be unavailable (private mode); the banner still closes for this visit.
    }
  }

  if (dismissed) return null

  if (variation === "banner") {
    const colors = bannerTone[tone]
    return (
      // A bar above the page, not a page section: its own root, filled with the tone.
      <div
        className={cx("px-layout-margin py-12 text-text-primary", colors.root)}
        data-tone="light"
        id={id}
        role={tone === "error" ? "alert" : "status"}
      >
        <div className="mx-auto flex max-w-content items-center gap-12 md:justify-center">
          <Icon className={colors.icon} name={colors.glyph} size={20} />
          <p className="min-w-0 flex-1 type-body-m md:flex-none">
            {title ? <span className="sr-only">{`${title}: `}</span> : null}
            {message}
          </p>
          {action ? (
            <span className="inline-flex">
              {action.href ? (
                <Button href={action.href} size="small" variant="link">
                  {action.label}
                </Button>
              ) : (
                <Button onClick={action.onClick} size="small" variant="link">
                  {action.label}
                </Button>
              )}
            </span>
          ) : null}
          <Button
            aria-label={dismissLabel}
            icon={<Icon name="close" size={20} />}
            iconOnly
            onClick={dismiss}
            size="small"
            variant="ghost"
          />
        </div>
      </div>
    )
  }

  return (
    <Section id={id} padding="small" surface={surface}>
      <div className="mx-auto max-w-3xl" data-tone="light">
        <Alert action={action} dismissLabel={dismissLabel} onDismiss={dismissible ? dismiss : undefined} title={title} tone={tone}>
          {message}
        </Alert>
      </div>
    </Section>
  )
}
