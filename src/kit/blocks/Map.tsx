import { useId, useState } from "react"

import { Button, Heading, Icon, Section, SectionHeader, type Surface, cx } from "../ds"

export const mapVariations = ["single", "list", "hero", "grid"] as const
export type MapVariation = (typeof mapVariations)[number]

export type MapLocation = {
  name: string
  // One entry per line: street, then city.
  address: string[]
  // A map provider's embed URL (Google Maps, Mapbox, OpenStreetMap). Without it the placeholder shows.
  embedUrl?: string
  // Names the iframe for screen readers. Defaults to "Map of {name}".
  embedTitle?: string
  // A link to directions in the provider's app.
  directionsHref?: string
}

export type MapProps = {
  id?: string
  surface?: Surface
  variation?: MapVariation
  eyebrow?: string
  title?: string
  headingLevel?: "h1" | "h2"
  description?: string
  // "single" and "hero" show the first one.
  locations: MapLocation[]
  directionsLabel?: string
  // Used when a location has no embedTitle: "Map of {name}".
  mapTitle?: string
}

// Ratios of the Figma frames, so the map holds its shape at every width.
const frameRatio: Record<MapVariation, string> = {
  single: "aspect-3/2 md:aspect-9/5",
  list: "aspect-3/2 md:aspect-auto md:h-full",
  hero: "aspect-13/8 md:aspect-18/7",
  grid: "aspect-3/2 md:aspect-7/5",
}

export function Map({
  id,
  surface = "page",
  variation = "single",
  headingLevel = "h2",
  locations,
  directionsLabel = "Get directions",
  mapTitle = "Map of {name}",
  ...header
}: MapProps) {
  const headingId = useId()
  const cardHeadingId = useId()
  const [selected, setSelected] = useState(0)
  const itemLevel = header.title ? (headingLevel === "h1" ? "h2" : "h3") : headingLevel
  const titleOf = (location: MapLocation) => location.embedTitle ?? mapTitle.replace("{name}", location.name)
  const first = locations[0]
  const current = locations[selected] ?? first

  const intro = header.title ? <SectionHeader {...header} headingId={headingId} headingLevel={headingLevel} title={header.title} /> : null
  const labelledBy = header.title ? headingId : variation === "single" ? cardHeadingId : undefined

  if (variation === "hero") {
    return (
      <Section id={id} surface={surface} aria-labelledby={labelledBy}>
        <div className="flex flex-col gap-48">
          {intro}
          {/* Full bleed: the map breaks out of the content width and the section padding. */}
          <div
            className={cx(
              "relative left-1/2 w-screen -translate-x-1/2",
              !header.title && "-mt-layout-section-padding",
              "-mb-layout-section-padding",
            )}
          >
            {first ? <MapFrame className={frameRatio.hero} location={first} rounded={false} title={titleOf(first)} /> : null}
          </div>
        </div>
      </Section>
    )
  }

  if (variation === "grid") {
    return (
      <Section id={id} surface={surface} aria-labelledby={labelledBy}>
        <div className="flex flex-col gap-32 md:gap-48">
          {intro}
          <ul className="grid gap-24 md:grid-cols-2 lg:grid-cols-4">
            {locations.map((location) => (
              <li className="flex flex-col gap-8 md:gap-16" key={location.name}>
                <MapFrame className={frameRatio.grid} location={location} title={titleOf(location)} />
                <div className="flex flex-col gap-8">
                  <Heading as={itemLevel} size="h5">
                    {location.name}
                  </Heading>
                  <Address className="type-body-s" lines={location.address} />
                  {location.directionsHref ? (
                    <Button className="self-start" href={location.directionsHref} size="small" variant="link">
                      {directionsLabel}
                    </Button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    )
  }

  if (variation === "list") {
    return (
      <Section id={id} surface={surface} aria-labelledby={labelledBy}>
        <div className="flex flex-col gap-48">
          {intro}
          <div className="flex flex-col gap-24 md:flex-row md:items-stretch">
            <ul className="flex flex-col gap-12 md:w-1/3 md:shrink-0">
              {locations.map((location, index) => (
                <li
                  className={cx(
                    "flex flex-col items-start gap-8 rounded-lg border bg-surface p-24 text-text-primary",
                    index === selected ? "border-border-strong" : "border-border-default",
                  )}
                  key={location.name}
                >
                  <Heading as={itemLevel} size="h5">
                    {/* Shows this location on the map. */}
                    <button
                      aria-pressed={index === selected}
                      className="rounded-sm text-left hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                      onClick={() => setSelected(index)}
                      type="button"
                    >
                      {location.name}
                    </button>
                  </Heading>
                  <Address className="type-body-s" lines={location.address} />
                  {location.directionsHref ? (
                    <Button
                      aria-label={`${directionsLabel}: ${location.name}`}
                      href={location.directionsHref}
                      size="small"
                      variant="link"
                    >
                      {directionsLabel}
                    </Button>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="md:min-w-0 md:flex-1">
              {current ? <MapFrame className={frameRatio.list} key={selected} location={current} title={titleOf(current)} /> : null}
            </div>
          </div>
        </div>
      </Section>
    )
  }

  return (
    <Section id={id} surface={surface} aria-labelledby={labelledBy}>
      <div className="flex flex-col gap-48">
        {intro}
        {first ? (
          <div className="flex flex-col gap-24 md:flex-row md:items-start">
            <div className="md:w-2/3 md:shrink-0">
              <MapFrame className={frameRatio.single} location={first} title={titleOf(first)} />
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-16 rounded-lg border border-border-default bg-surface p-24 text-text-primary">
              <Heading as={itemLevel} id={cardHeadingId} size="h4">
                {first.name}
              </Heading>
              <Address className="type-body-m" lines={first.address} />
              {first.directionsHref ? (
                <Button href={first.directionsHref} variant="secondary">
                  {directionsLabel}
                </Button>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </Section>
  )
}

function Address({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <address className={cx("not-italic text-text-secondary on-dark:text-inverse-text-hover", className)}>
      {lines.map((line) => (
        <span className="block" key={line}>
          {line}
        </span>
      ))}
    </address>
  )
}

// The provider's iframe, or the design system's placeholder fill with a location pin while there is no embedUrl.
function MapFrame({ location, title, className, rounded = true }: { location: MapLocation; title: string; className?: string; rounded?: boolean }) {
  return (
    <div className={cx("relative w-full overflow-clip bg-bg-subtle", rounded && "rounded-lg", className)}>
      {location.embedUrl ? (
        <iframe
          allowFullScreen
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={location.embedUrl}
          title={title}
        />
      ) : (
        <div aria-label={title} className="absolute inset-0 flex items-center justify-center text-text-primary" role="img">
          <Icon name="location-on" size={24} />
        </div>
      )}
    </div>
  )
}
