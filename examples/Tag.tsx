import type { Meta, StoryObj } from "./story"
import { Tag, tagVariants } from "../src/kit"

const meta = {
  title: "Components/Tag",
  component: Tag,
  args: { label: "Tag", variant: "default" },
  argTypes: {
    variant: { options: tagVariants },
    onRemove: { control: false },
  },
} satisfies Meta<typeof Tag>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Removable: Story = {
  args: { label: "Design", onRemove: () => undefined },
}

// A link tag (related searches, tag archives). It can't also be removable.
export const AsLink: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8">
      {tagVariants.map((variant) => (
        <Tag href="#tag" key={variant} label={`${variant} link`} variant={variant} />
      ))}
    </div>
  ),
}

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-12">
      {tagVariants.map((variant) => (
        <Tag key={variant} label={variant} variant={variant} />
      ))}
      <Tag label={`${args.label} removable`} onRemove={() => undefined} />
    </div>
  ),
}
