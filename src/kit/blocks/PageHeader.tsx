import { useId } from "react"
import { type Action, Breadcrumb, type BreadcrumbItem, Button, Section, SectionHeader, type Surface, cx } from "../ds"

export const pageHeaderVariations = ["left", "centered"] as const
export type PageHeaderVariation = (typeof pageHeaderVariations)[number]

export type PageHeaderProps = {
  id?: string
  surface?: Surface
  // left: title block on the left, the action (if any) on the right. centered: everything centered, the action below.
  variation?: PageHeaderVariation
  title: string
  description?: string
  headingLevel?: "h1" | "h2"
  // From the home page down to this page; shown above the title.
  breadcrumbs?: BreadcrumbItem[]
  primaryAction?: Action
}

export function PageHeader({
  id,
  surface = "subtle",
  variation = "left",
  title,
  description,
  headingLevel = "h1",
  breadcrumbs,
  primaryAction,
}: PageHeaderProps) {
  const headingId = useId()
  const centered = variation === "centered"

  return (
    <Section aria-labelledby={headingId} id={id} padding="compact" surface={surface}>
      <div className={cx("flex flex-col gap-32 md:flex-row md:items-end", centered && "md:flex-col md:items-center")}>
        <div className={cx("flex flex-1 flex-col gap-16", centered && "items-center")}>
          {breadcrumbs && breadcrumbs.length > 0 ? <Breadcrumb items={breadcrumbs} /> : null}
          <SectionHeader
            align={centered ? "center" : "left"}
            description={description}
            headingId={headingId}
            headingLevel={headingLevel}
            headingSize="h1"
            spacing="compact"
            title={title}
          />
        </div>
        {primaryAction ? (
          <Button className="w-full md:w-auto" href={primaryAction.href} size="large" variant={primaryAction.variant}>
            {primaryAction.label}
          </Button>
        ) : null}
      </div>
    </Section>
  )
}
