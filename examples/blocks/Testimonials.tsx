import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Testimonials, testimonialsVariations } from "../../src/kit/blocks"

const priya = { quote: "We replaced three tools and nobody missed them.", name: "Priya Nair", role: "COO", company: "Lumen", rating: 5 }
const marcus = { quote: "Onboarding took an afternoon, not a quarter.", name: "Marcus Bell", role: "Head of Ops", company: "Fielder", rating: 5 }
const sofia = { quote: "The weekly digest alone saves me two meetings.", name: "Sofia Lind", role: "Engineering Lead", company: "Arc", rating: 5 }
const omar = {
  quote: "Finally, one place where plans and work agree. Our planning meetings are half as long and twice as useful.",
  name: "Omar Reyes",
  role: "CTO",
  company: "Tally",
  rating: 5,
}

const meta = {
  title: "Modules/Testimonials",
  component: Testimonials,
  args: { variation: "grid", eyebrow: "Testimonials", title: "Loved by busy teams", testimonials: [priya, marcus, sofia] },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: testimonialsVariations },
  },
} satisfies Meta<typeof Testimonials>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Card grid 3-per-row" }
export const Carousel: Story = { name: "Carousel / slider", args: { variation: "carousel", testimonials: [priya, marcus, sofia, omar] } }
export const Featured: Story = { name: "Single large featured quote", args: { variation: "featured", testimonials: [omar] } }
export const Ratings: Story = { name: "With star ratings", args: { variation: "ratings" } }
export const Masonry: Story = { name: "Masonry wall", args: { variation: "masonry", testimonials: [priya, omar, omar, marcus, sofia, priya] } }
export const Video: Story = { name: "Video testimonial (thumbnail + play)", args: { variation: "video" } }
