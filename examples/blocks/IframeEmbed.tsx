import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { IframeEmbed, iframeEmbedRatios, iframeEmbedVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/iFrame Embed",
  component: IframeEmbed,
  args: {
    variation: "responsive",
    embedTitle: "Embedded content",
    placeholderTitle: "Embedded content",
    placeholderText: "Third-party iframe, 16:9",
    caption: "Caption or source for the embedded content.",
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: iframeEmbedVariations },
    ratio: { options: iframeEmbedRatios },
  },
} satisfies Meta<typeof IframeEmbed>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard responsive wrapper" }
export const FullWidth: Story = { name: "Full-width", args: { variation: "full-width", caption: undefined } }
export const FixedHeight: Story = {
  name: "Fixed height with scroll",
  args: { variation: "fixed-height", height: 400, placeholderText: "Fixed height, scrolls inside", caption: undefined },
}
export const Loading: Story = { name: "With loading placeholder", args: { variation: "loading", ratio: "5/2" } }
