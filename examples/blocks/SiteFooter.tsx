import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { SiteFooter, siteFooterVariations } from "../../src/kit/layout"
import { siteFooter } from "../site"

// The site's footer content, with the Figma brand name.
const { legalName: _legalName, ...footer } = siteFooter

const meta = {
  title: "Modules/Footer",
  component: SiteFooter,
  args: { ...footer, brandName: "Acme", copyright: "© 2026 Acme, Inc." },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: siteFooterVariations },
  },
} satisfies Meta<typeof SiteFooter>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard multi-column" }

export const Minimal: Story = { name: "Minimal 2-row", args: { variation: "minimal" } }

export const Newsletter: Story = {
  name: "With newsletter signup embedded",
  args: {
    variation: "newsletter",
    newsletter: {
      title: "Get product updates",
      description: "One email a month.",
      fieldLabel: "Work email",
      placeholder: "you@company.com",
      submitLabel: "Subscribe",
      action: "/newsletter",
    },
  },
}

export const Dark: Story = { name: "Dark / inverted background", args: { surface: "inverse" } }
