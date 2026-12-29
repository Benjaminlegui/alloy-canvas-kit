import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { ModalOverlay, modalOverlayVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Modal / Overlay",
  component: ModalOverlay,
  args: {
    variation: "dialog",
    triggerLabel: "Open dialog",
    dialogTitle: "Modal title",
    dialogBody: "Use a modal for a short, focused task that needs a decision before the person continues.",
    confirmLabel: "Lorem",
    cancelLabel: "Lorem",
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: modalOverlayVariations },
    onConfirm: { control: false },
    onSubmit: { control: false },
    fields: { control: false },
  },
} satisfies Meta<typeof ModalOverlay>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard centered dialog" }
export const FullScreen: Story = { name: "Full-screen overlay", args: { variation: "full-screen", triggerLabel: "Open full-screen overlay" } }
export const Drawer: Story = {
  name: "Slide-in drawer (right side)",
  args: {
    variation: "drawer",
    triggerLabel: "Filters",
    dialogTitle: "Filters",
    dialogBody: undefined,
    confirmLabel: "Apply filters",
    action: "#roles",
    fields: [
      {
        name: "department",
        label: "Department",
        placeholder: "Select an option",
        options: [
          { value: "design", label: "Design" },
          { value: "engineering", label: "Engineering" },
          { value: "customers", label: "Customers" },
        ],
      },
      {
        name: "location",
        label: "Location",
        placeholder: "Select an option",
        options: [
          { value: "remote", label: "Remote" },
          { value: "denver", label: "Denver, CO" },
        ],
      },
    ],
  },
}
export const Video: Story = {
  name: "Video lightbox",
  args: { variation: "video", triggerLabel: "Watch the video", dialogTitle: "Product tour", dialogBody: undefined },
}
export const Confirmation: Story = {
  name: "Confirmation / alert dialog",
  args: { variation: "confirmation", triggerLabel: "Delete project" },
}
