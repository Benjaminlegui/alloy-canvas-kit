import type { Meta, StoryObj } from "./story"
import { Breadcrumb, breadcrumbTypes } from "../src/kit"
import { Section } from "../src/kit"

const items = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Strategy", href: "#strategy" },
  { label: "Research", href: "#research" },
  { label: "Current page" },
]

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  args: { items, type: "default" },
  argTypes: {
    type: { options: breadcrumbTypes },
    items: { control: false },
    expandLabel: { control: false },
  },
} satisfies Meta<typeof Breadcrumb>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllTypes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-24">
      {breadcrumbTypes.map((type) => (
        <Breadcrumb items={args.items} key={type} label={`Breadcrumb ${type}`} type={type} />
      ))}
    </div>
  ),
}

export const OnInverse: Story = {
  render: (args) => (
    <Section surface="inverse">
      <div className="flex flex-col gap-24">
        {breadcrumbTypes.map((type) => (
          <Breadcrumb items={args.items} key={type} label={`Breadcrumb ${type}`} type={type} />
        ))}
      </div>
    </Section>
  ),
}
