import { buttonVariants, surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { MediaText, mediaTextVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Media & Text",
  component: MediaText,
  args: {
    variation: "image-left",
    eyebrow: "Automations",
    title: "Let routine work run itself",
    description: "Set rules once and Acme assigns owners, updates statuses and nudges reviewers for you.",
    image: { alt: "An automation rule assigning an owner to a new task" },
    primaryAction: { label: "See how it works", href: "/product/automations", variant: "secondary" },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: mediaTextVariations },
    "primaryAction.variant": { options: buttonVariants },
    "secondaryAction.variant": { options: buttonVariants },
  },
} satisfies Meta<typeof MediaText>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Image left / text right" }

export const ImageRight: Story = { name: "Image right / text left", args: { variation: "image-right" } }

export const Stacked: Story = { name: "Stacked (image above copy)", args: { variation: "stacked" } }

export const Tinted: Story = { name: "With background tint", args: { surface: "sand" } }

export const StatList: Story = {
  name: "With supporting stat and icon list",
  args: {
    primaryAction: undefined,
    items: [{ label: "Rules for hand-offs" }, { label: "Automatic reminders" }, { label: "Status roll-ups" }],
    stat: { value: "38%", label: "Fewer status meetings" },
  },
}
