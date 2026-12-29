import { buttonVariants, surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { PromotionalBanner, promotionalBannerVariations } from "../../src/kit/blocks"

// 2 days, 14 hours and 36 minutes from when the story loads, as in the Figma frame.
const endsAt = new Date(Date.now() + ((2 * 24 + 14) * 60 + 36) * 60_000 + 30_000).toISOString()

const meta = {
  title: "Modules/Promotional Banner",
  component: PromotionalBanner,
  args: {
    message: "Annual plans are 20% off until June 30.",
    action: { label: "See pricing", href: "/pricing" },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: promotionalBannerVariations },
    "action.variant": { options: buttonVariants },
  },
} satisfies Meta<typeof PromotionalBanner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Announcement bar (dismissible)" }

export const FullWidth: Story = {
  name: "Full-width section banner",
  args: {
    variation: "section",
    message: "Annual plans are 20% off",
    description: "Switch before June 30 and save on every seat.",
    action: { label: "See pricing", href: "/pricing", variant: "secondary" },
  },
}

export const Countdown: Story = {
  name: "With countdown timer",
  args: { variation: "countdown", message: "Offer ends in", endsAt, dismissible: false },
}

export const Dark: Story = { name: "Dark / high-contrast", args: { surface: "inverse", dismissible: false } }
