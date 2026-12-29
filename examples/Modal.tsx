import { useState } from "react"

import type { Meta, StoryObj } from "./story"
import { Button } from "../src/kit"
import { Input } from "../src/kit"
import { Modal, type ModalProps, modalSizes, modalTitleLayouts, modalTones, modalVariants } from "../src/kit"

// A modal never opens on its own: the story renders the button that opens it.
function WithTrigger({ trigger = "Open dialog", ...props }: Omit<ModalProps, "open" | "onClose" | "onConfirm"> & { trigger?: string }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <>
      <Button onClick={() => setOpen(true)} variant="secondary">
        {trigger}
      </Button>
      <Modal {...props} onClose={close} onConfirm={close} open={open} />
    </>
  )
}

const meta = {
  title: "Components/Modal",
  component: Modal,
  args: {
    open: false,
    onClose: () => {},
    title: "Modal title",
    size: "small",
    variant: "default",
    titleLayout: "inline",
    tone: "default",
    inset: true,
    showClose: true,
    confirmLabel: "Save changes",
    cancelLabel: "Cancel",
    children: "Use a modal for a short, focused task that needs a decision before the person continues.",
  },
  argTypes: {
    size: { options: modalSizes },
    variant: { options: modalVariants },
    titleLayout: { options: modalTitleLayouts },
    tone: { options: modalTones },
    headingSize: { options: ["h3", "h4", "h5", "h6"] },
    children: { control: "textarea" },
    open: { control: false },
    onClose: { control: false },
    onConfirm: { control: false },
    footer: { control: false },
  },
  render: ({ open: _open, onClose: _onClose, onConfirm: _onConfirm, ...args }) => <WithTrigger {...args} />,
} satisfies Meta<typeof Modal>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-12">
      {modalVariants.flatMap((variant) =>
        modalSizes.map((size) => (
          <WithTrigger
            confirmLabel={variant === "destructive" ? "Delete project" : "Save changes"}
            key={`${variant}-${size}`}
            size={size}
            title={variant === "destructive" ? "Delete this project?" : args.title}
            trigger={`${variant} ${size}`}
            variant={variant}
          >
            {args.children}
          </WithTrigger>
        )),
      )}
    </div>
  ),
}

// Newsletter popup: the close button alone on top, a centered H3 title.
export const StackedTitle: Story = {
  args: { titleLayout: "stacked", size: "medium", title: "Get product updates" },
  render: ({ open: _open, onClose: _onClose, onConfirm: _onConfirm, ...args }) => (
    <WithTrigger {...args} trigger="Open newsletter popup">
      <p className="text-center">One email a month. No spam, unsubscribe any time.</p>
      <Input label="Work email" placeholder="you@company.com" type="email" />
    </WithTrigger>
  ),
}

// Cookie consent: no close button, a small title, the footer is the only way out (Escape still closes).
export const WithoutCloseButton: Story = {
  args: {
    showClose: false,
    headingSize: "h6",
    size: "medium",
    title: "We use cookies",
    children: "Some keep the site working, others help us improve it. Choose which ones we may use.",
  },
}

// Right-side drawer, full height. Footer buttons fill its width.
export const Drawer: Story = {
  args: {
    size: "drawer",
    title: "Filters",
    footer: (
      <Button className="w-full" size="large">
        Apply filters
      </Button>
    ),
    children: "Drawer content.",
  },
}

// Full screen keeps the page margin around it; inset={false} puts it edge to edge.
export const FullScreen: Story = {
  args: { size: "full-screen" },
  render: ({ open: _open, onClose: _onClose, onConfirm: _onConfirm, ...args }) => (
    <div className="flex flex-wrap gap-12">
      <WithTrigger {...args} trigger="Full screen (inset)" />
      <WithTrigger {...args} inset={false} trigger="Full screen (edge to edge)" />
    </div>
  ),
}

// Dark surface with only the close button; the title names the dialog for screen readers.
export const InverseHiddenTitle: Story = {
  args: { size: "full-screen", inset: false, tone: "inverse", titleLayout: "hidden", title: "Product tour video", children: "Video player." },
}

export const Destructive: Story = {
  args: {
    variant: "destructive",
    title: "Delete this project?",
    confirmLabel: "Delete project",
    children: "The project and its pages are deleted. This can't be undone.",
  },
}
