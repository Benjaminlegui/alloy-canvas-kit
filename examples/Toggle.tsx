import { useState } from "react"

import type { Meta, StoryObj } from "./story"
import { Toggle } from "../src/kit"

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  args: { label: "Toggle label", defaultChecked: false, disabled: false, error: false, hideLabel: false },
  argTypes: {
    description: { control: "text" },
  },
} satisfies Meta<typeof Toggle>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllStates: Story = {
  render: () => (
    <div className="grid gap-24 sm:grid-cols-2">
      {[false, true].map((on) => (
        <div className="flex flex-col gap-16" key={String(on)}>
          <Toggle defaultChecked={on} label={on ? "On" : "Off"} />
          <Toggle defaultChecked={on} error label={on ? "On, error" : "Off, error"} />
          <Toggle defaultChecked={on} disabled label={on ? "On, disabled" : "Off, disabled"} />
        </div>
      ))}
    </div>
  ),
}

export const WithDescriptionAndError: Story = {
  args: {
    label: "Email me about new releases",
    description: "About one email a month.",
    error: "Turn this on to receive the beta invite.",
  },
}

function ControlledToggle() {
  const [on, setOn] = useState(true)
  return (
    <div className="flex flex-col gap-12">
      <Toggle checked={on} label="Controlled" onCheckedChange={setOn} />
      <p className="type-body-s text-text-secondary">Value: {on ? "on" : "off"}</p>
    </div>
  )
}

export const Controlled: Story = {
  render: () => <ControlledToggle />,
}
