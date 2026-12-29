import type { Meta, StoryObj } from "./story"
import { RadioGroup, radioStyles } from "../src/kit"

const options = [
  { value: "monthly", label: "Monthly", description: "Billed every month." },
  { value: "yearly", label: "Yearly", description: "Two months free." },
  { value: "custom", label: "Custom", description: "Talk to sales.", disabled: true },
]

const meta = {
  title: "Components/Radio",
  component: RadioGroup,
  args: { legend: "Billing", name: "billing", style: "plain", options, defaultValue: "monthly" },
  argTypes: {
    style: { options: radioStyles },
    hint: { control: "text" },
    error: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllStyles: Story = {
  render: (args) => (
    <div className="flex flex-col gap-32">
      {radioStyles.map((style) => (
        <div className="flex flex-col gap-24" key={style}>
          <RadioGroup {...args} legend={`${style}`} name={`all-${style}`} style={style} />
          <RadioGroup {...args} error legend={`${style}, error`} name={`all-${style}-error`} style={style} />
        </div>
      ))}
    </div>
  ),
}

export const Card: Story = {
  args: { style: "card" },
}

export const WithError: Story = {
  args: { defaultValue: undefined, error: "Choose how you want to pay." },
}
