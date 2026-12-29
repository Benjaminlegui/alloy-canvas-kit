import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Quote, quoteVariations } from "../../src/kit/blocks"

const dana = {
  quote: "Acme is the first tool our engineers and marketers both open every morning without being asked.",
  name: "Dana Whitfield",
  role: "VP Product",
  company: "Northwind",
}

const meta = {
  title: "Modules/Quote",
  component: Quote,
  args: { variation: "standard", quotes: [dana] },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: quoteVariations },
  },
} satisfies Meta<typeof Quote>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard blockquote with attribution" }
export const Large: Story = { name: "Large display / editorial", args: { variation: "large" } }
export const Photo: Story = { name: "With author photo and role", args: { variation: "photo" } }
export const Brand: Story = { name: "Brand color background", args: { surface: "brand" } }
export const Rotating: Story = {
  name: "Rotating carousel of quotes",
  args: {
    variation: "rotating",
    label: "Customer quotes",
    quotes: [
      dana,
      { quote: "We replaced three tools and nobody missed them.", name: "Priya Nair", role: "COO", company: "Lumen" },
      { quote: "Our launch reviews went from a week of meetings to one shared page.", name: "Marcus Lee", role: "Head of Marketing", company: "Acme" },
    ],
  },
}
