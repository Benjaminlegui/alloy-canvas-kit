import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Pricing, pricingBillings, pricingVariations, type PricingPlan } from "../../src/kit/blocks"

const free: PricingPlan = {
  name: "Free",
  price: "$0",
  period: "per user / month",
  description: "For small teams getting started.",
  action: { label: "Choose Free", href: "/signup?plan=free" },
  features: ["3 projects", "Basic boards", "Community support"],
}

const pro: PricingPlan = {
  name: "Pro",
  badge: "Most popular",
  price: "$12",
  period: "per user / month",
  description: "For growing teams that need automation.",
  action: { label: "Start free trial", href: "/signup?plan=pro" },
  features: ["Unlimited projects", "Automations", "Priority support"],
}

const enterprise: PricingPlan = {
  name: "Enterprise",
  price: "$29",
  period: "per user / month",
  description: "For organizations with advanced needs.",
  action: { label: "Choose Enterprise", href: "/signup?plan=enterprise" },
  features: ["SSO and SCIM", "Audit log", "Dedicated manager"],
}

const meta = {
  title: "Modules/Pricing",
  component: Pricing,
  args: {
    variation: "two-tier",
    eyebrow: "Pricing",
    title: "Simple plans that scale with you",
    plans: [free, pro],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: pricingVariations },
    defaultBilling: { options: pricingBillings },
  },
} satisfies Meta<typeof Pricing>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "2-tier side by side" }

export const ThreeTier: Story = {
  name: "3-tier with recommended highlight",
  args: { variation: "three-tier", plans: [free, pro, enterprise] },
}

// Figma shows the annual state; the monthly prices are sample values.
export const BillingToggle: Story = {
  name: "Monthly / annual toggle",
  args: {
    variation: "billing-toggle",
    annualNote: "Save 20%",
    plans: [
      { ...free, annualPrice: "$0" },
      { ...pro, price: "$15", annualPrice: "$12" },
      { ...enterprise, price: "$36", annualPrice: "$29" },
    ],
  },
}

export const ComparisonTable: Story = {
  name: "With full features comparison table",
  args: {
    variation: "comparison-table",
    plans: [free, pro, enterprise],
    comparison: [
      { label: "Unlimited projects", values: [true, true, true] },
      { label: "Automations", values: [false, true, true] },
      { label: "Guest access", values: [false, true, true] },
      { label: "SSO and SCIM", values: [false, false, true] },
      { label: "Audit log", values: [false, false, true] },
    ],
  },
}

export const CustomQuote: Story = {
  name: "Enterprise / custom quote tier",
  args: {
    variation: "custom-quote",
    plans: [
      free,
      pro,
      {
        name: "Enterprise",
        price: "Custom",
        description: "Volume pricing, security review and a dedicated manager.",
        action: { label: "Contact sales", href: "/contact" },
        features: ["SSO and SCIM", "Audit log", "Custom contract"],
      },
    ],
  },
}
