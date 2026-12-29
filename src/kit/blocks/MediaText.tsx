import { type Action, Icon, type IconName, type ImageAsset, Media, Section, SectionHeader, type Surface, cx } from "../ds"
import type { Stat } from "./types"
import { useId } from "react"

export const mediaTextVariations = ["image-left", "image-right", "stacked"] as const
export type MediaTextVariation = (typeof mediaTextVariations)[number]

// A short supporting point under the copy, with a leading icon (a check by default).
export type MediaTextItem = {
  label: string
  icon?: IconName
}

export type MediaTextProps = {
  id?: string
  surface?: Surface
  variation?: MediaTextVariation
  eyebrow?: string
  title: string
  headingLevel?: "h1" | "h2"
  description?: string
  image: ImageAsset
  items?: MediaTextItem[]
  stat?: Stat
  primaryAction?: Action
  secondaryAction?: Action
}

export function MediaText({
  id,
  surface = "page",
  variation = "image-left",
  headingLevel = "h2",
  image,
  items,
  stat,
  ...props
}: MediaTextProps) {
  const headingId = useId()
  const stacked = variation === "stacked"

  return (
    <Section id={id} surface={surface} aria-labelledby={headingId}>
      <div
        className={cx(
          "flex flex-col gap-32",
          stacked ? "md:gap-48" : "md:flex-row md:items-center md:gap-72",
          variation === "image-right" && "md:flex-row-reverse",
        )}
      >
        {stacked ? (
          <Media className="aspect-5/4 md:aspect-5/2" image={image} ratio="auto" />
        ) : (
          <Media className="aspect-19/14 md:flex-1 md:aspect-4/3" image={image} ratio="auto" />
        )}
        <div className={cx("flex flex-col gap-16 md:gap-24", stacked ? "w-full md:mx-auto md:max-w-3xl" : "md:flex-1")}>
          <SectionHeader {...props} actionSize="medium" headingId={headingId} headingLevel={headingLevel} spacing="compact" />
          {items && items.length > 0 && (
            <ul className="flex flex-col gap-8">
              {items.map((item) => (
                <li className="flex items-center gap-12 type-body-m" key={item.label}>
                  <Icon name={item.icon ?? "check"} size={16} />
                  {item.label}
                </li>
              ))}
            </ul>
          )}
          {stat && (
            <div className="flex flex-col gap-4">
              <p className="type-h1">{stat.value}</p>
              <p className="type-body-s text-text-secondary on-dark:text-inverse-text">{stat.label}</p>
              {stat.description && <p className="type-body-s">{stat.description}</p>}
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
