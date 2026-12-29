import { useId, useMemo, useState } from "react"

import { type Action, Badge, type BadgeTone, Button, Heading, Icon, Section, SectionHeader, type Surface, cx } from "../ds"

export const eventsArchiveVariations = ["calendar", "list", "cards", "rsvp"] as const
export type EventsArchiveVariation = (typeof eventsArchiveVariations)[number]

export type EventItem = {
  title: string
  // ISO date, "2026-06-12". Read as a calendar date, with no time zone shift.
  date: string
  // The short name shown inside a calendar day ("Summit").
  shortTitle?: string
  location?: string
  // "In person", "Online".
  format?: { label: string; tone?: BadgeTone }
  href?: string
  // Register / RSVP, shown in the "rsvp" variation.
  action?: Action
}

export type EventsArchiveLabels = {
  previousMonth: string
  nextMonth: string
  // The card button, "Details".
  details: string
}

export type EventsArchiveProps = {
  id?: string
  surface?: Surface
  variation?: EventsArchiveVariation
  eyebrow?: string
  title: string
  headingLevel?: "h1" | "h2"
  description?: string
  events: EventItem[]
  // The month the calendar opens on, "2026-06". Defaults to the month of the first event.
  initialMonth?: string
  // 1 starts weeks on Monday, 0 on Sunday.
  weekStartsOn?: 0 | 1
  // BCP 47 locale for month and weekday names.
  locale?: string
  labels?: Partial<EventsArchiveLabels>
}

const defaultLabels: EventsArchiveLabels = { previousMonth: "Previous month", nextMonth: "Next month", details: "Details" }

// Dates are handled in UTC so "2026-06-12" is the 12th everywhere.
const parseDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1))
}
const isoDay = (date: Date) => date.toISOString().slice(0, 10)
const format = (locale: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...options })

