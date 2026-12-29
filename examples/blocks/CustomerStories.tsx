import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { type CustomerStory, CustomerStories, customerStoriesVariations } from "../../src/kit/blocks"

const northwind: CustomerStory = {
  title: "How Northwind cut planning time in half",
  category: "SaaS",
  image: { alt: "The Northwind product team at a planning board" },
  href: "#northwind",
  linkLabel: "Read the Northwind story",
}
const fielder: CustomerStory = {
  title: "Fielder runs 200 site visits a week on Acme",
  category: "Operations",
  image: { alt: "A Fielder technician on a site visit" },
  href: "#fielder",
  linkLabel: "Read the Fielder story",
}
const lumen: CustomerStory = {
  title: "Lumen aligned five teams on one roadmap",
  category: "Energy",
  image: { alt: "Lumen team leads reviewing a shared roadmap" },
  href: "#lumen",
  linkLabel: "Read the Lumen story",
}

const embedUrl = "https://www.youtube-nocookie.com/embed/VIDEO_ID"

const meta = {
  title: "Modules/Customer Stories",
  component: CustomerStories,
  args: {
    variation: "card-grid",
    eyebrow: "Customers",
    title: "Stories from the field",
    stories: [northwind, fielder, lumen],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: customerStoriesVariations },
  },
} satisfies Meta<typeof CustomerStories>

export default meta
type Story = StoryObj<typeof meta>

export const CardGrid: Story = { name: "Card grid" }

export const Featured: Story = {
  name: "Featured hero story",
  args: {
    variation: "featured",
    stories: [
      {
        ...northwind,
        description: "One or two lines of supporting copy that explain the point.",
        linkLabel: "Read the story",
      },
      fielder,
      lumen,
    ],
  },
}

export const Stats: Story = {
  name: "With outcome stats overlay",
  args: {
    variation: "stats",
    stories: [
      { ...northwind, stat: { value: "50%", label: "less planning time" } },
      { ...fielder, stat: { value: "200", label: "visits a week" } },
      { ...lumen, stat: { value: "5", label: "teams aligned" } },
    ],
  },
}

export const Video: Story = {
  name: "With embedded video thumbnail",
  args: {
    variation: "video",
    stories: [
      { ...northwind, video: { embedUrl, label: "Play the Northwind video" } },
      { ...fielder, video: { embedUrl, label: "Play the Fielder video" } },
      { ...lumen, video: { embedUrl, label: "Play the Lumen video" } },
    ],
  },
}

export const CaseStudy: Story = {
  name: "Full case study layout",
  args: {
    variation: "case-study",
    eyebrow: undefined,
    title: undefined,
    stories: [
      {
        ...northwind,
        description: "A 40-person product team replaced four tools with Acme and moved to weekly releases.",
        outcomes: [
          { label: "Challenge", text: "Planning took two weeks every quarter." },
          { label: "Solution", text: "One roadmap with automated status roll-ups." },
          { label: "Result", stat: { value: "50%", label: "less planning time" } },
        ],
      },
    ],
  },
}

export const Inverse: Story = { name: "Card grid on inverse", args: { surface: "inverse" } }
