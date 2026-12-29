import { alertTones, surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { AlertNotification, alertNotificationVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Alert / Notification",
  component: AlertNotification,
  args: {
    variation: "inline",
    tone: "info",
    title: "Scheduled maintenance",
    message: "Acme will be read-only on Sunday from 2am to 3am MT.",
    action: { label: "Lorem", href: "#status" },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: alertNotificationVariations },
    tone: { options: alertTones },
  },
} satisfies Meta<typeof AlertNotification>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Info (blue)" }
export const Success: Story = {
  name: "Success (green)",
  args: { tone: "success", title: "Changes saved", message: "Your workspace settings are up to date." },
}
export const Warning: Story = {
  name: "Warning (yellow)",
  args: { tone: "warning", title: "Your trial ends in 3 days", message: "Add a payment method to keep your automations running." },
}
export const Critical: Story = {
  name: "Error / critical (red)",
  args: { tone: "error", title: "Payment failed", message: "We could not charge your card. Update your billing details." },
}
export const Banner: Story = {
  name: "Dismissible banner",
  args: { variation: "banner", title: undefined, action: { label: "Learn more", href: "#maintenance" } },
}
