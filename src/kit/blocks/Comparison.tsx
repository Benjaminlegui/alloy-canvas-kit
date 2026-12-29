import { useId, useState } from "react"
import { type Action, Badge, Button, cx, Heading, Icon, Section, SectionHeader, type Surface, Toggle } from "../ds"

export const comparisonVariations = ["matrix", "columns", "tiers", "before-after", "toggle"] as const
export type ComparisonVariation = (typeof comparisonVariations)[number]

export type ComparisonPlan = {
  name: string
  // Short highlight next to the name ("Recommended"). The plan with a badge also gets the strong border in "tiers".
  badge?: string
  // The plan's button in "tiers".
  action?: Action
}

// One row of the matrix. values[i] belongs to plans[i]: true / false draw a check / dash, a string is shown as text.
export type ComparisonFeature = {
  label: string
  values: (boolean | string)[]
}

export type ComparisonTile = {
  label: string
  title: string
  description?: string
}

export type ComparisonProps = {
  id?: string
  surface?: Surface
  variation?: ComparisonVariation
  eyebrow?: string
  title: string
  description?: string
  headingLevel?: "h1" | "h2"
  plans?: ComparisonPlan[]
  features?: ComparisonFeature[]
  // Header of the feature column in the matrix.
  featuresLabel?: string
  // "toggle": the switch label and whether it starts on.
  toggleLabel?: string
  defaultDifferencesOnly?: boolean
  // "before-after": the two tiles.
  before?: ComparisonTile
  after?: ComparisonTile
  // Read by screen readers for the check and dash.
  includedLabel?: string
  notIncludedLabel?: string
}

const gridCols: Record<number, string> = {
  1: "",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
}

const secondaryText = "text-text-secondary on-dark:text-inverse-text"

function Mark({ value, included, notIncluded }: { value: boolean | string; included: string; notIncluded: string }) {
  if (typeof value === "string") return <span className="type-body-m">{value}</span>
  return value ? (
    <>
      <Icon name="check" size={20} />
      <span className="sr-only">{included}</span>
    </>
  ) : (
    <>
      <span className="text-text-disabled on-dark:text-inverse-disabled">
        <Icon name="remove" size={20} />
      </span>
      <span className="sr-only">{notIncluded}</span>
    </>
  )
}

