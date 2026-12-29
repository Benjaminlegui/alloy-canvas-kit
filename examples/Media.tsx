import type { Meta, StoryObj } from "./story"
import { Media, mediaRatios, mediaTones } from "../src/kit"
import { Section } from "../src/kit"

const meta = {
  title: "Components/Media",
  component: Media,
  args: { image: { alt: "Team planning board" }, ratio: "16/9", rounded: true, tone: "subtle" },
  argTypes: {
    ratio: { options: mediaRatios },
    tone: { options: mediaTones },
    image: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Media>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

// Pressed is for media on a subtle tile (Bento Grid "With media per tile"), where the subtle fill would vanish.
export const AllTones: Story = {
  render: (args) => (
    <div className="flex flex-col gap-24">
      {mediaTones.map((tone) => (
        <div className="flex flex-col gap-8 rounded-lg bg-bg-subtle p-24" key={tone}>
          <span className="type-label-m text-text-primary">tone="{tone}" on a subtle tile</span>
          <Media image={args.image} ratio="2/1" tone={tone} />
        </div>
      ))}
    </div>
  ),
}

export const PressedOnInverse: Story = {
  render: (args) => (
    <Section surface="inverse">
      <Media image={args.image} ratio="2/1" tone="pressed" />
    </Section>
  ),
  decorators: [(Story) => <Story />],
}
