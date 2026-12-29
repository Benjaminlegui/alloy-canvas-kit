import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { TextBlock, textBlockVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Text Block",
  component: TextBlock,
  args: {
    variation: "single",
    title: "Built for focus",
    lead: "Most tools add noise. Acme removes it: one inbox for updates, one view for priorities, and sensible defaults that keep projects moving without constant check-ins.",
    paragraphs: [
      "Teams that switch tell us they hold fewer status meetings and ship more often, because everyone can see what matters this week.",
    ],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: textBlockVariations },
  },
} satisfies Meta<typeof TextBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Single column" }
export const TwoColumn: Story = {
  name: "Two column",
  args: {
    variation: "two-column",
    lead: undefined,
    paragraphs: [
      "Most tools add noise. Acme removes it: one inbox for updates, one view for priorities, and sensible defaults that keep projects moving without constant check-ins.",
      "Teams that switch tell us they hold fewer status meetings and ship more often, because everyone can see what matters this week.",
    ],
  },
}
export const Centered: Story = { name: "Centered / narrow editorial", args: { variation: "centered" } }
export const LargeLead: Story = { name: "With large lead paragraph", args: { variation: "large-lead" } }
export const PullQuote: Story = {
  name: "With pull quote embedded",
  args: { variation: "pull-quote", quote: { text: "“One view for priorities changed how we plan.”" } },
}
export const Inverse: Story = { name: "On inverse surface", args: { variation: "pull-quote", surface: "inverse", quote: { text: "“One view for priorities changed how we plan.”" } } }