function Matrix({
  caption,
  plans,
  features,
  featuresLabel,
  included,
  notIncluded,
}: {
  caption: string
  plans: ComparisonPlan[]
  features: ComparisonFeature[]
  featuresLabel: string
  included: string
  notIncluded: string
}) {
  const border = "border-b border-border-default on-dark:border-inverse-border"
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className={border}>
            <th className={cx("h-56 pr-16 type-label-m", secondaryText)} scope="col">
              {featuresLabel}
            </th>
            {plans.map((plan) => (
              <th className="h-56 w-72 px-8 text-center type-label-l md:w-1/6" key={plan.name} scope="col">
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature) => (
            <tr className={border} key={feature.label}>
              <th className="h-56 pr-16 type-body-m" scope="row">
                {feature.label}
              </th>
              {plans.map((plan, index) => (
                <td className="h-56 px-8 text-center" key={plan.name}>
                  <span className="inline-flex items-center justify-center align-middle">
                    <Mark included={included} notIncluded={notIncluded} value={feature.values[index] ?? false} />
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PlanCard({
  plan,
  index,
  features,
  showAction,
  highlighted,
  notIncluded,
}: {
  plan: ComparisonPlan
  index: number
  features: ComparisonFeature[]
  showAction: boolean
  highlighted: boolean
  notIncluded: string
}) {
  return (
    <article
      className={cx(
        "flex flex-col items-start gap-12 rounded-lg border bg-surface p-24 text-text-primary",
        highlighted ? "border-border-strong" : "border-border-default",
      )}
      data-tone="light"
    >
      <div className="flex items-center gap-8">
        <Heading as="h3" size="h5">
          {plan.name}
        </Heading>
        {plan.badge ? <Badge tone="primary">{plan.badge}</Badge> : null}
      </div>
      <ul className="flex flex-col gap-12">
        {features.map((feature) => {
          const value = feature.values[index] ?? false
          const on = value !== false
          return (
            <li className="flex items-center gap-8 type-body-m" key={feature.label}>
              <span className={on ? "text-text-primary" : "text-text-disabled"}>
                <Icon name={on ? "check" : "remove"} size={20} />
              </span>
              <span className={on ? undefined : "text-text-disabled"}>
                {on ? null : <span className="sr-only">{notIncluded}: </span>}
                {feature.label}
                {typeof value === "string" ? `: ${value}` : null}
              </span>
            </li>
          )
        })}
      </ul>
      {showAction && plan.action ? (
        <Button
          className="w-full"
          href={plan.action.href}
          variant={plan.action.variant ?? (highlighted ? "primary" : "secondary")}
        >
          {plan.action.label}
        </Button>
      ) : null}
    </article>
  )
}

function Tile({ tile, emphasis }: { tile: ComparisonTile; emphasis: boolean }) {
  return (
    <article
      className={cx(
        "flex flex-col gap-12 rounded-lg border p-24 text-text-primary",
        emphasis ? "border-border-strong bg-surface" : "border-border-default bg-bg-subtle",
      )}
      data-tone="light"
    >
      <p className="type-preheader text-text-secondary">{tile.label}</p>
      <Heading as="h3" size="h4">
        {tile.title}
      </Heading>
      {tile.description ? <p className="type-body-m text-text-secondary">{tile.description}</p> : null}
    </article>
  )
}

export function Comparison({
  id,
  surface = "page",
  variation = "matrix",
  headingLevel = "h2",
  eyebrow,
  title,
  description,
  plans = [],
  features = [],
  featuresLabel = "Features",
  toggleLabel = "Show differences only",
  defaultDifferencesOnly = true,
  before,
  after,
  includedLabel = "Included",
  notIncludedLabel = "Not included",
}: ComparisonProps) {
  const headingId = useId()
  const [differencesOnly, setDifferencesOnly] = useState(defaultDifferencesOnly)

  const different = features.filter((feature) =>
    plans.some((_, index) => (feature.values[index] ?? false) !== (feature.values[0] ?? false)),
  )
  const shown = variation === "toggle" && differencesOnly ? different : features
  const highlightedIndex = plans.findIndex((plan) => plan.badge)

  const matrix = (
    <Matrix
      caption={title}
      featuresLabel={featuresLabel}
      features={shown}
      included={includedLabel}
      notIncluded={notIncludedLabel}
      plans={plans}
    />
  )

  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader description={description} eyebrow={eyebrow} headingId={headingId} headingLevel={headingLevel} title={title} />

        {variation === "matrix" ? matrix : null}

        {variation === "toggle" ? (
          <div className="flex flex-col gap-24">
            <Toggle checked={differencesOnly} label={toggleLabel} onCheckedChange={setDifferencesOnly} />
            {matrix}
          </div>
        ) : null}

        {variation === "columns" || variation === "tiers" ? (
          <div className={cx("grid items-start gap-24", gridCols[Math.min(plans.length, 4)])}>
            {plans.map((plan, index) => (
              <PlanCard
                features={features}
                highlighted={variation === "tiers" && index === highlightedIndex}
                index={index}
                key={plan.name}
                notIncluded={notIncludedLabel}
                plan={variation === "tiers" ? plan : { name: plan.name }}
                showAction={variation === "tiers"}
              />
            ))}
          </div>
        ) : null}

        {variation === "before-after" && before && after ? (
          <div className="grid items-start gap-24 md:grid-cols-2">
            <Tile emphasis={false} tile={before} />
            <Tile emphasis tile={after} />
          </div>
        ) : null}
      </div>
    </Section>
  )
}
