import { useId } from "react"
import { cx, Heading, Section, type Surface } from "../ds"

export const chartVariations = ["bar", "line", "donut", "progress", "comparison"] as const
export type ChartVariation = (typeof chartVariations)[number]

export type ChartDatum = {
  // Category on the x axis ("Jan"), or the slice / row name ("Direct").
  label: string
  value: number
  // The earlier period, drawn beside value in the "comparison" variation.
  previous?: number
}

export type ChartProps = {
  id?: string
  surface?: Surface
  variation?: ChartVariation
  title: string
  // The line under the title ("Last 12 months").
  description?: string
  headingLevel?: "h2" | "h3"
  data: ChartDatum[]
  // Legend and data-table names of value and previous ("This year", "Last year").
  valueLabel?: string
  previousLabel?: string
  // Appended to numbers in the legend, rows and data table ("%", " users").
  unit?: string
  // "bar": the index drawn in the primary color. Defaults to the last bar.
  highlight?: number
}

// Slice colors in order: primary, teal, then the neutral track.
const sliceFills = ["bg-primary-default", "bg-secondary-teal", "bg-bg-pressed", "bg-secondary-mint", "bg-secondary-sand", "bg-secondary-umber"]
const sliceStrokes = ["stroke-primary-default", "stroke-secondary-teal", "stroke-bg-pressed", "stroke-secondary-mint", "stroke-secondary-sand", "stroke-secondary-umber"]

