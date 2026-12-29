import type { Meta, StoryObj } from "./story"
import { Divider, dividerOrientations } from "../src/kit"

const meta = {
  title: "Components/Divider",
  component: Divider,
  args: { orientation: "horizontal", label: "" },
  argTypes: {
    orientation: { options: dividerOrientations },
  },
  decorators: [
    (Story) => (
      <div className="flex h-40 w-full max-w-xs items-center justify-center">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Divider>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllVariants: Story = {
  render: () => (
    <div className="flex w-full items-center gap-24">
      <div className="flex flex-1 flex-col gap-24">
        <Divider />
        <Divider label="or" />
      </div>
      <Divider orientation="vertical" />
    </div>
  ),
}
