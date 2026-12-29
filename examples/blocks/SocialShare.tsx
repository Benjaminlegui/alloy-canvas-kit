import type { ComponentType } from "react"
import type { Meta, StoryObj } from "../story"
import { SocialShare, socialShareVariations } from "../../src/kit/blocks"

const pageUrl = "https://www.example.com/blog/article"

// The share row sits at the end of an article, inside the page's margins.
const inArticle = (Story: ComponentType) => (
  <div className="px-layout-margin py-24 md:py-40">
    <div className="mx-auto max-w-content">
      <Story />
    </div>
  </div>
)

const meta = {
  title: "Modules/Social Share",
  component: SocialShare,
  args: {
    title: "Share this page",
    targets: [
      { label: "Share", href: `https://www.example.com/share?url=${encodeURIComponent(pageUrl)}`, icon: "share", count: 128 },
      { label: "Share by email", href: `mailto:?subject=Article&body=${encodeURIComponent(pageUrl)}`, icon: "mail", count: 46 },
      { label: "Open the link", href: pageUrl, icon: "link", count: 312 },
    ],
  },
  argTypes: {
    variation: { options: socialShareVariations },
  },
} satisfies Meta<typeof SocialShare>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: "Inline end-of-post buttons",
  args: { copyLink: { label: "Copy link", copiedLabel: "Link copied" } },
  decorators: [inArticle],
}

export const Floating: Story = {
  name: "Floating sidebar",
  args: { variation: "floating" },
  decorators: [
    (Story) => (
      <div className="px-layout-margin py-layout-section-padding">
        <div className="mx-auto flex max-w-content flex-col gap-32 md:flex-row">
          <Story />
          <article className="flex flex-1 flex-col gap-16">
            <h2 className="type-h3">Article title</h2>
            <p className="type-body-m text-text-secondary">
              Acme brings projects, docs and goals together so your team spends less time coordinating and more time
              building.
            </p>
            <p className="type-body-m text-text-secondary">
              Acme brings projects, docs and goals together so your team spends less time coordinating and more time
              building.
            </p>
          </article>
        </div>
      </div>
    ),
  ],
}

export const Counts: Story = { name: "With share count display", args: { variation: "counts" }, decorators: [inArticle] }
