import { type ReactNode, useId } from "react"

import { type Action, type IconName, Accordion as KitAccordion, Reveal, Section, SectionHeader, type Surface } from "../ds"

export const accordionVariations = ["single", "multiple", "numbered", "icons"] as const
export type AccordionVariation = (typeof accordionVariations)[number]

export type AccordionBlockItem = {
  id: string
  title: string
  content: ReactNode
  // Icons only: replaces the leading plus and minus with this glyph (a chevron then shows the state).
  icon?: IconName
}

export type AccordionProps = {
  id?: string
  surface?: Surface
  // single: one panel open at a time; multiple: independent panels; numbered: single, with "1." before each title;
  // icons: single, icon-led rows (plus and minus, or each item's icon).
  variation?: AccordionVariation
  eyebrow?: string
  title: string
  description?: string
  headingLevel?: "h2" | "h3"
  primaryAction?: Action
  items: AccordionBlockItem[]
  // Item ids open at first render. Defaults to the first item.
  defaultOpen?: string[]
}

export function Accordion({
  id,
  surface = "page",
  variation = "single",
  headingLevel = "h2",
  items,
  defaultOpen,
  ...header
}: AccordionProps) {
  const headingId = useId()
  const numbered = variation === "numbered"
  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <Reveal>
        <div className="flex flex-col gap-32 md:flex-row md:items-start md:gap-72">
          <SectionHeader {...header} className="md:flex-1" headingId={headingId} headingLevel={headingLevel} />
          <KitAccordion
            className="md:flex-1"
            defaultOpen={defaultOpen ?? (items[0] ? [items[0].id] : [])}
            headingAs={headingLevel === "h2" ? "h3" : "h4"}
            items={items.map((item, index) => ({
              id: item.id,
              title: numbered ? `${index + 1}. ${item.title}` : item.title,
              content: item.content,
              icon: variation === "icons" ? item.icon : undefined,
            }))}
            style={variation === "icons" ? "icon-led" : "bordered"}
            type={variation === "multiple" ? "multiple" : "single"}
          />
        </div>
      </Reveal>
    </Section>
  )
}
