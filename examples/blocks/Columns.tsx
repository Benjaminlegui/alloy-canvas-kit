import { buttonVariants, surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Columns, columnsVariations } from "../../src/kit/blocks"

const plan = { title: "Plan", description: "Break goals into projects and projects into tasks with clear owners." }
const track = { title: "Track", description: "See progress, risks and workload without asking for a status update." }
const ship = { title: "Ship", description: "Release on a steady rhythm with automated hand-offs and checklists." }
const learn = { title: "Learn", description: "Review what worked and feed it into the next cycle." }

const meta = {
  title: "Modules/Columns",
  component: Columns,
  args: {
    variation: "two",
    items: [plan, track],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: columnsVariations },
    "primaryAction.variant": { options: buttonVariants },
    "secondaryAction.variant": { options: buttonVariants },
  },
} satisfies Meta<typeof Columns>

export default meta
type Story = StoryObj<typeof meta>

export const TwoColumn: Story = { name: "2-column equal" }

export const ThreeColumn: Story = {
  name: "3-column equal",
  args: { variation: "three", items: [plan, track, ship] },
}

export const FourColumn: Story = {
  name: "4-column equal",
  args: { variation: "four", items: [plan, track, ship, learn] },
}

export const MixedWidths: Story = {
  name: "Mixed widths (1/3 + 2/3)",
  args: {
    variation: "mixed",
    items: [
      plan,
      {
        title: "Track and ship",
        description:
          "See progress, risks and workload without asking for a status update. Release on a steady rhythm with automated hand-offs and checklists.",
      },
    ],
  },
}

export const WithDividers: Story = {
  name: "With dividers",
  args: { variation: "dividers", items: [plan, track, ship] },
}

export const WithIntroInverse: Story = {
  name: "With intro on inverse",
  args: {
    surface: "inverse",
    variation: "dividers",
    eyebrow: "How it works",
    title: "One loop for the whole team",
    items: [plan, track, ship],
  },
}
