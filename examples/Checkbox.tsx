import type { Meta, StoryObj } from "./story"
import { Checkbox } from "../src/kit"

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { label: "Checkbox label", defaultChecked: false, indeterminate: false, disabled: false, error: false },
  argTypes: {
    description: { control: "text" },
  },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

const values = [
  { name: "Unchecked", props: {} },
  { name: "Checked", props: { defaultChecked: true } },
  { name: "Indeterminate", props: { indeterminate: true } },
]

export const AllStates: Story = {
  render: () => (
    <div className="grid gap-24 sm:grid-cols-3">
      {values.map((value) => (
        <div className="flex flex-col gap-16" key={value.name}>
          <Checkbox {...value.props} description="Optional description" label={value.name} />
          <Checkbox {...value.props} description="Optional description" error label={`${value.name}, error`} />
          <Checkbox {...value.props} description="Optional description" disabled label={`${value.name}, disabled`} />
        </div>
      ))}
    </div>
  ),
}

export const WithErrorMessage: Story = {
  args: { label: "I accept the terms", error: "Accept the terms to continue." },
}

export const Group: Story = {
  render: () => (
    <fieldset className="flex flex-col gap-12">
      <legend className="mb-8 type-label-m text-text-primary">Topics</legend>
      <Checkbox defaultChecked label="Design" name="topics" value="design" />
      <Checkbox label="Engineering" name="topics" value="engineering" />
      <Checkbox disabled label="Research (full)" name="topics" value="research" />
    </fieldset>
  ),
}
