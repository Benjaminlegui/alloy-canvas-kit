import type { Meta, StoryObj } from "./story"
import { Input, inputSizes } from "../src/kit"
import { iconNames } from "../src/kit"

const meta = {
  title: "Components/Input",
  component: Input,
  args: { label: "Label", placeholder: "Placeholder", hint: "Helper text", size: "medium", disabled: false, hideLabel: false },
  argTypes: {
    size: { options: inputSizes },
    error: { control: "text" },
    leadingIcon: { options: iconNames },
    trailingIcon: { options: iconNames },
    prefix: { control: "text" },
    suffix: { control: "text" },
    type: { options: ["text", "email", "search", "tel", "url", "password"] },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-xs">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllSizesAndStates: Story = {
  render: (args) => (
    <div className="flex flex-col gap-24">
      {inputSizes.map((size) => (
        <div className="grid gap-24 md:grid-cols-3" key={size}>
          <Input {...args} label={`${size}: default`} size={size} />
          <Input {...args} defaultValue="Input value" label={`${size}: filled`} size={size} />
          <Input {...args} defaultValue="Input value" error="Error message" label={`${size}: error`} size={size} />
          <Input {...args} disabled label={`${size}: disabled`} size={size} />
          <Input {...args} label={`${size}: icons`} leadingIcon="search" size={size} trailingIcon="close" />
          <Input {...args} label={`${size}: prefix and suffix`} placeholder="example" prefix="https://" size={size} suffix=".com" />
        </div>
      ))}
    </div>
  ),
  decorators: [(Story) => <Story />],
}

export const WithError: Story = {
  args: { defaultValue: "name@", error: "Enter an email address like name@example.com." },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const Search: Story = {
  args: { label: "Search", type: "search", leadingIcon: "search", hint: undefined },
}
