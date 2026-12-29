import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Map, mapVariations } from "../../src/kit/blocks"

const denver = {
  name: "Denver",
  address: ["1600 Wynkoop Street, Suite 400"],
  directionsHref: "https://maps.google.com/?q=1600+Wynkoop+Street+Denver",
}
const austin = { name: "Austin", address: ["500 W 2nd Street, Floor 9"], directionsHref: "https://maps.google.com/?q=500+W+2nd+Street+Austin" }
const london = { name: "London", address: ["10 Finsbury Square"], directionsHref: "https://maps.google.com/?q=10+Finsbury+Square+London" }
const berlin = { name: "Berlin", address: ["Torstraße 140"], directionsHref: "https://maps.google.com/?q=Torstrasse+140+Berlin" }

const meta = {
  title: "Modules/Map",
  component: Map,
  args: {
    variation: "single",
    locations: [
      {
        name: "Visit our office",
        address: ["1600 Wynkoop Street, Suite 400", "Denver, CO 80202"],
        embedTitle: "Map of our Denver office",
        directionsHref: "https://maps.google.com/?q=1600+Wynkoop+Street+Denver",
      },
    ],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: mapVariations },
  },
} satisfies Meta<typeof Map>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Single location" }
export const List: Story = { name: "With location list sidebar", args: { variation: "list", locations: [denver, austin, london] } }
export const Hero: Story = { name: "Full-width hero map", args: { variation: "hero" } }
export const Grid: Story = {
  name: "Multiple locations grid",
  args: {
    variation: "grid",
    eyebrow: "Offices",
    title: "Find us around the world",
    locations: [denver, austin, london, berlin].map(({ directionsHref: _directions, ...location }) => location),
  },
}
