import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { BentoGrid, bentoGridVariations } from "../../src/kit/blocks"

const tiles = [
  { title: "Timeline", description: "See every project on one calendar.", image: { alt: "Projects laid out on a calendar timeline" } },
  { title: "Inbox", description: "One place for updates.", image: { alt: "An inbox of project updates" } },
  { title: "Docs", description: "Specs beside tasks.", image: { alt: "A spec document next to its tasks" } },
  { title: "Boards", description: "Drag work across stages.", image: { alt: "Cards moving across board columns" } },
  { title: "Goals", description: "Track outcomes, not output.", image: { alt: "Goal progress bars" } },
]

const meta = {
  title: "Modules/Bento Grid",
  component: BentoGrid,
  args: {
    variation: "grid",
    eyebrow: "Product",
    title: "One workspace, many views",
    tiles: tiles.slice(0, 4),
    stats: [
      { value: "12k", label: "Timeline", description: "See every project on one calendar." },
      { value: "99.9%", label: "Inbox", description: "One place for updates." },
      { value: "4.8", label: "Docs", description: "Specs beside tasks." },
      { value: "38%", label: "Boards", description: "Drag work across stages." },
    ],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: bentoGridVariations },
  },
} satisfies Meta<typeof BentoGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "2×2 symmetric tiles" }
export const Featured: Story = { name: "3×2 with one large featured tile", args: { variation: "featured", tiles } }
export const Mixed: Story = { name: "Mixed organic sizing", args: { variation: "mixed", tiles } }
export const Media: Story = { name: "With media per tile", args: { variation: "media" } }
export const Stats: Story = { name: "With stat per tile", args: { variation: "stats" } }
export const Inverse: Story = { name: "On inverse surface", args: { surface: "inverse", variation: "media" } }
