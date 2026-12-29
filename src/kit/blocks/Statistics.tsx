import { useEffect, useId, useRef, useState } from "react"
import { cx, Icon, type IconName, Section, SectionHeader, type Surface } from "../ds"
import type { Stat } from "./types"

export const statisticsVariations = ["grid", "icons", "count-up", "progress", "callout"] as const
export type StatisticsVariation = (typeof statisticsVariations)[number]

export type StatisticsItem = Stat & {
  // Shown above the number in the "icons" variation.
  icon?: IconName
  // 0–100, the filled share of the bar in the "progress" variation.
  progress?: number
}

export type StatisticsProps = {
  id?: string
  surface?: Surface
  variation?: StatisticsVariation
  eyebrow?: string
  // The Figma frames have no intro; pass a title to add one.
  title?: string
  description?: string
  headingLevel?: "h1" | "h2"
  // "callout" shows the first item only.
  items: StatisticsItem[]
}

const columns: Record<number, string> = { 1: "md:grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3" }

export function Statistics({ id, surface = "page", variation = "grid", headingLevel = "h2", eyebrow, title, description, items }: StatisticsProps) {
  const headingId = useId()
  return (
    <Section id={id} surface={surface} aria-labelledby={title ? headingId : undefined}>
      <div className="flex flex-col gap-48">
        {title ? (
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            description={description}
            headingId={headingId}
            headingLevel={headingLevel}
            align={variation === "callout" ? "center" : "left"}
          />
        ) : null}
        {variation === "callout" ? (
          <Callout item={items[0]} />
        ) : (
          <ul
            className={cx(
              "grid gap-24",
              variation === "count-up" ? "grid-cols-1" : "grid-cols-2",
              columns[items.length] ?? "md:grid-cols-4",
            )}
          >
            {items.map((item) => (
              <li className="flex min-w-0 flex-col gap-8" key={`${item.value}-${item.label}`}>
                {variation === "icons" && item.icon ? <Icon name={item.icon} size={24} /> : null}
                {variation === "count-up" ? (
                  <CountUp className="type-h1" value={item.value} />
                ) : (
                  <p className="type-h2">{item.value}</p>
                )}
                <p className="type-body-m text-text-secondary on-dark:text-inherit">{item.label}</p>
                {item.description ? <p className="type-body-s text-text-secondary on-dark:text-inherit">{item.description}</p> : null}
                {variation === "progress" && item.progress !== undefined ? <Progress value={item.progress} /> : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  )
}

function Callout({ item }: { item?: StatisticsItem }) {
  if (!item) return null
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
      <p className="type-display">{item.value}</p>
      <p className="type-h3">{item.label}</p>
      {item.description ? <p className="type-body-m text-text-secondary on-dark:text-inherit">{item.description}</p> : null}
    </div>
  )
}

function Progress({ value }: { value: number }) {
  const clamped = Math.min(100, Math.max(0, value))
  // The number and label above already say the value; the bar repeats it for sighted users.
  return (
    <div aria-hidden="true" className="h-8 w-full overflow-clip rounded-full bg-bg-pressed">
      <div className="h-8 rounded-full bg-primary-default" style={{ width: `${clamped}%` }} />
    </div>
  )
}

// Splits "12k+" into "", 12, "k+" and "$2,400" into "$", 2400, "" so only the number counts.
function parseValue(value: string) {
  const match = value.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/)
  if (!match) return null
  const [, prefix, digits, suffix] = match
  const decimals = digits.split(".")[1]?.length ?? 0
  return { prefix, target: Number(digits.replace(/,/g, "")), decimals, grouped: digits.includes(","), suffix }
}

const countDuration = 1200

// Counts from 0 to the value the first time it scrolls into view. Screen readers read the final value
// from the start; reduced motion shows the final value with no count.
function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const parsed = parseValue(value)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const node = ref.current
    if (!node || !parsed || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const format = (n: number) =>
      `${parsed.prefix}${n.toLocaleString("en-US", {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
        useGrouping: parsed.grouped,
      })}${parsed.suffix}`
    setShown(format(0))
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / countDuration)
          const eased = 1 - (1 - t) ** 3
          setShown(t === 1 ? value : format(parsed.target * eased))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
    // parsed is derived from value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return (
    <p className={className} ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="tabular-nums">
        {shown}
      </span>
    </p>
  )
}
