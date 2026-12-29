import type { Meta, StoryObj } from "./story"
import { Alert, alertTones } from "../src/kit"

const meta = {
  title: "Components/Alert",
  component: Alert,
  args: {
    tone: "info",
    title: "Alert title",
    children: "A short message that explains what happened and what to do next.",
    hideIcon: false,
  },
  argTypes: {
    tone: { options: alertTones },
    children: { control: "textarea" },
    action: { control: false },
    onDismiss: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-lg">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllTones: Story = {
  render: (args) => (
    <div className="flex flex-col gap-12">
      {alertTones.map((tone) => (
        <Alert
          action={{ label: "Lorem", href: "#action" }}
          hideIcon={args.hideIcon}
          key={tone}
          onDismiss={() => undefined}
          title={args.title}
          tone={tone}
        >
          {args.children}
        </Alert>
      ))}
    </div>
  ),
}

export const MessageOnly: Story = {
  args: { title: undefined },
}
