import type { Meta, StoryObj } from "./story"
import { DropdownMenu, dropdownAligns, type MenuEntry } from "../src/kit"
import { buttonSizes, buttonVariants } from "../src/kit"

const items: MenuEntry[] = [
  { id: "profile", label: "Profile", icon: "person" },
  { id: "settings", label: "Settings", icon: "settings" },
  { id: "notifications", label: "Notifications", icon: "notifications", selected: true },
  { id: "share", label: "Share", icon: "share", disabled: true },
  { type: "divider", id: "divider" },
  { id: "delete", label: "Delete", icon: "delete", tone: "destructive" },
]

const meta = {
  title: "Components/DropdownMenu",
  component: DropdownMenu,
  args: { label: "Account", items, align: "start", triggerVariant: "secondary", triggerSize: "medium" },
  argTypes: {
    align: { options: dropdownAligns },
    triggerVariant: { options: buttonVariants },
    triggerSize: { options: buttonSizes },
    items: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="flex min-h-80 w-full justify-center pb-120">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof DropdownMenu>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllAligns: Story = {
  render: (args) => (
    <div className="flex w-full justify-between gap-24">
      {dropdownAligns.map((align) => (
        <DropdownMenu align={align} items={args.items} key={align} label={`Align ${align}`} />
      ))}
    </div>
  ),
}

export const ActionsOnly: Story = {
  args: {
    label: "Actions",
    items: [
      { id: "rename", label: "Rename" },
      { id: "move", label: "Move", disabled: true },
      { id: "archive", label: "Archive" },
    ],
  },
}
