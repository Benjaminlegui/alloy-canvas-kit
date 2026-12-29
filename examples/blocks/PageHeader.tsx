import { buttonVariants, surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { PageHeader, pageHeaderVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Page Header",
  component: PageHeader,
  args: {
    title: "Integrations",
    description: "Connect Acme to the tools your team already uses.",
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: pageHeaderVariations },
    "primaryAction.variant": { options: buttonVariants },
  },
} satisfies Meta<typeof PageHeader>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Title + subtitle" }

export const Breadcrumbs: Story = {
  name: "With breadcrumbs above title",
  args: {
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Product", href: "/product" },
      { label: "Integrations" },
    ],
  },
}

export const WithAction: Story = {
  name: "With CTA button",
  args: { primaryAction: { label: "Request an integration", href: "/integrations/request" } },
}

export const Centered: Story = { name: "Centered alignment", args: { variation: "centered" } }
