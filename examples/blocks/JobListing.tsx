import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { JobListing, jobListingVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Job Listing",
  component: JobListing,
  args: {
    variation: "list",
    eyebrow: "Careers",
    title: "Open roles",
    action: "#apply",
    jobs: [
      {
        id: "senior-product-designer",
        title: "Senior Product Designer",
        department: "Design",
        location: "Remote, US",
        description: "Own the end-to-end design of core workflows, from research to shipped UI, with a team of four.",
        href: "#senior-product-designer",
      },
      {
        id: "staff-frontend-engineer",
        title: "Staff Frontend Engineer",
        department: "Engineering",
        location: "Denver, CO",
        description: "Lead the frontend architecture of the platform and mentor a team of six engineers.",
        href: "#staff-frontend-engineer",
      },
      {
        id: "customer-success-manager",
        title: "Customer Success Manager",
        department: "Customers",
        location: "Remote, EU",
        description: "Guide a portfolio of enterprise customers from onboarding to renewal.",
        href: "#customer-success-manager",
      },
      {
        id: "data-analyst",
        title: "Data Analyst",
        department: "Data",
        location: "Denver, CO",
        description: "Turn product and revenue data into the reports the leadership team runs on.",
        href: "#data-analyst",
      },
    ],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: jobListingVariations },
    method: { options: ["post", "get"] },
    onSubmit: { control: false },
  },
} satisfies Meta<typeof JobListing>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard list" }
export const Filters: Story = { name: "With department / location filters", args: { variation: "filters" } }
export const Cards: Story = { name: "Card layout", args: { variation: "cards" } }
export const Expandable: Story = { name: "Expandable row (click for description)", args: { variation: "expandable", defaultOpenIndex: 0 } }
export const Apply: Story = { name: "With inline application form", args: { variation: "apply", defaultOpenIndex: 0 } }
