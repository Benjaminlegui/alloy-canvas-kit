import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Chart, chartVariations } from "../../src/kit/blocks"

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const lastYear = [40, 64, 52, 88, 72, 120, 104, 136, 128, 160, 148, 184]
const thisYear = [64, 88, 76, 112, 96, 144, 128, 160, 152, 184, 172, 196]

const meta = {
  title: "Modules/Chart",
  component: Chart,
  args: {
    variation: "bar",
    title: "Monthly active users",
    description: "Last 12 months",
    valueLabel: "Active users (thousands)",
    data: months.map((label, i) => ({ label, value: lastYear[i] })),
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: chartVariations },
  },
} satisfies Meta<typeof Chart>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Bar chart (CSS bars)" }

export const Line: Story = {
  name: "Line / trend chart",
  args: { variation: "line", title: "Weekly sign-ups", valueLabel: "Sign-ups" },
}

export const Donut: Story = {
  name: "Donut / pie chart",
  args: {
    variation: "donut",
    title: "Traffic by source",
    data: [
      { label: "Direct", value: 62 },
      { label: "Referral", value: 24 },
      { label: "Other", value: 14 },
    ],
  },
}

export const Progress: Story = {
  name: "Progress bars with percentages",
  args: {
    variation: "progress",
    title: "Funnel health",
    unit: "%",
    data: [
      { label: "Onboarding", value: 86 },
      { label: "Activation", value: 64 },
      { label: "Retention", value: 92 },
      { label: "Expansion", value: 41 },
    ],
  },
}

export const Comparison: Story = {
  name: "Comparison side-by-side bars",
  args: {
    variation: "comparison",
    title: "This year vs last year",
    valueLabel: "This year",
    previousLabel: "Last year",
    data: months.map((label, i) => ({ label, value: thisYear[i], previous: lastYear[i] })),
  },
}

export const OnInverse: Story = { name: "On inverse surface", args: { surface: "inverse" } }
