import { buttonVariants, surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { CallToAction, callToActionVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Call to Action",
  component: CallToAction,
  args: {
    variation: "banner",
    title: "Ready to get your week back?",
    description: "Start free for 14 days. No credit card needed.",
    primaryAction: { label: "Start free trial", href: "/signup" },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: callToActionVariations },
    "primaryAction.variant": { options: buttonVariants },
    "secondaryAction.variant": { options: buttonVariants },
  },
} satisfies Meta<typeof CallToAction>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Full-width dark banner" }

export const Split: Story = {
  name: "Split (image left / CTA right)",
  args: {
    variation: "split",
    description: "Start free for 14 days.",
    image: { alt: "The planning board with a week of tasks" },
    secondaryAction: { label: "Talk to sales", href: "/contact" },
  },
}

export const Centered: Story = {
  name: "Centered / simple",
  args: { variation: "centered", secondaryAction: { label: "Talk to sales", href: "/contact" } },
}

export const Inline: Story = {
  name: "Inline text CTA",
  args: { variation: "inline", description: undefined },
}

export const Email: Story = {
  name: "With email input field",
  args: {
    variation: "email",
    primaryAction: undefined,
    form: { action: "/subscribe", label: "Work email", placeholder: "you@company.com", submitLabel: "Subscribe" },
  },
}
