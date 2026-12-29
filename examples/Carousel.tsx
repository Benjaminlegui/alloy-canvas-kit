import type { Meta, StoryObj } from "./story"
import { Carousel, carouselControls, carouselGaps, carouselPerViews } from "../src/kit"
import { Media } from "../src/kit"
import { Section } from "../src/kit"

const slides = Array.from({ length: 6 }, (_, index) => (
  <Media image={{ alt: `Product photo ${index + 1}` }} key={index} ratio="4/3" />
))

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  args: {
    label: "Product gallery",
    perView: 1,
    peek: false,
    gap: "default",
    controls: "status",
    autoplay: false,
    interval: 6000,
    loop: false,
    children: slides,
  },
  argTypes: {
    perView: { options: carouselPerViews },
    controls: { options: carouselControls },
    gap: { options: carouselGaps },
    children: { control: false },
  },
  // The clip box reaches 4px past the carousel for focus rings, so it needs a margin from the screen edge, as a Section gives.
  decorators: [
    (Story) => (
      <div className="p-24">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Carousel>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const MultiItemWithPeek: Story = { args: { perView: 3, peek: true } }

export const Dots: Story = { args: { perView: 2, controls: "dots" } }

export const Autoplay: Story = { args: { autoplay: true, controls: "both" } }

export const FullWidth: Story = { args: { gap: "none" } }

export const AllControls: Story = {
  render: (args) => (
    <div className="flex flex-col gap-48">
      {carouselControls.map((controls) => (
        <Carousel {...args} controls={controls} key={controls} label={`Controls: ${controls}`} perView={2} />
      ))}
    </div>
  ),
}

export const OnInverse: Story = {
  render: (args) => (
    <Section surface="inverse">
      <Carousel {...args} controls="both" />
    </Section>
  ),
}
