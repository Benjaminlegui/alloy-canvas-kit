import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Cards, type CardsItem, cardsVariations } from "../../src/kit/blocks"

const footer = [
  { label: "Lorem", href: "#" },
  { label: "Lorem", href: "#" },
]

const plan: CardsItem = {
  eyebrow: "Plan",
  title: "Projects",
  description: "Plan work with lists, boards and timelines.",
  image: { alt: "Project board with lists and a timeline" },
}
const write: CardsItem = {
  eyebrow: "Write",
  title: "Docs",
  description: "Write specs next to the work they describe.",
  image: { alt: "A spec document open beside its tasks" },
}
const align: CardsItem = {
  eyebrow: "Align",
  title: "Goals",
  description: "Connect daily tasks to company objectives.",
  image: { alt: "Company goals linked to team tasks" },
}
const focus: CardsItem = {
  eyebrow: "Focus",
  title: "Inbox",
  description: "One place for every update.",
  image: { alt: "Inbox with grouped updates" },
}
const automate: CardsItem = {
  eyebrow: "Automate",
  title: "Automations",
  description: "Rules that move work forward.",
  image: { alt: "An automation rule builder" },
}
const measure: CardsItem = {
  eyebrow: "Measure",
  title: "Reports",
  description: "See progress without asking.",
  image: { alt: "A progress report chart" },
}

const withFooter = (item: CardsItem): CardsItem => ({ ...item, actions: footer })
const withLink = (item: CardsItem): CardsItem => ({ ...item, actions: [{ label: "Learn more", href: "#" }] })
const asLink = (item: CardsItem, category: string): CardsItem => ({ ...item, href: "#", category })

const meta = {
  title: "Modules/Cards",
  component: Cards,
  args: {
    variation: "three-column",
    eyebrow: "Features",
    title: "Everything your team needs",
    items: [plan, write, align].map(withFooter),
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: cardsVariations },
  },
} satisfies Meta<typeof Cards>

export default meta
type Story = StoryObj<typeof meta>

export const ThreeColumn: Story = { name: "3-column manual grid" }

export const Dynamic: Story = {
  name: "Dynamic CMS-driven grid",
  args: {
    variation: "dynamic",
    filtersLabel: "Category",
    filters: [
      { label: "Overview" },
      { label: "Features", category: "features" },
      { label: "Pricing", category: "pricing" },
      { label: "Reviews", category: "reviews", disabled: true },
    ],
    pageSize: 6,
    items: [
      asLink(plan, "features"),
      asLink(write, "features"),
      asLink(align, "pricing"),
      asLink(focus, "features"),
      asLink(automate, "pricing"),
      asLink(measure, "pricing"),
      asLink({ eyebrow: "Share", title: "Portals", description: "Give clients a view of their work.", image: { alt: "A client portal" } }, "features"),
      asLink({ eyebrow: "Track", title: "Time", description: "Log hours against every task.", image: { alt: "A timesheet" } }, "pricing"),
    ],
  },
}

export const Horizontal: Story = {
  name: "Horizontal card layout",
  args: { variation: "horizontal", items: [plan, write, align].map(withLink) },
}

export const Featured: Story = {
  name: "Featured hero card + grid",
  args: { variation: "featured", items: [withLink(plan), ...[write, align, focus].map(withFooter)] },
}

export const FourColumn: Story = {
  name: "4-column grid",
  args: { variation: "four-column", items: [plan, write, align, focus].map(withFooter) },
}

export const Subtle: Story = { name: "On subtle surface", args: { surface: "subtle" } }
