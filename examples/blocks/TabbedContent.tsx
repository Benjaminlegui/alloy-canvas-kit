import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { TabbedContent, type TabbedContentItem, tabbedContentVariations } from "../../src/kit/blocks"

const panel = {
  description: "See owners, dates and blockers at a glance.",
  action: { label: "Learn more", href: "/product" },
}

const items: TabbedContentItem[] = [
  { id: "overview", label: "Overview", icon: "home", title: "One overview for every project", ...panel, image: { alt: "Project overview screen" } },
  { id: "features", label: "Features", icon: "settings", title: "Features that fit how you plan", ...panel, image: { alt: "Feature list screen" } },
  { id: "pricing", label: "Pricing", title: "Pricing that grows with the team", ...panel, image: { alt: "Pricing table" } },
  { id: "reviews", label: "Reviews", icon: "star", disabled: true, title: "What teams say", ...panel, image: { alt: "Customer reviews" } },
]

const meta = {
  title: "Modules/Tabbed Content",
  component: TabbedContent,
  args: { variation: "horizontal", label: "Product areas", items },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: tabbedContentVariations },
    items: { control: false },
  },
} satisfies Meta<typeof TabbedContent>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Horizontal tab bar (underline)" }

export const Vertical: Story = {
  name: "Vertical sidebar tabs",
  args: { variation: "vertical", items: items.map((item) => ({ ...item, icon: undefined, disabled: false })) },
}

export const Pill: Story = { name: "Pill / rounded style", args: { variation: "pill" } }

export const Underline: Story = { name: "Underline style", args: { variation: "underline" } }

export const Icons: Story = {
  name: "With icon per tab",
  args: { variation: "icons", items: items.filter((item) => item.id !== "pricing").map((item) => ({ ...item, disabled: false })) },
}
