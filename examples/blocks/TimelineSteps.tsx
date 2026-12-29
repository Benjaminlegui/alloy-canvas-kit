import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { TimelineSteps, timelineStepsVariations } from "../../src/kit/blocks"

const steps = [
  { title: "Create a workspace", description: "Invite your team and pick a template.", date: "2019", icon: "add" },
  { title: "Import your work", description: "Bring projects in from spreadsheets or other tools.", date: "2021", icon: "upload" },
  { title: "Automate the routine", description: "Turn on rules for hand-offs and reminders.", date: "2023", icon: "settings" },
  { title: "Review progress", description: "See status across every project in one view.", date: "2026", icon: "visibility" },
] as const

const meta = {
  title: "Modules/Timeline / Steps",
  component: TimelineSteps,
  args: {
    variation: "horizontal",
    eyebrow: "How it works",
    title: "Up and running in a day",
    steps: steps.map((step) => ({ ...step })),
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: timelineStepsVariations },
  },
} satisfies Meta<typeof TimelineSteps>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Numbered steps horizontal" }
export const Vertical: Story = { name: "Numbered steps vertical", args: { variation: "vertical" } }
export const History: Story = { name: "Historical timeline with dates", args: { variation: "history", title: "Our story so far" } }
export const Process: Story = { name: "Process flow with icons per step", args: { variation: "process" } }
export const OnInverse: Story = { name: "On inverse surface", args: { variation: "history", title: "Our story so far", surface: "inverse" } }
