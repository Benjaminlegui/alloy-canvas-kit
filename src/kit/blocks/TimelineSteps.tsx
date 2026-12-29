import { useId } from "react"
import { Badge, cx, Heading, Icon, type IconName, Section, SectionHeader, type Surface } from "../ds"

export const timelineStepsVariations = ["horizontal", "vertical", "history", "process"] as const
export type TimelineStepsVariation = (typeof timelineStepsVariations)[number]

export type TimelineStep = {
  title: string
  description?: string
  // "history": the date or year shown beside the step ("2019").
  date?: string
  // "process": the glyph above the step.
  icon?: IconName
}

export type TimelineStepsProps = {
  id?: string
  surface?: Surface
  variation?: TimelineStepsVariation
  eyebrow?: string
  title: string
  description?: string
  headingLevel?: "h1" | "h2"
  steps: TimelineStep[]
  // The word before each number in the step badge ("Step" → "Step 1").
  stepLabel?: string
}

export function TimelineSteps({
  id,
  surface = "page",
  variation = "horizontal",
  headingLevel = "h2",
  steps,
  stepLabel = "Step",
  ...header
}: TimelineStepsProps) {
  const headingId = useId()
  const itemLevel = headingLevel === "h1" ? "h2" : "h3"
  const rows = variation === "vertical" || variation === "history"
  const columns: Record<number, string> = { 2: "md:grid-cols-2", 3: "md:grid-cols-3" }

  return (
    <Section id={id} surface={surface} aria-labelledby={headingId}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader {...header} headingId={headingId} headingLevel={headingLevel} />
        <ol
          className={cx(
            rows
              ? "flex max-w-3xl flex-col"
              : cx("grid grid-cols-1 gap-24", columns[steps.length] ?? "md:grid-cols-2 lg:grid-cols-4"),
          )}
        >
          {steps.map((step, index) => {
            const marker =
              variation === "history" ? (
                <p className="type-h4">{step.date}</p>
              ) : variation === "process" ? (
                // 24 on mobile, 20 from md, as in the Figma frames.
                step.icon ? <Icon className="max-md:size-24" name={step.icon} size={20} /> : null
              ) : (
                <Badge tone="primary">{`${stepLabel} ${index + 1}`}</Badge>
              )
            const body = (
              <div className="flex min-w-0 flex-1 flex-col gap-8">
                <Heading as={itemLevel} size="h5">
                  {step.title}
                </Heading>
                {step.description ? <p className="type-body-m text-text-secondary on-dark:text-inherit">{step.description}</p> : null}
              </div>
            )
            return rows ? (
              <li
                className="flex gap-24 border-t border-border-default py-24 first:border-t-0 first:pt-0 last:pb-0 on-dark:border-inverse-border"
                key={`${step.title}-${index}`}
              >
                <div className="w-72 shrink-0 md:w-120">{marker}</div>
                {body}
              </li>
            ) : (
              <li className="flex flex-col items-start gap-8" key={`${step.title}-${index}`}>
                {marker}
                {body}
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
