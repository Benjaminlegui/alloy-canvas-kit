import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Portfolio, type PortfolioProject, portfolioVariations } from "../../src/kit/blocks"

const projects: PortfolioProject[] = [
  { title: "Northwind rebrand", category: "Branding", href: "#northwind", image: { alt: "Northwind brand identity on packaging" } },
  { title: "Fielder mobile app", category: "Product", href: "#fielder", image: { alt: "Fielder app screens on a phone" } },
  { title: "Lumen dashboard", category: "Data", href: "#lumen", image: { alt: "Lumen analytics dashboard" } },
  { title: "Arc design system", category: "Systems", href: "#arc", image: { alt: "Arc design system components" } },
  { title: "Orbit launch site", category: "Web", href: "#orbit", image: { alt: "Orbit launch site home page" } },
  { title: "Tally onboarding", category: "Product", href: "#tally", image: { alt: "Tally onboarding flow" } },
]

// Masonry image heights in the Figma frame: 360, 220 | 220, 360 | 300, 280.
const masonryRatios = ["1/1", "16/9", "16/9", "1/1", "4/3", "4/3"] as const

const outcomeStats = [
  { value: "+38%", label: "Conversion" },
  { value: "6 wks", label: "Delivery" },
]

const meta = {
  title: "Modules/Portfolio",
  component: Portfolio,
  args: {
    eyebrow: "Work",
    title: "Selected projects",
    projects,
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: portfolioVariations },
  },
} satisfies Meta<typeof Portfolio>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Project grid (thumbnail + title)" }

export const Filtered: Story = { name: "Filtered grid with category pills", args: { variation: "filtered" } }

export const Masonry: Story = {
  name: "Masonry layout",
  args: { variation: "masonry", projects: projects.map((project, i) => ({ ...project, ratio: masonryRatios[i] })) },
}

export const CaseStudy: Story = {
  name: "Case study cards with outcome stats",
  args: { variation: "case-study", projects: projects.slice(0, 3).map((project) => ({ ...project, stats: outcomeStats })) },
}

export const Featured: Story = {
  name: "Featured hero project + grid below",
  args: { variation: "featured", projects: projects.slice(0, 4) },
}
