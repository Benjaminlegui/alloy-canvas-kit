import type { Meta, StoryObj } from "./story"
import { Button } from "../src/kit"
import { Icon } from "../src/kit"
import { Tooltip, tooltipPlacements, tooltipThemes } from "../src/kit"

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  args: { content: "Tooltip text", placement: "top", theme: "dark" },
  argTypes: {
    placement: { options: tooltipPlacements },
    theme: { options: tooltipThemes },
    children: { control: false },
  },
  render: (args) => (
    <Tooltip content={args.content} placement={args.placement} theme={args.theme}>
      <Button variant="secondary">Hover or focus me</Button>
    </Tooltip>
  ),
  decorators: [
    (Story) => (
      <div className="flex min-h-40 w-full items-center justify-center py-48">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

// Hover or focus each button: every placement in both themes.
export const AllPlacements: Story = {
  render: (args) => (
    <div className="flex flex-col gap-48">
      {tooltipThemes.map((theme) => (
        <div className="flex flex-wrap justify-center gap-96" key={theme}>
          {tooltipPlacements.map((placement) => (
            <Tooltip content={args.content} key={placement} placement={placement} theme={theme}>
              <Button size="small" variant="secondary">
                {`${theme} ${placement}`}
              </Button>
            </Tooltip>
          ))}
        </div>
      ))}
    </div>
  ),
}

export const OnIconButton: Story = {
  args: { content: "Opens search", placement: "bottom" },
  render: (args) => (
    <Tooltip content={args.content} placement={args.placement} theme={args.theme}>
      <Button aria-label="Search" icon={<Icon name="search" size={20} />} iconOnly variant="ghost" />
    </Tooltip>
  ),
}
