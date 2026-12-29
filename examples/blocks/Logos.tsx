import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Logos, logosVariations } from "../../src/kit/blocks"

const companies = ["Northwind", "Fielder", "Lumen", "Arc", "Tally", "Orbit", "Meridian", "Copperline", "Halcyon", "Junction", "Pinewood", "Waypoint"]
const logos = (count: number) => companies.slice(0, count).map((name) => ({ name }))

const meta = {
  title: "Modules/Logos",
  component: Logos,
  args: { variation: "grid", label: "Trusted by teams at", logos: logos(12) },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: logosVariations },
  },
} satisfies Meta<typeof Logos>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Static grid of logo placeholders" }
export const Marquee: Story = { name: "Marquee / infinite scroll", args: { variation: "marquee", logos: logos(8) } }
export const Names: Story = { name: "With company names below", args: { variation: "names", logos: logos(6) } }
export const Slider: Story = { name: "Standard slider", args: { variation: "slider", logos: logos(10) } }
export const AsSeenIn: Story = { name: "With “As seen in” context", args: { label: "As seen in", logos: logos(6) } }
