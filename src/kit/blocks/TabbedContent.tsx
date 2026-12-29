import { useId } from "react"

import {
  type Action,
  Button,
  Heading,
  type IconName,
  type ImageAsset,
  Media,
  Reveal,
  Section,
  SectionHeader,
  type Surface,
  Tabs,
} from "../ds"

export const tabbedContentVariations = ["horizontal", "vertical", "pill", "underline", "icons"] as const
export type TabbedContentVariation = (typeof tabbedContentVariations)[number]

export type TabbedContentItem = {
  id: string
  label: string
  // Shown before the label in the "icons" variation.
  icon?: IconName
  disabled?: boolean
  // The panel: copy on the left, image on the right.
  title: string
  description?: string
  action?: Action
  image?: ImageAsset
}

export type TabbedContentProps = {
  id?: string
  surface?: Surface
  variation?: TabbedContentVariation
  // Optional intro above the tabs; Figma shows the tabs alone.
  eyebrow?: string
  title?: string
  description?: string
  headingLevel?: "h2" | "h3"
  // Names the tab list for screen readers ("Product areas").
  label: string
  items: TabbedContentItem[]
  defaultValue?: string
}

function Panel({ item, headingAs }: { item: TabbedContentItem; headingAs: "h2" | "h3" | "h4" }) {
  return (
    <div className="flex flex-col gap-32 md:flex-row md:items-center md:gap-72">
      <div className="flex flex-col items-start gap-16 md:flex-1">
        <Heading as={headingAs} size="h3">
          {item.title}
        </Heading>
        {item.description ? <p className="type-body-m text-text-secondary on-dark:text-inverse-text-hover">{item.description}</p> : null}
        {item.action ? (
          <Button href={item.action.href} variant={item.action.variant ?? "secondary"}>
            {item.action.label}
          </Button>
        ) : null}
      </div>
      {item.image ? <Media className="aspect-5/3 md:flex-1 md:aspect-3/2" image={item.image} ratio="auto" /> : null}
    </div>
  )
}

export function TabbedContent({
  id,
  surface = "page",
  variation = "horizontal",
  headingLevel = "h2",
  eyebrow,
  title,
  description,
  label,
  items,
  defaultValue,
}: TabbedContentProps) {
  const headingId = useId()
  // Panel titles sit below the block's own heading when there is one.
  const panelHeading = title ? (headingLevel === "h2" ? "h3" : "h4") : headingLevel

  const tabs = (
    <Tabs
      align={variation === "underline" || variation === "icons" ? "center" : "start"}
      defaultValue={defaultValue}
      items={items.map((item) => ({
        id: item.id,
        label: item.label,
        disabled: item.disabled,
        icon: variation === "icons" ? item.icon : undefined,
        content: <Panel headingAs={panelHeading} item={item} />,
      }))}
      label={label}
      orientation={variation === "vertical" ? "vertical" : "horizontal"}
      style={variation === "pill" ? "pill" : "underline"}
    />
  )

  return (
    <Section aria-labelledby={title ? headingId : undefined} id={id} surface={surface}>
      <Reveal>
        <div className="flex flex-col gap-48">
          {title ? <SectionHeader description={description} eyebrow={eyebrow} headingId={headingId} headingLevel={headingLevel} title={title} /> : null}
          {tabs}
        </div>
      </Reveal>
    </Section>
  )
}
