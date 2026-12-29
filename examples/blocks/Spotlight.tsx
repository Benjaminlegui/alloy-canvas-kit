import { buttonVariants, surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Spotlight, spotlightVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Spotlight",
  component: Spotlight,
  args: {
    variation: "split",
    eyebrow: "Customer spotlight",
    title: "How Northwind cut planning time in half",
    description: "A 40-person product team replaced four tools with Acme and moved to weekly releases.",
    image: { alt: "The Northwind product team planning a release" },
    primaryAction: { label: "Read the story", href: "#" },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: spotlightVariations },
    "primaryAction.variant": { options: buttonVariants },
  },
} satisfies Meta<typeof Spotlight>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard side-by-side" }

export const FullBleed: Story = {
  name: "Full-bleed with background image",
  args: { variation: "full-bleed" },
}

export const Tinted: Story = {
  name: "With tinted background",
  args: { surface: "mint" },
}

export const StatBadge: Story = {
  name: "With supporting stat badge",
  args: { variation: "stat", stat: { value: "50%", label: "less planning time" } },
}

export const IconGrid: Story = {
  name: "With icon grid row below",
  args: {
    variation: "icon-grid",
    features: [
      { icon: "calendar-today", title: "Weekly releases", description: "From monthly to weekly." },
      { icon: "person", title: "40 people", description: "One shared workspace." },
      { icon: "settings", title: "4 tools replaced", description: "One source of truth." },
    ],
  },
}
