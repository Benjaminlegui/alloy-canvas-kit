import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { type BlogPost, BlogNewsArchive, blogNewsArchiveVariations } from "../../src/kit/blocks"

const image = (alt: string) => ({ alt })

const shipping: BlogPost = {
  title: "Shipping faster with smaller batches",
  href: "#shipping-faster",
  excerpt: "Why we moved to weekly releases.",
  category: "Engineering",
  date: "May 12, 2026",
  dateTime: "2026-05-12",
  tags: ["Releases"],
  image: image("Release board with small batches of work"),
}
const quarter: BlogPost = {
  title: "A calmer way to plan a quarter",
  href: "#plan-a-quarter",
  excerpt: "Our template for goals that survive contact with reality.",
  category: "Product",
  date: "Apr 28, 2026",
  dateTime: "2026-04-28",
  tags: ["Planning"],
  image: image("Quarterly planning template"),
}
const seriesB: BlogPost = {
  title: "Acme raises Series B",
  href: "#series-b",
  excerpt: "What the funding means for customers.",
  category: "Company",
  date: "Apr 3, 2026",
  dateTime: "2026-04-03",
  image: image("The Acme team at the office"),
}
const inbox: BlogPost = {
  title: "Designing the new inbox",
  href: "#new-inbox",
  excerpt: "How we cut notification noise in half.",
  category: "Design",
  date: "Mar 19, 2026",
  dateTime: "2026-03-19",
  tags: ["Planning", "Releases"],
  image: image("The redesigned inbox"),
}
const textOnly = ({ image: _image, ...post }: BlogPost): BlogPost => post

const meta = {
  title: "Modules/Blog / News Archive",
  component: BlogNewsArchive,
  args: {
    eyebrow: "Blog",
    title: "Latest from the team",
    posts: [shipping, quarter, seriesB],
    pagination: { page: 1, total: 10 },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: blogNewsArchiveVariations },
  },
} satisfies Meta<typeof BlogNewsArchive>

export default meta
type Story = StoryObj<typeof meta>

export const CardGrid: Story = { name: "Card grid 3-per-row" }

export const List: Story = {
  name: "List view (title + date + excerpt)",
  args: { variation: "list", posts: [shipping, quarter, seriesB, inbox] },
}

export const Featured: Story = {
  name: "Featured post + supporting grid",
  args: { variation: "featured", posts: [shipping, quarter, seriesB, inbox] },
}

export const Sidebar: Story = {
  name: "With sidebar (categories / recent / tags)",
  args: {
    variation: "sidebar",
    posts: [shipping, quarter, seriesB],
    categories: ["Engineering", "Product", "Company", "Design"],
    tags: ["Planning", "Releases"],
  },
}

// CSS columns fill top to bottom, so the posts are in column order.
export const Masonry: Story = {
  name: "Masonry editorial grid",
  args: {
    variation: "masonry",
    posts: [
      shipping,
      textOnly({ ...inbox, href: "#new-inbox-notes" }),
      textOnly(quarter),
      seriesB,
      inbox,
      textOnly({ ...shipping, href: "#shipping-faster-notes" }),
    ],
  },
}
