import { buttonVariants } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Hero } from "../../src/kit/blocks"
import { SiteHeader, siteHeaderVariations } from "../../src/kit/layout"
import { siteNav } from "../site"

const meta = {
  title: "Modules/Header / Navigation",
  component: SiteHeader,
  args: { brandName: "Acme", ...siteNav },
  argTypes: {
    variation: { options: siteHeaderVariations },
    "primaryAction.variant": { options: buttonVariants },
    "secondaryAction.variant": { options: buttonVariants },
  },
} satisfies Meta<typeof SiteHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard (logo + links + CTA)" }

export const Sticky: Story = {
  name: "Sticky with scroll-aware background",
  args: { variation: "sticky" },
  // Page length to scroll: the bar turns raised, with a border and shadow, once the page leaves the top.
  decorators: [
    (Story) => (
      <div>
        <Story />
        <div aria-hidden="true" className="h-screen bg-bg-subtle" />
        <div aria-hidden="true" className="h-screen" />
      </div>
    ),
  ],
}

export const MegaMenu: Story = { name: "Mega menu with sub-nav panels", args: { defaultMenu: "Product", defaultOpen: true } }

export const Transparent: Story = {
  name: "Transparent / overlay (for hero pages)",
  args: { variation: "transparent" },
  decorators: [
    (Story) => (
      // The first block leaves room for the bar (72px) above its own padding.
      <div className="relative surface-inverse pt-72" data-tone="dark">
        <Story />
        <Hero
          description="One or two lines of supporting copy that explain the point."
          headingLevel="h1"
          surface="inverse"
          title="Headline over media"
          variation="compact"
        />
      </div>
    ),
  ],
}

export const MobileOpen: Story = {
  name: "Mobile / hamburger (shown open)",
  args: {
    defaultOpen: true,
    items: [
      { label: "Product", href: "/product" },
      { label: "Solutions", href: "/solutions" },
      { label: "Pricing", href: "/pricing" },
      { label: "Resources", href: "/resources" },
    ],
  },
}