export function EventsArchive({
  id,
  surface = "page",
  variation = "list",
  headingLevel = "h2",
  events,
  initialMonth,
  weekStartsOn = 1,
  locale = "en-US",
  labels,
  ...header
}: EventsArchiveProps) {
  const headingId = useId()
  const text = { ...defaultLabels, ...labels }
  const itemLevel = headingLevel === "h1" ? "h2" : "h3"
  const sorted = useMemo(() => [...events].sort((a, b) => a.date.localeCompare(b.date)), [events])

  return (
    <Section id={id} surface={surface} aria-labelledby={headingId}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader {...header} headingId={headingId} headingLevel={headingLevel} />
        {variation === "calendar" ? (
          <MonthCalendar
            events={sorted}
            initialMonth={initialMonth ?? sorted[0]?.date.slice(0, 7)}
            labels={text}
            level={itemLevel}
            locale={locale}
            weekStartsOn={weekStartsOn}
          />
        ) : variation === "cards" ? (
          <ul className="grid gap-24 md:grid-cols-2 lg:grid-cols-3">
            {sorted.map((event) => (
              <li key={`${event.date}-${event.title}`}>
                <EventCard detailsLabel={text.details} event={event} level={itemLevel} locale={locale} />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="border-t border-border-default">
            {sorted.map((event) => (
              <li className="border-b border-border-default" key={`${event.date}-${event.title}`}>
                <EventRow event={event} level={itemLevel} locale={locale} withAction={variation === "rsvp"} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

function EventTitle({ event, level, className }: { event: EventItem; level: "h2" | "h3"; className?: string }) {
  return (
    <Heading as={level} className={className} size="h5">
      {event.href ? (
        <a
          className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          href={event.href}
        >
          {event.title}
        </a>
      ) : (
        event.title
      )}
    </Heading>
  )
}

function EventRow({ event, level, locale, withAction }: { event: EventItem; level: "h2" | "h3"; locale: string; withAction: boolean }) {
  const date = parseDate(event.date)
  return (
    <article className="flex flex-col gap-12 py-24 md:flex-row md:items-center md:gap-24">
      <time className="flex flex-col items-start md:w-64 md:shrink-0 md:items-center" dateTime={event.date}>
        <span className="type-h3">{format(locale, { day: "2-digit" }).format(date)}</span>
        <span className="type-preheader text-text-secondary on-dark:text-inverse-text-hover">
          {format(locale, { month: "short" }).format(date)}
        </span>
      </time>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <EventTitle event={event} level={level} />
        {event.location ? (
          <p className="flex items-center gap-4 type-body-s text-text-secondary on-dark:text-inverse-text-hover">
            <Icon name="location-on" size={16} />
            {event.location}
          </p>
        ) : null}
      </div>
      {event.format || (withAction && event.action) ? (
        <div className="flex flex-col items-start gap-12 md:flex-row md:items-center md:gap-24">
          {event.format ? <Badge tone={event.format.tone ?? "neutral"}>{event.format.label}</Badge> : null}
          {withAction && event.action ? (
            <Button href={event.action.href} variant={event.action.variant ?? "primary"}>
              {event.action.label}
            </Button>
          ) : null}
        </div>
      ) : null}
    </article>
  )
}

function EventCard({ event, level, locale, detailsLabel }: { event: EventItem; level: "h2" | "h3"; locale: string; detailsLabel: string }) {
  const date = parseDate(event.date)
  const day = format(locale, { day: "2-digit" }).format(date)
  const month = format(locale, { month: "short" }).format(date)
  return (
    <article className="flex h-full flex-col items-start gap-12 md:gap-16 rounded-lg border border-border-default bg-surface p-24 text-text-primary">
      <time dateTime={event.date}>
        <Badge tone="primary">{`${day} ${month}`}</Badge>
      </time>
      <div className="flex flex-col gap-12 md:gap-8">
        <Heading as={level} size="h5">
          {event.title}
        </Heading>
        {event.location ? <p className="type-body-s text-text-secondary">{event.location}</p> : null}
      </div>
      {event.href ? (
        <Button aria-label={`${detailsLabel}: ${event.title}`} href={event.href} variant="secondary">
          {detailsLabel}
        </Button>
      ) : null}
    </article>
  )
}

function MonthCalendar({
  events,
  initialMonth,
  weekStartsOn,
  locale,
  labels,
  level,
}: {
  events: EventItem[]
  initialMonth?: string
  weekStartsOn: 0 | 1
  locale: string
  labels: EventsArchiveLabels
  level: "h2" | "h3"
}) {
  const [month, setMonth] = useState(() => parseDate(`${initialMonth ?? new Date().toISOString().slice(0, 7)}-01`))
  const year = month.getUTCFullYear()
  const monthIndex = month.getUTCMonth()
  const monthLabel = format(locale, { month: "long", year: "numeric" }).format(month)
  const shift = (by: number) => setMonth(new Date(Date.UTC(year, monthIndex + by, 1)))

  const byDay = useMemo(() => {
    const map = new Map<string, EventItem[]>()
    for (const event of events) map.set(event.date, [...(map.get(event.date) ?? []), event])
    return map
  }, [events])

  // Whole weeks covering the month, starting on weekStartsOn.
  const lead = (month.getUTCDay() - weekStartsOn + 7) % 7
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate()
  const weekCount = Math.ceil((lead + daysInMonth) / 7)
  const weeks = Array.from({ length: weekCount }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => new Date(Date.UTC(year, monthIndex, 1 - lead + w * 7 + d))),
  )
  const weekdayLong = format(locale, { weekday: "long" })
  const weekdayShort = format(locale, { weekday: "short" })
  const dayLabel = format(locale, { weekday: "long", month: "long", day: "numeric" })

  return (
    <div className="flex flex-col gap-16">
      <div className="flex items-center justify-between gap-16">
        <div aria-live="polite">
          <Heading as={level} size="h4">
            {monthLabel}
          </Heading>
        </div>
        <div className="flex items-center gap-4">
          <Button aria-label={labels.previousMonth} icon="chevron-left" iconOnly onClick={() => shift(-1)} variant="ghost" />
          <Button aria-label={labels.nextMonth} icon="chevron-right" iconOnly onClick={() => shift(1)} variant="ghost" />
        </div>
      </div>
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">{monthLabel}</caption>
        <thead>
          <tr>
            {weeks[0].map((day) => (
              <th
                abbr={weekdayLong.format(day)}
                className="pb-8 text-left type-label-s text-text-secondary on-dark:text-inverse-text-hover"
                key={day.getUTCDay()}
                scope="col"
              >
                {weekdayShort.format(day)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={isoDay(week[0])}>
              {week.map((day) => {
                const iso = isoDay(day)
                const dayEvents = byDay.get(iso) ?? []
                const outside = day.getUTCMonth() !== monthIndex
                return (
                  <td
                    aria-label={dayEvents.length ? undefined : dayLabel.format(day)}
                    className={cx(
                      "h-56 border border-border-default p-8 align-top md:h-96",
                      dayEvents.length ? "bg-primary-subtle text-text-primary" : "bg-surface text-text-primary",
                    )}
                    key={iso}
                  >
                    <div className="flex flex-col gap-4 overflow-hidden">
                      <time className={cx("type-label-s", outside && "text-text-secondary")} dateTime={iso}>
                        {day.getUTCDate()}
                      </time>
                      {dayEvents.map((event) => (
                        // Mobile cells only fit the tint; the name stays for screen readers.
                        <span className="sr-only type-caption md:not-sr-only md:truncate" key={event.title}>
                          {event.href ? (
                            <a
                              className="rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                              href={event.href}
                            >
                              {event.shortTitle ?? event.title}
                            </a>
                          ) : (
                            event.shortTitle ?? event.title
                          )}
                        </span>
                      ))}
                    </div>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
