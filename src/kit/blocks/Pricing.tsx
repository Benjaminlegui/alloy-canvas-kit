import { useId, useState } from "react"
import { type Action, Badge, Button, cx, Divider, Heading, Icon, Section, SectionHeader, type Surface, Toggle } from "../ds"

export const pricingVariations = ["two-tier", "three-tier", "billing-toggle", "comparison-table", "custom-quote"] as const
export type PricingVariation = (typeof pricingVariations)[number]

export const pricingBillings = ["monthly", "annual"] as const
export type PricingBilling = (typeof pricingBillings)[number]

export type PricingPlan = {
  name: string
  // Highlight next to the name ("Most popular"). A plan with a badge is the recommended one: strong border, primary button.
  badge?: string
  // Shown as is: "$12", "Custom".
  price: string
  // Next to the price: "per user / month". Leave out for a custom quote.
  period?: string
  // Used while the billing toggle is on Annual. Fall back to price / period.
  annualPrice?: string
  annualPeriod?: string
  description?: string
  action: Action
  features: string[]
}

// A row of the comparison table. values[i] belongs to plans[i]: true / false draw a check / dash, a string is shown as text.
export type PricingFeatureRow = {
  label: string
  values: (boolean | string)[]
}

export type PricingProps = {
  id?: string
  surface?: Surface
  variation?: PricingVariation
  eyebrow?: string
  title: string
  description?: string
  headingLevel?: "h1" | "h2"
  plans: PricingPlan[]
  // "billing-toggle"
  monthlyLabel?: string
  annualLabel?: string
  // Badge after the Annual label ("Save 20%").
  annualNote?: string
  defaultBilling?: PricingBilling
  // "comparison-table"
  comparisonLabel?: string
  comparison?: PricingFeatureRow[]
  includedLabel?: string
  notIncludedLabel?: string
}

const secondaryText = "text-text-secondary on-dark:text-inverse-text"

function PlanCard({ plan, billing }: { plan: PricingPlan; billing: PricingBilling }) {
  const annual = billing === "annual"
  const price = annual ? (plan.annualPrice ?? plan.price) : plan.price
  const period = annual ? (plan.annualPeriod ?? plan.period) : plan.period
  const recommended = Boolean(plan.badge)
  return (
    <article
      className={cx(
        "flex flex-col items-start gap-24 rounded-lg border bg-surface p-24 text-text-primary md:p-32",
        recommended ? "border-border-strong" : "border-border-default",
      )}
      data-tone="light"
    >
      <div className="flex w-full items-center justify-between gap-8">
        <Heading as="h3" size="h5">
          {plan.name}
        </Heading>
        {plan.badge ? <Badge tone="primary">{plan.badge}</Badge> : null}
      </div>
      <p aria-atomic="true" aria-live="polite" className="flex flex-wrap items-end gap-8">
        <span className="type-h2">{price}</span>
        {period ? <span className="type-body-s text-text-secondary">{period}</span> : null}
      </p>
      {plan.description ? <p className="type-body-m text-text-secondary">{plan.description}</p> : null}
      <Button
        className="w-full"
        href={plan.action.href}
        size="large"
        variant={plan.action.variant ?? (recommended ? "primary" : "secondary")}
      >
        {plan.action.label}
      </Button>
      <Divider />
      <ul className="flex w-full flex-col gap-12">
        {plan.features.map((feature) => (
          <li className="flex items-center gap-8 type-body-m" key={feature}>
            <Icon name="check" size={20} />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  )
}

function ComparisonTable({
  caption,
  plans,
  rows,
  included,
  notIncluded,
}: {
  caption: string
  plans: PricingPlan[]
  rows: PricingFeatureRow[]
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
              {caption}
            </th>
            {plans.map((plan) => (
              <th className="h-56 w-72 px-8 text-center type-label-l md:w-1/6" key={plan.name} scope="col">
                {plan.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className={border} key={row.label}>
              <th className="h-56 pr-16 type-body-m" scope="row">
                {row.label}
              </th>
              {plans.map((plan, index) => {
                const value = row.values[index] ?? false
                return (
                  <td className="h-56 px-8 text-center" key={plan.name}>
                    <span className="inline-flex items-center justify-center align-middle">
                      {typeof value === "string" ? (
                        <span className="type-body-m">{value}</span>
                      ) : value ? (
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
                      )}
                    </span>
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

export function Pricing({
  id,
  surface = "page",
  variation = "three-tier",
  headingLevel = "h2",
  eyebrow,
  title,
  description,
  plans,
  monthlyLabel = "Monthly",
  annualLabel = "Annual",
  annualNote,
  defaultBilling = "annual",
  comparisonLabel = "Compare features",
  comparison = [],
  includedLabel = "Included",
  notIncludedLabel = "Not included",
}: PricingProps) {
  const headingId = useId()
  const [billing, setBilling] = useState<PricingBilling>(defaultBilling)
  const toggle = variation === "billing-toggle"
  const twoUp = variation === "two-tier" || plans.length === 2

  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader
          align="center"
          description={description}
          eyebrow={eyebrow}
          headingId={headingId}
          headingLevel={headingLevel}
          title={title}
        />

        {toggle ? (
          <div className="flex flex-wrap items-center justify-center gap-12">
            {/* The switch carries the accessible name; the words beside it are a larger click target. */}
            <span aria-hidden="true" className="cursor-pointer type-label-m" onClick={() => setBilling("monthly")}>
              {monthlyLabel}
            </span>
            <Toggle
              checked={billing === "annual"}
              hideLabel
              label={annualLabel}
              onCheckedChange={(on) => setBilling(on ? "annual" : "monthly")}
            />
            <span aria-hidden="true" className="cursor-pointer type-label-m" onClick={() => setBilling("annual")}>
              {annualLabel}
            </span>
            {annualNote ? <Badge tone="success">{annualNote}</Badge> : null}
          </div>
        ) : null}

        <div
          className={cx(
            "grid w-full items-start gap-24",
            twoUp ? "mx-auto max-w-3xl md:grid-cols-2" : "lg:grid-cols-3",
          )}
        >
          {plans.map((plan) => (
            <PlanCard billing={toggle ? billing : "monthly"} key={plan.name} plan={plan} />
          ))}
        </div>

        {variation === "comparison-table" && comparison.length > 0 ? (
          <ComparisonTable
            caption={comparisonLabel}
            included={includedLabel}
            notIncluded={notIncludedLabel}
            plans={plans}
            rows={comparison}
          />
        ) : null}
      </div>
    </Section>
  )
}
