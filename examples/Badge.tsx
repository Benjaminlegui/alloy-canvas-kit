import type { Meta, StoryObj } from "./story"
import { Badge, badgeLeadings, badgeTones } from "../src/kit"
import { iconNames } from "../src/kit"

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: { children: "Badge", tone: "neutral", leading: "none", icon: "check" },
  argTypes: {
    tone: { options: badgeTones },
    leading: { options: badgeLeadings },
    icon: { options: iconNames },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllTones: Story = {
  render: (args) => (
    <div className="flex flex-col gap-12">
      {badgeLeadings.map((leading) => (
        <div className="flex flex-wrap gap-12" key={leading}>
          {badgeTones.map((tone) => (
            <Badge icon={args.icon} key={tone} leading={leading} tone={tone}>
              {tone}
            </Badge>
          ))}
        </div>
      ))}
    </div>
  ),
}
