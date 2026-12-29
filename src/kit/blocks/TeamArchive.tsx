import { useId, useMemo, useState } from "react"

import { Avatar, Button, cx, type IconName, type ImageAsset, Media, Section, SectionHeader, Select, type Surface } from "../ds"

export const teamArchiveVariations = ["photo-grid", "list", "social", "filter", "bio-card"] as const
export type TeamArchiveVariation = (typeof teamArchiveVariations)[number]

export type TeamSocialLink = {
  // What the link goes to ("LinkedIn", "Email"). Read with the person's name: "Ana Ruiz, LinkedIn".
  label: string
  href: string
  icon: IconName
}

export type TeamMember = {
  name: string
  // Shown under the name.
  role: string
  // The filter group. Falls back to the role.
  department?: string
  // One line in the list view; the full text in the bio card.
  bio?: string
  // The photo in the photo grid, and the avatar photo elsewhere. Without a src the placeholder shows.
  image?: ImageAsset
  initials?: string
  links?: TeamSocialLink[]
  // Bio card only: open on first render.
  expanded?: boolean
}

export type TeamArchiveLabels = {
  // Names the department filter group.
  filter?: string
  // The first filter button, showing everyone.
  all?: string
  // Label of the department select that replaces the buttons below md.
  department?: string
  // The live result count after filtering.
  results?: (count: number) => string
  readBio?: string
  showLess?: string
}

export type TeamArchiveProps = {
  id?: string
  surface?: Surface
  variation?: TeamArchiveVariation
  eyebrow?: string
  title: string
  headingLevel?: "h1" | "h2"
  description?: string
  people: TeamMember[]
  labels?: TeamArchiveLabels
}

const defaultLabels: Required<TeamArchiveLabels> = {
  filter: "Filter by department",
  all: "All",
  department: "Department",
  results: (count) => `${count} ${count === 1 ? "person" : "people"}`,
  readBio: "Read bio",
  showLess: "Show less",
}

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
const roleClasses = "type-body-s text-text-secondary on-dark:text-inherit"

