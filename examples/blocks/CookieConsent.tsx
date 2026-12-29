import type { Meta, StoryObj } from "../story"
import { CookieConsent, cookieConsentVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Cookie Consent",
  component: CookieConsent,
  args: {
    title: "We use cookies",
    description: "We use essential cookies to run the site and optional ones to understand how it is used.",
    categories: [
      { id: "essential", label: "Essential", required: true },
      { id: "analytics", label: "Analytics" },
      { id: "marketing", label: "Marketing" },
    ],
    // Stories always ask, whatever an earlier visit stored; each keeps its own key. In the library the bar and dialog
    // draw inside the story frame; on a page (SiteLayout) they are fixed to the screen.
    defaultOpen: true,
  },
  argTypes: {
    variation: { options: cookieConsentVariations },
  },
} satisfies Meta<typeof CookieConsent>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Top bar (slides down)", args: { variation: "top-bar", storageKey: "story-cookie-top" } }

export const BottomBar: Story = { name: "Bottom bar (fixed)", args: { variation: "bottom-bar", storageKey: "story-cookie-bottom" } }

export const Modal: Story = { name: "Center modal dialog", args: { variation: "modal", storageKey: "story-cookie-modal" } }

export const Preferences: Story = {
  name: "With preferences panel",
  args: { variation: "preferences", storageKey: "story-cookie-preferences" },
}

// After a choice: only the revisit button is left, and it reopens the switches.
export const Revisit: Story = {
  name: "Floating revisit button",
  args: { variation: "bottom-bar", storageKey: "story-cookie-revisit", defaultOpen: false },
}
