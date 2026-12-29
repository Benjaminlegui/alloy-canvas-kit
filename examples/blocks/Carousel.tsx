import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Carousel, carouselVariations } from "../../src/kit/blocks"

const images = Array.from({ length: 10 }, (_, index) => ({ image: { alt: `Product photo ${index + 1}` } }))

const features = [
  "One overview for every project",
  "Reviews that run themselves",
  "Reports your board will read",
  "Handoffs without the meeting",
].map((title, index) => ({
  eyebrow: `Feature ${index + 1} of 4`,
  title,
  description: "One or two lines of supporting copy that explain the point.",
  action: { label: "Learn more", href: "#" },
  image: { alt: "" },
}))

const meta = {
  title: "Modules/Carousel",
  component: Carousel,
  args: { variation: "standard", title: "Product gallery", slides: images },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: carouselVariations },
  },
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard (one item visible)" }
export const Peek: Story = { name: "Multi-item with peek", args: { variation: "peek" } }
export const FullWidth: Story = { name: "Full-width", args: { variation: "full-width", title: undefined, label: "Product gallery" } }
export const Content: Story = {
  name: "Content carousel (text + image)",
  args: { variation: "content", title: undefined, label: "Features", slides: features },
}
