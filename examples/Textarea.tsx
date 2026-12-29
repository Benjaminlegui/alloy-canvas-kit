import type { Meta, StoryObj } from "./story"
import { Textarea } from "../src/kit"

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  args: {
    label: "Label",
    placeholder: "Placeholder",
    hint: "Helper text",
    showCount: true,
    maxLength: 200,
    disabled: false,
    hideLabel: false,
  },
  argTypes: {
    error: { control: "text" },
    maxLength: { control: "number" },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllStates: Story = {
  render: (args) => (
    <div className="grid gap-24 md:grid-cols-3">
      <Textarea {...args} label="Default" />
      <Textarea {...args} defaultValue="Longer text the person has typed into the field." label="Filled" />
      <Textarea {...args} defaultValue="Longer text the person has typed into the field." error="Error message" label="Error" />
      <Textarea {...args} disabled label="Disabled" />
    </div>
  ),
  decorators: [(Story) => <Story />],
}

export const WithError: Story = {
  args: { error: "Tell us a little about the project." },
}
