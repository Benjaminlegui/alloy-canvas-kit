import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Accordion, accordionVariations } from "../../src/kit/blocks"

const content = "Answer or supporting content. Keep it short and scannable, and link out for long explanations."

const meta = {
  title: "Modules/Accordion",
  component: Accordion,
  args: {
    variation: "single",
    eyebrow: "Details",
    title: "Everything you need to know",
    description: "One or two lines of supporting copy that explain the point.",
    items: [
      { id: "included", title: "What is included in every plan?", content },
      { id: "change", title: "Can I change plans later?", content },
      { id: "onboarding", title: "Do you offer onboarding?", content },
      { id: "data", title: "How is my data protected?", content },
    ],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: accordionVariations },
    items: { control: false },
  },
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Single open (collapses others)" }

export const Multiple: Story = {
  name: "Multi-open (independent panels)",
  args: { variation: "multiple", defaultOpen: ["included", "onboarding"] },
}

export const Numbered: Story = { name: "Numbered items", args: { variation: "numbered" } }

export const Icons: Story = { name: "With icons per item", args: { variation: "icons" } }
