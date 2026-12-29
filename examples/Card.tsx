import type { Meta, StoryObj } from "./story"
import { Button } from "../src/kit"
import { Card } from "../src/kit"
import { Icon } from "../src/kit"

const placeholder = <Icon name="image" size={24} />

const footer = (
  <>
    <Button size="small" variant="secondary">
      Lorem
    </Button>
    <Button size="small" variant="ghost">
      Lorem
    </Button>
  </>
)

const meta = {
  title: "Components/Card",
  component: Card,
  args: {
    eyebrow: "Overline",
    title: "Card title",
    description: "Short supporting copy that explains the card in one or two lines.",
    media: placeholder,
    footer,
  },
  argTypes: {
    titleAs: { options: ["h2", "h3", "h4"] },
    href: { control: "text" },
    media: { control: false },
    footer: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

// Static with its own actions; Interactive is one link, so it has no footer.
export const AllTypes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-24">
      <Card description={args.description} eyebrow={args.eyebrow} footer={footer} media={placeholder} title={args.title} />
      <Card description={args.description} eyebrow={args.eyebrow} href="#card" media={placeholder} title={args.title} />
    </div>
  ),
}

export const TextOnly: Story = {
  args: { media: undefined, eyebrow: undefined, footer: undefined },
}
