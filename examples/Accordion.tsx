import type { Meta, StoryObj } from "./story"
import { Accordion, accordionStyles, accordionTypes } from "../src/kit"

const items = [
  { id: "start", title: "How do engagements start?", content: "With a short discovery call and a written scope." },
  { id: "timeline", title: "What does a typical timeline look like?", content: "Most projects run eight to twelve weeks." },
  { id: "owner", title: "Who owns the work?", content: "You do, from the first commit." },
]

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  args: { items, style: "bordered", type: "single", defaultOpen: ["start"] },
  argTypes: {
    style: { options: accordionStyles },
    type: { options: accordionTypes },
    headingAs: { options: ["h2", "h3", "h4"] },
    items: { control: false },
    defaultOpen: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllStyles: Story = {
  render: (args) => (
    <div className="flex flex-col gap-40">
      {accordionStyles.map((style) => (
        <Accordion defaultOpen={["start"]} items={args.items} key={style} style={style} type={args.type} />
      ))}
    </div>
  ),
}

export const Multiple: Story = {
  args: { type: "multiple", defaultOpen: ["start", "owner"] },
}

export const IconLedWithCustomIcons: Story = {
  args: { style: "icon-led", items: items.map((item) => ({ ...item, icon: "info" as const })) },
}
