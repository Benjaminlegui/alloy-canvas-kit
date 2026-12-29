import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { SearchResults, searchResultsVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Search Results",
  component: SearchResults,
  args: {
    variation: "list",
    action: "/search",
    query: "automation",
    total: 24,
    page: 1,
    totalPages: 10,
    getPageHref: (page: number) => `/search?q=automation&page=${page}`,
    results: [
      {
        title: "Getting started with automations",
        href: "#getting-started",
        breadcrumb: "Docs / Automations",
        description: "Create your first rule in five minutes.",
        category: "Docs",
        facets: { type: "docs", updated: ["week", "month", "year"] },
      },
      {
        title: "Five automations every team should turn on",
        href: "#five-automations",
        breadcrumb: "Blog / Product",
        description: "Hand-offs, reminders and status updates.",
        category: "Blog",
        facets: { type: "blog", updated: ["month", "year"] },
      },
      {
        title: "Automation limits by plan",
        href: "#limits",
        breadcrumb: "Help / Billing",
        description: "How many rules and runs each plan includes.",
        category: "Help",
        facets: { type: "help", updated: ["year"] },
      },
    ],
    facets: [
      {
        name: "type",
        label: "Content type",
        options: [
          { value: "docs", label: "Docs" },
          { value: "blog", label: "Blog" },
          { value: "help", label: "Help" },
        ],
      },
      {
        name: "updated",
        label: "Updated",
        type: "select",
        options: [
          { value: "week", label: "Past week" },
          { value: "month", label: "Past month" },
          { value: "year", label: "Past year" },
        ],
      },
    ],
    related: {
      title: "Related searches",
      items: [
        { label: "workflows", href: "/search?q=workflows" },
        { label: "rules", href: "/search?q=rules" },
        { label: "integrations", href: "/search?q=integrations" },
      ],
    },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: searchResultsVariations },
    getPageHref: { control: false },
  },
} satisfies Meta<typeof SearchResults>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard results list" }
export const Facets: Story = { name: "With facet / filter sidebar", args: { variation: "facets" } }
export const Grouped: Story = { name: "Category-grouped results", args: { variation: "grouped" } }
export const Suggested: Story = { name: "With suggested / related content", args: { variation: "suggested", totalPages: 1 } }
