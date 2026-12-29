import { useId } from "react"
import {
  cx,
  type Action,
  Badge,
  Button,
  Icon,
  type IconName,
  type ImageAsset,
  Media,
  Reveal,
  Section,
  SectionHeader,
  type Surface,
} from "../ds"
import type { Stat } from "./types"

export const spotlightVariations = ["split", "full-bleed", "stat", "icon-grid"] as const
export type SpotlightVariation = (typeof spotlightVariations)[number]

export type SpotlightFeature = {
  icon: IconName
  title: string
  description?: string
}

export type SpotlightProps = {
  id?: string
  surface?: Surface
  variation?: SpotlightVariation
  eyebrow?: string
  title: string
  headingLevel?: "h1" | "h2"
  description?: string
  // Beside the text in "split", "stat" and "icon-grid"; behind the text in "full-bleed", drawn only when it has a src.
  image: ImageAsset
  primaryAction?: Action
  secondaryAction?: Action
  // The badge under the description in "stat": its value and label read as one line ("50%" + "less planning time").
  stat?: Stat
  // The row of icon features under the split in "icon-grid".
  features?: SpotlightFeature[]
}

const featureColumns: Record<number, string> = { 2: "md:grid-cols-2", 3: "md:grid-cols-3" }

export function Spotlight({
  id,
  surface,
  variation = "split",
  headingLevel = "h2",
  eyebrow,
  title,
  description,
  image,
  primaryAction,
  secondaryAction,
  stat,
  features = [],
}: SpotlightProps) {
  const headingId = useId()
  const fullBleed = variation === "full-bleed"
  const FeatureHeading = headingLevel === "h1" ? "h2" : "h3"

  const text = (
    <div className="flex flex-col items-start gap-16">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        headingId={headingId}
        headingLevel={headingLevel}
        spacing="compact"
      />
      {variation === "stat" && stat ? (
        <Badge tone="success" leading="icon" icon="check">
          {stat.value} {stat.label}
        </Badge>
      ) : null}
      {primaryAction || secondaryAction ? (
        <div className="flex flex-wrap gap-12">
          {primaryAction ? (
            <Button href={primaryAction.href} size="large" variant={primaryAction.variant}>
              {primaryAction.label}
            </Button>
          ) : null}
          {secondaryAction ? (
            <Button href={secondaryAction.href} size="large" variant={secondaryAction.variant ?? "secondary"}>
              {secondaryAction.label}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  )

  if (fullBleed) {
    return (
      <Section id={id} surface={surface ?? "inverse"} aria-labelledby={headingId} className="relative isolate overflow-clip" padding="spacious">
        {image.src ? (
          <div className="absolute inset-0 -z-10">
            <Media image={image} ratio="auto" rounded={false} className="h-full" />
            <div aria-hidden="true" className="absolute inset-0 bg-overlay-scrim" />
          </div>
        ) : null}
        <Reveal className="max-w-2xl">{text}</Reveal>
      </Section>
    )
  }

  return (
    <Section id={id} surface={surface ?? "page"} aria-labelledby={headingId}>
      <div className="flex flex-col gap-32 md:gap-48">
        <Reveal className="grid items-center gap-32 md:grid-cols-2 md:gap-48 lg:gap-72">
          {text}
          <Media image={image} ratio="3/2" className="md:aspect-4/3" />
        </Reveal>
        {variation === "icon-grid" && features.length > 0 ? (
          <ul className={cx("grid grid-cols-1 gap-24", featureColumns[features.length] ?? "md:grid-cols-4")}>
            {features.map((feature) => (
              <li className="flex min-w-0 flex-col gap-8" key={feature.title}>
                <Icon name={feature.icon} size={24} />
                <FeatureHeading className="type-h5">{feature.title}</FeatureHeading>
                {feature.description ? (
                  <p className="type-body-m text-text-secondary on-dark:text-inherit">{feature.description}</p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Section>
  )
}
