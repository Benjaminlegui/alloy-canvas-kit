import type { Meta, StoryObj } from "./story"
import { Icon, iconNames, iconSizes } from "../src/kit"

const meta = {
  title: "Components/Icon",
  component: Icon,
  args: { name: "search", size: 24 },
  argTypes: {
    name: { options: iconNames },
    size: { options: iconSizes },
    title: { control: "text" },
  },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllIcons: Story = {
  argTypes: { name: { control: false } },
  render: (args) => (
    <ul className="grid grid-cols-4 gap-16 sm:grid-cols-6">
      {iconNames.map((name) => (
        <li className="flex flex-col items-center gap-8 text-text-primary" key={name}>
          <Icon name={name} size={args.size} />
          <span className="type-caption text-text-secondary">{name}</span>
        </li>
      ))}
    </ul>
  ),
}

export const AllSizes: Story = {
  argTypes: { size: { control: false } },
  render: (args) => (
    <div className="flex items-end gap-16 text-text-primary">
      {iconSizes.map((size) => (
        <div className="flex flex-col items-center gap-8" key={size}>
          <Icon name={args.name} size={size} />
          <span className="type-caption text-text-secondary">{size}</span>
        </div>
      ))}
    </div>
  ),
}

export const WithAccessibleName: Story = {
  args: { name: "info", title: "More information" },
}
