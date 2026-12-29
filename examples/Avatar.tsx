import type { Meta, StoryObj } from "./story"
import { Avatar, AvatarGroup, avatarSizes } from "../src/kit"

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: { name: "Jane Doe", size: "medium" },
  argTypes: {
    size: { options: avatarSizes },
    src: { control: "text" },
    status: { control: "text" },
    initials: { control: "text" },
    type: { options: ["image", "initials", "icon"] },
  },
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const WithStatus: Story = {
  args: { status: "Online", size: "large" },
}

// Rows: Image (a src that never loads shows the placeholder), Initials, Icon (no name).
export const AllTypes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-24">
      {avatarSizes.map((size) => (
        <div className="flex items-center gap-24" key={size}>
          <Avatar name={args.name} size={size} src="data:," status={args.status} />
          <Avatar initials="AB" name={args.name} size={size} status={args.status} />
          <Avatar name="" size={size} status={args.status} />
        </div>
      ))}
    </div>
  ),
}

// type="image" without a src: Figma's Type=Image placeholder, for a photo still to come, instead of initials.
export const ImagePlaceholder: Story = {
  render: (args) => (
    <div className="flex items-center gap-24">
      {avatarSizes.map((size) => (
        <Avatar key={size} name={args.name} size={size} type="image" />
      ))}
    </div>
  ),
}

export const Group: Story = {
  render: (args) => (
    <AvatarGroup
      max={3}
      people={[
        { name: "Jane Doe" },
        { name: "Marco Rossi", src: "data:," },
        { name: "" },
        { name: "Sam Lee" },
        { name: "Tom Hart" },
        { name: "Uma Roy" },
      ]}
      size={args.size}
    />
  ),
}
