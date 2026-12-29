import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Statistics, statisticsVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Statistics",
  component: Statistics,
  args: {
    surface: "subtle",
    variation: "grid",
    items: [
      { value: "12k+", label: "Teams onboarded", icon: "person", progress: 80 },
      { value: "99.99%", label: "Uptime, last 12 months", icon: "check", progress: 99 },
      { value: "4.8/5", label: "Average review score", icon: "star", progress: 96 },
      { value: "38%", label: "Fewer status meetings", icon: "calendar-today", progress: 38 },
    ],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: statisticsVariations },
  },
} satisfies Meta<typeof Statistics>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "4-stat number grid" }
export const WithIcons: Story = { name: "With supporting icons", args: { variation: "icons" } }
export const CountUp: Story = { name: "Animated count-up style", args: { variation: "count-up" } }
export const ProgressBars: Story = { name: "With progress bars", args: { variation: "progress" } }
export const Callout: Story = {
  name: "Single large callout stat",
  args: {
    variation: "callout",
    items: [
      {
        value: "38%",
        label: "fewer status meetings in the first quarter",
        description: "Median across 1,200 teams that switched to Acme.",
      },
    ],
  },
}
