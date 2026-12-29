import { useEffect, useId, useState } from "react"
import { type Action, Button, Icon, Section, SectionHeader, type Surface, cx, isDarkSurface } from "../ds"

export const promotionalBannerVariations = ["announcement", "section", "countdown"] as const
export type PromotionalBannerVariation = (typeof promotionalBannerVariations)[number]

export type CountdownLabels = {
  days: string
  hours: string
  minutes: string
  endsIn: (text: string) => string
}

export type PromotionalBannerProps = {
  // Keys the dismissal in localStorage, so a dismissed bar stays hidden on the next pages and visits.
  id?: string
  surface?: Surface
  // announcement: slim bar above the header. countdown: the bar with a live timer. section: a full-width page section.
  variation?: PromotionalBannerVariation
  message: string
  // The supporting line of the section variation.
  description?: string
  headingLevel?: "h2" | "h3"
  action?: Action
  // Bars only: shows a close button; the choice is kept in localStorage under the id.
  dismissible?: boolean
  dismissLabel?: string
  // Countdown only: when the offer ends (ISO date). The banner hides itself once it has passed.
  endsAt?: string
  countdownLabels?: CountdownLabels
  // The bar's landmark name.
  label?: string
}

const defaultCountdownLabels: CountdownLabels = {
  days: "Days",
  hours: "Hrs",
  minutes: "Min",
  endsIn: (text) => `Ends in ${text}`,
}

const storageKey = (id: string) => `promo-banner-dismissed:${id}`

function readDismissed(id?: string) {
  if (!id) return false
  try {
    return window.localStorage.getItem(storageKey(id)) === "1"
  } catch {
    return false
  }
}

function remaining(endsAt: string, now: number) {
  const ms = Math.max(0, new Date(endsAt).getTime() - now)
  const minutes = Math.floor(ms / 60000)
  return {
    done: ms === 0,
    days: Math.floor(minutes / 1440),
    hours: Math.floor((minutes % 1440) / 60),
    minutes: minutes % 60,
  }
}

// Ticks once per second so the minute rolls over on time.
function useNow(enabled: boolean) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (!enabled) return
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [enabled])
  return now
}

const pad = (n: number) => String(n).padStart(2, "0")

export function PromotionalBanner({
  id,
  surface = "brand",
  variation = "announcement",
  message,
  description,
  headingLevel = "h2",
  action,
  dismissible = true,
  dismissLabel = "Dismiss announcement",
  endsAt,
  countdownLabels = defaultCountdownLabels,
  label = "Announcement",
}: PromotionalBannerProps) {
  const headingId = useId()
  const [dismissed, setDismissed] = useState(() => readDismissed(id))
  const now = useNow(variation === "countdown" && Boolean(endsAt))
  const dark = isDarkSurface(surface)

  if (variation === "section") {
    return (
      <Section aria-labelledby={headingId} id={id} padding="compact" surface={surface}>
        <SectionHeader
          align="center"
          description={description}
          headingId={headingId}
          headingLevel={headingLevel}
          primaryAction={action}
          title={message}
        />
      </Section>
    )
  }

  const time = variation === "countdown" && endsAt ? remaining(endsAt, now) : undefined
  if (dismissed || time?.done) return null

  const dismiss = () => {
    setDismissed(true)
    if (!id) return
    try {
      window.localStorage.setItem(storageKey(id), "1")
    } catch {
      // Storage blocked: the bar stays hidden until the page reloads.
    }
  }

  const units = time
    ? [
        { value: pad(time.days), label: countdownLabels.days },
        { value: pad(time.hours), label: countdownLabels.hours },
        { value: pad(time.minutes), label: countdownLabels.minutes },
      ]
    : []

  return (
    <div
      aria-label={label}
      className={cx(`surface-${surface}`, "px-layout-margin py-12")}
      data-tone={dark ? "dark" : "light"}
      role="region"
    >
      <div className="mx-auto flex max-w-content flex-col items-center justify-center gap-8 text-center md:flex-row md:gap-16 md:text-left">
        <p className="type-label-l">{message}</p>
        {time ? (
          <>
            <p className="sr-only">
              {countdownLabels.endsIn(
                `${time.days} ${countdownLabels.days}, ${time.hours} ${countdownLabels.hours}, ${time.minutes} ${countdownLabels.minutes}`,
              )}
            </p>
            <ul aria-hidden="true" className="flex items-center gap-8">
              {units.map((unit) => (
                <li key={unit.label} className="flex flex-col items-center rounded-sm bg-surface-raised px-8 py-4">
                  <span className="type-label-l text-text-primary">{unit.value}</span>
                  <span className="type-caption text-text-secondary">{unit.label}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {/* The close button follows the action, so it stays in the same row on mobile. */}
        {action || dismissible ? (
          <div className="flex items-center gap-16">
            {action ? (
              <Button href={action.href} size="small" variant={action.variant ?? (dark ? "primary" : "secondary")}>
                {action.label}
              </Button>
            ) : null}
            {dismissible ? (
              <button
                aria-label={dismissLabel}
                className="inline-flex size-icon-button-size-small shrink-0 items-center justify-center rounded-icon-button hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring on-dark:hover:bg-inverse-bg-hover on-dark:focus-visible:outline-inverse-border"
                onClick={dismiss}
                type="button"
              >
                <Icon name="close" size={20} />
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}
