import type { Meta, StoryObj } from "./story"
import { Tabs, tabsAligns, tabsOrientations, tabsStyles } from "../src/kit"

const items = [
  { id: "overview", label: "Overview", content: "Overview panel copy." },
  { id: "features", label: "Features", content: "Features panel copy." },
  { id: "pricing", label: "Pricing", content: "Pricing panel copy." },
  { id: "reviews", label: "Reviews", content: "Reviews panel copy.", disabled: true },
]

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  args: { label: "Plan details", style: "underline", align: "start", orientation: "horizontal", items },
  argTypes: {
    style: { options: tabsStyles },
    align: { options: tabsAligns },
    orientation: { options: tabsOrientations },
    items: { control: false },
    syncHash: { control: "boolean" },
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllStyles: Story = {
  render: (args) => (
    <div className="flex flex-col gap-40">
      {tabsStyles.map((style) => (
        <Tabs items={args.items} key={style} label={`${style} tabs`} style={style} />
      ))}
    </div>
  ),
}

export const Centered: Story = {
  render: (args) => (
    <div className="flex flex-col gap-40">
      {tabsStyles.map((style) => (
        <Tabs align="center" items={args.items} key={style} label={`Centered ${style} tabs`} style={style} />
      ))}
    </div>
  ),
}

// Figma "Vertical sidebar tabs": up and down arrows move between tabs; stacked above the panel below md.
export const Vertical: Story = {
  args: { orientation: "vertical" },
}

export const WithIcons: Story = {
  args: {
    items: [
      { id: "home", label: "Home", icon: "home", content: "Home panel." },
      { id: "search", label: "Search", icon: "search", content: "Search panel." },
      { id: "people", label: "People", icon: "person", content: "People panel." },
    ],
  },
}
