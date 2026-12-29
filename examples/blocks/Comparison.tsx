import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Comparison, comparisonVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Comparison",
  component: Comparison,
  args: {
    variation: "matrix",
    eyebrow: "Compare",
    title: "Find the right plan",
    plans: [{ name: "Free" }, { name: "Pro" }, { name: "Enterprise" }],
    features: [
      { label: "Unlimited projects", values: [true, true, true] },
      { label: "Automations", values: [false, true, true] },
      { label: "Guest access", values: [false, true, true] },
      { label: "SSO and SCIM", values: [false, false, true] },
      { label: "Audit log", values: [false, false, true] },
    ],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: comparisonVariations },
  },
} satisfies Meta<typeof Comparison>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Feature matrix (checkmark grid)" }

export const Columns: Story = { name: "Side-by-side plan columns", args: { variation: "columns" } }

export const Tiers: Story = {
  name: "Tiered card layout",
  args: {
    variation: "tiers",
    plans: [
      { name: "Free", action: { label: "Choose Free", href: "/signup?plan=free" } },
      { name: "Pro", badge: "Recommended", action: { label: "Choose Pro", href: "/signup?plan=pro" } },
      { name: "Enterprise", action: { label: "Choose Enterprise", href: "/signup?plan=enterprise" } },
    ],
  },
}

export const BeforeAfter: Story = {
  name: "Before / after two-column",
  args: {
    variation: "before-after",
    before: { label: "Before", title: "Four tools, weekly sync meetings", description: "Status lived in slides and chat threads." },
    after: { label: "After", title: "One workspace, async updates", description: "Everyone sees priorities and progress in one place." },
  },
}

export const Toggle: Story = { name: "With toggle (differences only)", args: { variation: "toggle" } }
