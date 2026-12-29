import type { Meta, StoryObj } from "./story"
import { Select } from "../src/kit"

const options = [
  { value: "option-1", label: "Option 1" },
  { value: "option-2", label: "Option 2" },
  { value: "option-3", label: "Option 3" },
  { value: "option-4", label: "Option 4" },
]

const meta = {
  title: "Components/Select",
  component: Select,
  args: {
    label: "Label",
    placeholder: "Select an option",
    hint: "Helper text",
    disabled: false,
    hideLabel: false,
    multiple: false,
    options,
  },
  argTypes: {
    error: { control: "text" },
    multiple: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllStates: Story = {
  render: () => (
    <div className="grid gap-24 md:grid-cols-3">
      <Select hint="Helper text" label="Single: default" options={options} placeholder="Select an option" />
      <Select defaultValue="option-1" hint="Helper text" label="Single: filled" options={options} />
      <Select defaultValue="option-1" error="Error message" label="Single: error" options={options} />
      <Select disabled hint="Helper text" label="Single: disabled" options={options} placeholder="Select an option" />
      <Select hint="Helper text" label="Multi: default" multiple options={options} />
      <Select defaultValue={["option-1", "option-3"]} hint="Helper text" label="Multi: filled" multiple options={options} />
      <Select defaultValue={["option-1", "option-3"]} error="Error message" label="Multi: error" multiple options={options} />
      <Select disabled hint="Helper text" label="Multi: disabled" multiple options={options} />
    </div>
  ),
  decorators: [(Story) => <Story />],
}

// A filter: the placeholder stays selectable as "All", the empty value.
export const PlaceholderAsAll: Story = {
  args: { label: "Department", placeholder: "All departments", placeholderSelectable: true, hint: undefined },
}

export const Multi: Story = {
  args: { multiple: true, placeholder: "Select options", defaultValue: ["option-1", "option-3"], name: "teams" },
}

export const WithError: Story = {
  args: { error: "Choose a team." },
}
