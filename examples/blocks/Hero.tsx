import { buttonVariants, surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Hero, heroVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Hero",
  component: Hero,
  args: {
    variation: "full-width",
    surface: "mint",
    badge: "New: workflow automations",
    title: "Plan, track and ship work in one calm place",
    description:
      "Acme brings projects, docs and goals together so your team spends less time coordinating and more time building.",
    primaryAction: { label: "Start free trial", href: "#" },
    secondaryAction: { label: "Book a demo", href: "#" },
    image: { alt: "The Acme workspace with a project board open" },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: heroVariations },
    "primaryAction.variant": { options: buttonVariants },
    "secondaryAction.variant": { options: buttonVariants },
  },
} satisfies Meta<typeof Hero>

export default meta
type Story = StoryObj<typeof meta>

export const FullWidth: Story = { name: "Full-width gradient" }

export const Split: Story = {
  name: "Split — text left / image right",
  args: { variation: "split", surface: "page" },
}

export const Compact: Story = {
  name: "Compact / interior",
  args: { variation: "compact", surface: "page", badge: undefined, image: undefined },
}

export const Email: Story = {
  name: "With email input field",
  args: {
    variation: "email",
    surface: "page",
    image: undefined,
    form: { action: "#", label: "Work email", placeholder: "you@company.com", submitLabel: "Subscribe" },
  },
}

export const Stats: Story = {
  name: "With stats row below headline",
  args: {
    variation: "stats",
    surface: "page",
    image: undefined,
    stats: [
      { value: "12k+", label: "Teams onboarded" },
      { value: "99.99%", label: "Uptime" },
      { value: "4.8/5", label: "Review score" },
    ],
  },
}
