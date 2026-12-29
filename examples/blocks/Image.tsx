import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Image, imageVariations } from "../../src/kit/blocks"

const photos = (count: number) => Array.from({ length: count }, (_, index) => ({ image: { alt: `Gallery photo ${index + 1}` } }))

const meta = {
  title: "Modules/Image",
  component: Image,
  args: {
    variation: "single",
    images: [{ image: { alt: "Product team reviewing a launch plan together" }, caption: "Caption that describes the image for context." }],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: imageVariations },
  },
} satisfies Meta<typeof Image>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Single image with caption" }
export const Slider: Story = { name: "Slider / carousel", args: { variation: "slider", images: photos(10) } }
export const Grid: Story = { name: "Gallery grid (3-column)", args: { variation: "grid", images: photos(6) } }
export const Masonry: Story = { name: "Masonry / organic layout", args: { variation: "masonry", images: photos(6) } }
export const Lightbox: Story = {
  name: "Lightbox-enabled (click to enlarge)",
  args: { variation: "lightbox", images: photos(3), caption: "Select an image to open it in a lightbox." },
}
