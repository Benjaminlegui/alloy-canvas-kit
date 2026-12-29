import { useId } from "react"
import { type Action, cx, Heading, type ImageAsset, Media, Section, SectionHeader, type Surface } from "../ds"
import type { Stat } from "./types"

export const bentoGridVariations = ["grid", "featured", "mixed", "media", "stats"] as const
export type BentoGridVariation = (typeof bentoGridVariations)[number]

export type BentoTile = {
  title: string
  description?: string
  // Shown on top of the tile in the "media" variation. Leave src out for the placeholder.
  image?: ImageAsset
}

export type BentoGridProps = {
  id?: string
  surface?: Surface
  variation?: BentoGridVariation
  eyebrow?: string
  title: string
  description?: string
  headingLevel?: "h1" | "h2"
  primaryAction?: Action
  secondaryAction?: Action
  // The tiles of every variation but "stats".
  tiles?: BentoTile[]
  // The tiles of the "stats" variation: the value sits above the label, which is the tile title.
  stats?: Stat[]
}

// Column span and bottom space of each tile on the 6-column desktop grid; the bottom space gives the tiles the
// Figma heights. Below md every tile takes the full width and hugs its content.
// "featured": a large tile spanning two rows, two stacked tiles beside it, then two halves.
// "mixed": a two-thirds and a one-third tile, then three thirds.
const spans: Record<BentoGridVariation, string[]> = {
  grid: ["md:col-span-3 md:pb-120"],
  featured: [
    "md:col-span-4 md:row-span-2",
    "md:col-span-2 md:pb-120",
    "md:col-span-2 md:pb-120",
    "md:col-span-3 md:pb-96",
    "md:col-span-3 md:pb-96",
  ],
  mixed: ["md:col-span-4 md:pb-120", "md:col-span-2 md:pb-120", "md:col-span-2 md:pb-120", "md:col-span-2 md:pb-120", "md:col-span-2 md:pb-120"],
  media: ["md:col-span-3 md:pb-96"],
  stats: ["md:col-span-3 md:pb-96"],
}

const spanOf = (variation: BentoGridVariation, index: number) => {
  const pattern = spans[variation]
  // Tiles past the pattern fall back to halves.
  return pattern.length === 1 ? pattern[0] : (pattern[index] ?? "md:col-span-3 md:pb-120")
}

export function BentoGrid({
  id,
  surface = "page",
  variation = "grid",
  headingLevel = "h2",
  tiles = [],
  stats = [],
  ...header
}: BentoGridProps) {
  const headingId = useId()
  const itemLevel = headingLevel === "h1" ? "h2" : "h3"
  const items: (BentoTile & { value?: string })[] =
    variation === "stats" ? stats.map(({ value, label, description }) => ({ value, title: label, description })) : tiles

  return (
    <Section id={id} surface={surface} aria-labelledby={headingId}>
      <div className="flex flex-col gap-32 md:gap-48">
        <SectionHeader {...header} headingId={headingId} headingLevel={headingLevel} />
        <ul className="grid grid-cols-1 gap-24 md:grid-cols-6">
          {items.map((item, index) => (
            <li
              className={cx(
                "flex min-w-0 flex-col gap-8 rounded-lg bg-bg-subtle p-24 on-dark:bg-inverse-bg-hover",
                spanOf(variation, index),
              )}
              key={`${item.title}-${index}`}
            >
              {variation === "media" ? (
                <div className="h-72 md:h-120">
                  <Media className="h-full" image={item.image ?? { alt: "" }} ratio="auto" tone="pressed" />
                </div>
              ) : null}
              {item.value ? <p className="type-h2">{item.value}</p> : null}
              <Heading as={itemLevel} size="h4">
                {item.title}
              </Heading>
              {item.description ? <p className="type-body-m text-text-secondary on-dark:text-inherit">{item.description}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
