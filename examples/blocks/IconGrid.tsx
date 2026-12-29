import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { IconGrid, type IconGridItem, iconGridVariations } from "../../src/kit/blocks"

const items: IconGridItem[] = [
  { icon: "search", title: "Fast search", description: "Find any task, doc or comment in milliseconds." },
  { icon: "notifications", title: "Smart notifications", description: "Only hear about what needs you." },
  { icon: "settings", title: "Custom workflows", description: "Model the way your team already works." },
  { icon: "person", title: "Roles and permissions", description: "Control who sees and edits what." },
  { icon: "calendar-today", title: "Timelines", description: "Plan weeks and quarters on one calendar." },
  { icon: "download", title: "Easy export", description: "Take your data with you, any time." },
]

const compactItems: IconGridItem[] = [
  ...items,
  { icon: "link", title: "Integrations" },
  { icon: "star", title: "Templates" },
]

const linkedItems: IconGridItem[] = items.map((item) => ({ ...item, link: { label: "Learn more", href: "#" } }))

const meta = {
  title: "Modules/Icon Grid",
  component: IconGrid,
  args: {
    eyebrow: "Platform",
    title: "Built for the whole team",
    items,
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: iconGridVariations },
  },
} satisfies Meta<typeof IconGrid>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "3-column with descriptions" }
export const FourColumn: Story = { name: "4-column compact", args: { variation: "four-column", items: compactItems } }
export const TwoColumn: Story = { name: "2-column with larger text", args: { variation: "two-column", items: items.slice(0, 4) } }
export const WithLinks: Story = { name: "With CTA link per item", args: { variation: "with-links", items: linkedItems } }
export const Dividers: Story = { name: "With dividers between items", args: { variation: "dividers" } }
export const Inverse: Story = { name: "On inverse surface", args: { surface: "inverse" } }
