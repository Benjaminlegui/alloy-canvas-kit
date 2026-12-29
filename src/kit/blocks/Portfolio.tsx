import { type ReactNode, useId, useMemo, useState } from "react"

import {
  Badge,
  cx,
  Heading,
  type ImageAsset,
  Media,
  type MediaRatio,
  Section,
  SectionHeader,
  Select,
  type Surface,
} from "../ds"
import type { Stat } from "./types"

export const portfolioVariations = ["grid", "filtered", "masonry", "case-study", "featured"] as const
export type PortfolioVariation = (typeof portfolioVariations)[number]

export type PortfolioProject = {
  title: string
  // Shown under the title, as the case study badge, and used by the category filter.
  category: string
  href?: string
  image: ImageAsset
  // Outcome stats of the case-study variation (two fit side by side).
  stats?: Stat[]
  // Image ratio in the masonry variation; the other variations use one ratio for every project.
  ratio?: MediaRatio
}

export type PortfolioProps = {
  id?: string
  surface?: Surface
  variation?: PortfolioVariation
  eyebrow?: string
  title: string
  description?: string
  headingLevel?: "h1" | "h2"
  projects: PortfolioProject[]
  // Filtered variation: the field label (mobile) and group name (pills), the "show everything" option and the
  // live result count read by screen readers.
  filterLabel?: string
  allLabel?: string
  resultsLabel?: (count: number) => string
}

const linkFocus = "rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"

// A link when the project has a URL; the title underlines on hover.
function ProjectLink({ href, className, children }: { href?: string; className?: string; children: ReactNode }) {
  if (!href) return <div className={className}>{children}</div>
  return (
    <a className={cx("group", linkFocus, className)} href={href}>
      {children}
    </a>
  )
}

function ProjectTile({
  project,
  titleAs,
  ratio,
  mediaClassName,
  className,
}: {
  project: PortfolioProject
  titleAs: "h2" | "h3"
  ratio: MediaRatio
  // Grid tiles change ratio at md (32:15 on mobile, 4:3 on desktop), which one MediaRatio can't say.
  mediaClassName?: string
  className?: string
}) {
  return (
    <ProjectLink className={cx("flex flex-col gap-8", className)} href={project.href}>
      <Media className={mediaClassName} image={project.image} ratio={ratio} />
      <Heading as={titleAs} className="group-hover:underline" size="h5">
        {project.title}
      </Heading>
      <p className="type-body-s text-text-secondary">{project.category}</p>
    </ProjectLink>
  )
}

function CaseStudyTile({ project, titleAs }: { project: PortfolioProject; titleAs: "h2" | "h3" }) {
  return (
    <ProjectLink
      className="flex w-full flex-col items-start gap-12 rounded-lg border border-border-default bg-surface p-16 text-text-primary"
      href={project.href}
    >
      <Media className="max-md:aspect-27/10" image={project.image} ratio="16/9" />
      <Badge>{project.category}</Badge>
      <Heading as={titleAs} className="group-hover:underline" size="h5">
        {project.title}
      </Heading>
      {project.stats?.length ? (
        <dl className="grid w-full grid-cols-2 gap-16">
          {project.stats.map((stat) => (
            <div className="flex flex-col-reverse" key={stat.label}>
              <dt className="type-body-s text-text-secondary">{stat.label}</dt>
              <dd className="type-h4">{stat.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </ProjectLink>
  )
}

const pillClasses =
  "h-40 shrink-0 rounded-full px-16 type-label-m transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring motion-reduce:transition-none"

export function Portfolio({
  id,
  surface = "page",
  variation = "grid",
  headingLevel = "h2",
  projects,
  filterLabel = "Category",
  allLabel = "All",
  resultsLabel = (count) => `${count} ${count === 1 ? "project" : "projects"}`,
  ...header
}: PortfolioProps) {
  const headingId = useId()
  const titleAs = headingLevel === "h1" ? "h2" : "h3"
  const [category, setCategory] = useState("")

  const categories = useMemo(() => [...new Set(projects.map((p) => p.category))], [projects])
  const shown = variation === "filtered" && category ? projects.filter((p) => p.category === category) : projects

  let body: ReactNode
  if (variation === "masonry") {
    // CSS columns: items flow down each column, so the given order reads column by column.
    body = (
      <ul className="gap-24 md:columns-2 lg:columns-3">
        {projects.map((project) => (
          <li className="mb-24 break-inside-avoid last:mb-0" key={project.title}>
            <ProjectTile project={project} ratio={project.ratio ?? "4/3"} titleAs={titleAs} />
          </li>
        ))}
      </ul>
    )
  } else if (variation === "case-study") {
    body = (
      <ul className="grid gap-24 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li className="flex" key={project.title}>
            <CaseStudyTile project={project} titleAs={titleAs} />
          </li>
        ))}
      </ul>
    )
  } else {
    const featured = variation === "featured" ? projects[0] : undefined
    const rest = variation === "featured" ? projects.slice(1) : shown
    body = (
      <>
        {featured ? (
          <ProjectTile mediaClassName="aspect-8/7 md:aspect-7/3" project={featured} ratio="auto" titleAs={titleAs} />
        ) : null}
        <ul className="grid gap-24 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => (
            <li key={project.title}>
              <ProjectTile mediaClassName="aspect-32/15 md:aspect-4/3" project={project} ratio="auto" titleAs={titleAs} />
            </li>
          ))}
        </ul>
      </>
    )
  }

  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader {...header} headingId={headingId} headingLevel={headingLevel} />
        {variation === "filtered" ? (
          <div className="flex flex-col gap-8">
            {/* Pills from md up; the same filter as a native select on small screens, as in the mobile frame. */}
            <div aria-label={filterLabel} className="hidden flex-wrap gap-8 md:flex" role="group">
              {["", ...categories].map((value) => {
                const pressed = category === value
                return (
                  <button
                    aria-pressed={pressed}
                    className={cx(
                      pillClasses,
                      pressed ? "bg-primary-default text-primary-on" : "text-text-secondary hover:bg-bg-hover hover:text-text-primary",
                    )}
                    key={value || "all"}
                    onClick={() => setCategory(value)}
                    type="button"
                  >
                    {value || allLabel}
                  </button>
                )
              })}
            </div>
            <Select
              className="md:hidden"
              label={filterLabel}
              onChange={(event) => setCategory(event.target.value)}
              options={[{ value: "", label: allLabel }, ...categories.map((value) => ({ value, label: value }))]}
              value={category}
            />
            <p aria-live="polite" className="sr-only">
              {resultsLabel(shown.length)}
            </p>
          </div>
        ) : null}
        {body}
      </div>
    </Section>
  )
}
