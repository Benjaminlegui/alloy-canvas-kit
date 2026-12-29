import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Faq, type FaqItem, faqVariations } from "../../src/kit/blocks"

const answer = "Answer or supporting content. Keep it short and scannable, and link out for long explanations."

const items: FaqItem[] = [
  { id: "included", question: "What is included in every plan?", answer, category: "overview" },
  { id: "change", question: "Can I change plans later?", answer, category: "overview" },
  { id: "onboarding", question: "Do you offer onboarding?", answer, category: "overview" },
  { id: "data", question: "How is my data protected?", answer, category: "overview" },
]

const moreItems: FaqItem[] = [
  { id: "integrations", question: "Which integrations are supported?", answer, category: "features" },
  { id: "trial", question: "Is there a free trial?", answer, category: "pricing" },
]

const meta = {
  title: "Modules/FAQ",
  component: Faq,
  args: {
    variation: "single",
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    items,
    supportText: "Still have questions?",
    supportAction: { label: "Contact support", href: "/support" },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: faqVariations },
    items: { control: false },
    categories: { control: false },
    structuredData: { control: "boolean" },
  },
} satisfies Meta<typeof Faq>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Single column accordion", args: { structuredData: true } }

export const TwoColumn: Story = {
  name: "Two column layout",
  args: { variation: "two-column", items: [...items.slice(0, 3), items[3], ...moreItems] },
}

export const Search: Story = { name: "With search / keyword filter", args: { variation: "search" } }

export const CategoryTabs: Story = {
  name: "With category tabs",
  args: {
    variation: "tabs",
    items: [...items, ...moreItems],
    categories: [
      { id: "overview", label: "Overview" },
      { id: "features", label: "Features" },
      { id: "pricing", label: "Pricing" },
      { id: "reviews", label: "Reviews", disabled: true },
    ],
  },
}
