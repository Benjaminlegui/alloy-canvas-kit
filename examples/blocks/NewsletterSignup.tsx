import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { NewsletterSignup, newsletterSignupVariations } from "../../src/kit/blocks"

const form = { action: "/subscribe", label: "Work email", placeholder: "you@company.com", submitLabel: "Subscribe" }

const meta = {
  title: "Modules/Newsletter Signup",
  component: NewsletterSignup,
  args: {
    variation: "inline",
    title: "Get product updates",
    description: "One email a month. No spam, unsubscribe any time.",
    form,
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: newsletterSignupVariations },
  },
} satisfies Meta<typeof NewsletterSignup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Horizontal inline (one row)" }

export const Card: Story = { name: "Card / boxed centered", args: { variation: "card" } }

export const Incentive: Story = {
  name: "With incentive and image",
  args: {
    variation: "incentive",
    badge: "Free guide",
    title: "Get the planning playbook",
    description: "Subscribe and we will send our 20-page guide to calmer quarters.",
    image: { alt: "Cover of the planning playbook" },
  },
}

export const Strip: Story = {
  name: "Footer-integrated strip",
  args: { variation: "strip", title: "Subscribe to product updates", description: undefined },
}

export const Modal: Story = {
  name: "Modal / popup variant",
  args: { variation: "modal", triggerLabel: "Subscribe to updates", defaultOpen: true },
}