export function TeamArchive({
  id,
  surface = "page",
  variation = "photo-grid",
  headingLevel = "h2",
  people,
  labels,
  ...header
}: TeamArchiveProps) {
  const headingId = useId()
  const l = { ...defaultLabels, ...labels }
  const NameTag = headingLevel === "h1" ? "h2" : "h3"

  return (
    <Section aria-labelledby={headingId} id={id} surface={surface}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader {...header} align="center" headingId={headingId} headingLevel={headingLevel} />
        {variation === "photo-grid" ? (
          <ul className="grid grid-cols-2 gap-x-16 gap-y-24 md:gap-24 lg:grid-cols-4">
            {people.map((person) => (
              <li className="flex flex-col items-center gap-12 text-center" key={person.name}>
                <div className="w-full">
                  <Media className="aspect-11/9 md:aspect-4/3" image={person.image ?? { alt: "" }} ratio="auto" />
                </div>
                <PersonName as={NameTag} person={person} />
              </li>
            ))}
          </ul>
        ) : variation === "list" ? (
          <ul className="flex flex-col divide-y divide-border-default">
            {people.map((person) => (
              <li className="flex items-center gap-16 py-16" key={person.name}>
                <Avatar decorative initials={person.initials} name={person.name} size="large" src={person.image?.src} />
                <div className="flex min-w-0 flex-1 flex-col gap-4">
                  <NameTag className="type-label-l">{person.name}</NameTag>
                  <p className={roleClasses}>
                    {person.role}
                    {person.bio ? `. ${person.bio}` : null}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : variation === "bio-card" ? (
          <ul className="grid items-start gap-24 md:grid-cols-2">
            {people.map((person) => (
              <li className="flex" key={person.name}>
                <BioCard as={NameTag} labels={l} person={person} />
              </li>
            ))}
          </ul>
        ) : variation === "filter" ? (
          <FilteredPeople as={NameTag} labels={l} people={people} />
        ) : (
          <AvatarGrid as={NameTag} people={people} showLinks />
        )}
      </div>
    </Section>
  )
}

type NameTagName = "h2" | "h3"

function PersonName({ person, as: NameTag, align = "center" }: { person: TeamMember; as: NameTagName; align?: "center" | "left" }) {
  return (
    <div className={cx("flex flex-col", align === "center" ? "items-center text-center" : "items-start")}>
      <NameTag className="type-label-l">{person.name}</NameTag>
      <p className={roleClasses}>{person.role}</p>
    </div>
  )
}

function AvatarGrid({ people, as, showLinks = false }: { people: TeamMember[]; as: NameTagName; showLinks?: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-24 lg:grid-cols-4">
      {people.map((person) => (
        <li className="flex flex-col items-center gap-12" key={person.name}>
          <Avatar decorative initials={person.initials} name={person.name} size="large" src={person.image?.src} />
          <PersonName as={as} person={person} />
          {showLinks && person.links?.length ? (
            <ul className="flex items-center gap-4">
              {person.links.map((link) => (
                <li key={link.href}>
                  <Button
                    aria-label={`${person.name}, ${link.label}`}
                    href={link.href}
                    icon={link.icon}
                    iconOnly
                    size="small"
                    variant="ghost"
                  />
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ul>
  )
}

function FilteredPeople({ people, as, labels }: { people: TeamMember[]; as: NameTagName; labels: Required<TeamArchiveLabels> }) {
  const [active, setActive] = useState<string | null>(null)
  const departments = useMemo(
    () => [...new Set(people.map((person) => person.department ?? person.role))],
    [people],
  )
  const shown = active === null ? people : people.filter((person) => (person.department ?? person.role) === active)
  const options: { value: string | null; label: string }[] = [
    { value: null, label: labels.all },
    ...departments.map((department) => ({ value: department, label: department })),
  ]

  return (
    <div className="flex flex-col gap-32 md:gap-48">
      <div className="flex flex-col items-center gap-8">
        <Select
          className="w-full max-w-xs md:hidden"
          label={labels.department}
          onChange={(event) => setActive(event.target.value === "" ? null : event.target.value)}
          options={departments.map((department) => ({ value: department, label: department }))}
          placeholder={labels.all}
          placeholderSelectable
          value={active ?? ""}
        />
        <div aria-label={labels.filter} className="hidden max-w-full gap-8 overflow-x-auto md:flex" role="group">
          {options.map((option) => {
            const pressed = option.value === active
            return (
              <button
                aria-pressed={pressed}
                className={cx(
                  "h-40 shrink-0 rounded-full px-16 type-label-m whitespace-nowrap transition-colors motion-reduce:transition-none",
                  focusRing,
                  pressed
                    ? "bg-primary-default text-primary-on"
                    : "text-text-secondary hover:bg-bg-hover hover:text-text-primary on-dark:text-inherit",
                )}
                key={option.label}
                onClick={() => setActive(option.value)}
                type="button"
              >
                {option.label}
              </button>
            )
          })}
        </div>
        <p aria-live="polite" className="sr-only">
          {labels.results(shown.length)}
        </p>
      </div>
      <AvatarGrid as={as} people={shown} />
    </div>
  )
}

function BioCard({ person, as: NameTag, labels }: { person: TeamMember; as: NameTagName; labels: Required<TeamArchiveLabels> }) {
  const [open, setOpen] = useState(person.expanded ?? false)
  const bioId = useId()
  return (
    // A light tile, also on dark surfaces, like the kit Card.
    <article
      className="flex w-full flex-col items-start gap-12 rounded-lg border border-border-default bg-surface p-24 text-text-primary"
      data-tone="light"
    >
      <div className="flex items-center gap-12">
        <Avatar decorative initials={person.initials} name={person.name} src={person.image?.src} />
        <div className="flex flex-col">
          <NameTag className="type-label-l">{person.name}</NameTag>
          <p className="type-body-s text-text-secondary">{person.role}</p>
        </div>
      </div>
      {person.bio ? (
        <>
          <p className="type-body-s text-text-secondary" hidden={!open} id={bioId}>
            {person.bio}
          </p>
          <Button
            aria-controls={bioId}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            size="small"
            variant="link"
          >
            {open ? labels.showLess : labels.readBio}
            <span className="sr-only">: {person.name}</span>
          </Button>
        </>
      ) : null}
    </article>
  )
}
