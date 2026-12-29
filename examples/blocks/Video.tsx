import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Video, videoVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Video",
  component: Video,
  args: {
    variation: "embed",
    videoTitle: "Product tour",
    caption: "Embedded from a video host. Provide captions and a transcript.",
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: videoVariations },
  },
} satisfies Meta<typeof Video>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Inline embed (YouTube / Vimeo)" }
export const SelfHosted: Story = { name: "Self-hosted with custom player UI", args: { variation: "self-hosted", caption: undefined } }
export const Thumbnail: Story = {
  name: "With thumbnail and play overlay",
  args: { variation: "thumbnail", title: "See Acme in two minutes", caption: "Product tour, 2 min" },
}
export const Ambient: Story = {
  name: "Background / ambient (muted looping)",
  args: {
    variation: "ambient",
    surface: "inverse",
    title: "Headline over ambient video",
    description: "Muted, looping footage sits behind the copy.",
    primaryAction: { label: "Get started", href: "#" },
    caption: undefined,
  },
}
export const Takeover: Story = { name: "Full-screen takeover", args: { variation: "takeover", surface: "inverse", caption: undefined } }