export function Chart({
  id,
  surface = "page",
  variation = "bar",
  title,
  description,
  headingLevel = "h2",
  data,
  valueLabel = "Value",
  previousLabel = "Previous",
  unit = "",
  highlight,
}: ChartProps) {
  const headingId = useId()
  const format = (n: number) => `${n.toLocaleString("en-US")}${unit}`
  const hasPrevious = variation === "comparison"

  return (
    <Section id={id} surface={surface} aria-labelledby={headingId}>
      {/* The card keeps its light fill on dark sections, so it resets the tone. */}
      <figure className="surface-raised flex flex-col gap-24 rounded-lg border border-border-default p-16 md:p-32" data-tone="light">
        <figcaption className="flex flex-col">
          <Heading as={headingLevel} className="text-text-primary" id={headingId} size="h5">
            {title}
          </Heading>
          {description ? <p className="type-body-s text-text-secondary">{description}</p> : null}
        </figcaption>

        {variation === "bar" || variation === "comparison" ? (
          <BarPlot data={data} hasPrevious={hasPrevious} highlight={highlight ?? data.length - 1} previousLabel={previousLabel} valueLabel={valueLabel} />
        ) : null}
        {variation === "line" ? <LinePlot data={data} /> : null}
        {variation === "donut" ? <Donut data={data} /> : null}
        {variation === "progress" ? <ProgressRows data={data} format={format} /> : null}

        {/* Screen readers get the numbers as a table; the drawn plot is hidden from them. */}
        {variation === "bar" || variation === "comparison" || variation === "line" ? (
          <table className="sr-only">
            <caption>{description ? `${title}, ${description}` : title}</caption>
            <thead>
              <tr>
                <th scope="col">Period</th>
                {hasPrevious ? <th scope="col">{previousLabel}</th> : null}
                <th scope="col">{valueLabel}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((datum) => (
                <tr key={datum.label}>
                  <th scope="row">{datum.label}</th>
                  {hasPrevious ? <td>{datum.previous !== undefined ? format(datum.previous) : "–"}</td> : null}
                  <td>{format(datum.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : null}
      </figure>
    </Section>
  )
}

function Axis({ data }: { data: ChartDatum[] }) {
  if (data.length === 0) return null
  return (
    <div aria-hidden="true" className="flex flex-col gap-16">
      <div className="h-px w-full bg-border-default" />
      <div className="flex justify-between type-caption text-text-secondary">
        <span>{data[0].label}</span>
        {data.length > 1 ? <span>{data[data.length - 1].label}</span> : null}
      </div>
    </div>
  )
}

// The plot is 200px tall in Figma; with no size token for that, it keeps the frame's proportions instead.
const plotClasses = "aspect-13/8 w-full md:aspect-3/1 lg:aspect-17/3"

function BarPlot({
  data,
  hasPrevious,
  highlight,
  valueLabel,
  previousLabel,
}: {
  data: ChartDatum[]
  hasPrevious: boolean
  highlight: number
  valueLabel: string
  previousLabel: string
}) {
  const max = Math.max(1, ...data.flatMap((d) => [d.value, d.previous ?? 0]))
  const height = (n: number) => ({ height: `${(Math.max(0, n) / max) * 100}%` })
  return (
    <div className="flex flex-col gap-16">
      <div aria-hidden="true" className={cx("flex items-end gap-8 md:gap-24", plotClasses)}>
        {data.map((datum, index) =>
          hasPrevious ? (
            <div className="flex h-full min-w-0 flex-1 items-end gap-4" key={datum.label}>
              <div className="min-w-0 flex-1 rounded-sm bg-bg-pressed" style={height(datum.previous ?? 0)} />
              <div className="min-w-0 flex-1 rounded-sm bg-primary-default" style={height(datum.value)} />
            </div>
          ) : (
            <div
              className={cx("min-w-0 flex-1 rounded-sm", index === highlight ? "bg-primary-default" : "bg-bg-pressed")}
              key={datum.label}
              style={height(datum.value)}
            />
          ),
        )}
      </div>
      <Axis data={data} />
      {hasPrevious ? (
        <ul aria-hidden="true" className="flex flex-wrap items-center gap-8 type-caption text-text-secondary">
          <li className="flex items-center gap-8">
            <span className="size-12 rounded-sm bg-bg-pressed" />
            {previousLabel}
          </li>
          <li className="flex items-center gap-8">
            <span className="size-12 rounded-sm bg-primary-default" />
            {valueLabel}
          </li>
        </ul>
      ) : null}
    </div>
  )
}

// Points are placed in a 0–100 box; the SVG stretches to the plot and the stroke keeps its width.
function LinePlot({ data }: { data: ChartDatum[] }) {
  const values = data.map((d) => d.value)
  const max = Math.max(1, ...values)
  const step = data.length > 1 ? 100 / (data.length - 1) : 0
  const points = values.map((v, i) => `${(i * step).toFixed(2)},${(100 - (Math.max(0, v) / max) * 100).toFixed(2)}`).join(" ")
  return (
    <div className="flex flex-col gap-16">
      <svg aria-hidden="true" className={cx("overflow-visible", plotClasses)} preserveAspectRatio="none" viewBox="0 0 100 100">
        <polyline
          className="fill-none stroke-secondary-teal"
          points={points}
          strokeLinejoin="round"
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <Axis data={data} />
    </div>
  )
}

const donutRadius = 84
const donutStroke = 32
const donutLength = 2 * Math.PI * donutRadius

function Donut({ data }: { data: ChartDatum[] }) {
  const total = data.reduce((sum, d) => sum + Math.max(0, d.value), 0) || 1
  let offset = 0
  const share = (n: number) => Math.round((Math.max(0, n) / total) * 100)
  return (
    <div className="flex flex-col items-center gap-32 md:flex-row">
      <svg aria-hidden="true" className="w-5/8 max-w-3xs shrink-0 -rotate-90 md:size-full" viewBox="0 0 200 200">
        {data.map((datum, index) => {
          const length = (Math.max(0, datum.value) / total) * donutLength
          const circle = (
            <circle
              className={cx("fill-none", sliceStrokes[index % sliceStrokes.length])}
              cx={100}
              cy={100}
              key={datum.label}
              r={donutRadius}
              strokeDasharray={`${length} ${donutLength - length}`}
              strokeDashoffset={-offset}
              strokeWidth={donutStroke}
            />
          )
          offset += length
          return circle
        })}
      </svg>
      <ul className="flex w-full flex-col gap-8 md:flex-1">
        {data.map((datum, index) => (
          <li className="flex items-center gap-8 type-body-m text-text-primary" key={datum.label}>
            <span aria-hidden="true" className={cx("size-12 shrink-0 rounded-sm", sliceFills[index % sliceFills.length])} />
            <span>
              {datum.label}
              <span className="ml-8">{share(datum.value)}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Rows of share-of-100 bars with the number in text, so the bars themselves stay decorative.
function ProgressRows({ data, format }: { data: ChartDatum[]; format: (n: number) => string }) {
  return (
    <ul className="flex flex-col gap-24">
      {data.map((datum) => (
        <li className="flex flex-col gap-8" key={datum.label}>
          <div className="flex justify-between gap-16 type-label-m text-text-primary">
            <span>{datum.label}</span>
            <span>{format(datum.value)}</span>
          </div>
          <div aria-hidden="true" className="h-8 w-full overflow-clip rounded-full bg-bg-pressed">
            <div className="h-8 rounded-full bg-primary-default" style={{ width: `${Math.min(100, Math.max(0, datum.value))}%` }} />
          </div>
        </li>
      ))}
    </ul>
  )
}
