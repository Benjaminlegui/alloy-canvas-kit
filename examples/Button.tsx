import type { Meta, StoryObj } from "./story"
import { Button, buttonIconPositions, buttonSizes, buttonVariants } from "../src/kit"
import { iconNames } from "../src/kit"
import { Section } from "../src/kit"

const iconOnlyVariants = buttonVariants.filter((variant) => variant !== "link")

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Get started" },
  argTypes: {
    variant: { options: buttonVariants },
    size: { options: buttonSizes },
    icon: { options: iconNames },
    iconPosition: { options: buttonIconPositions },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {
  args: { variant: "primary", size: "medium", iconPosition: "left", loading: false, disabled: false },
}

function Matrix() {
  return (
    <div className="flex flex-col gap-24">
      {buttonVariants.map((variant) => (
        <div className="flex flex-col gap-12" key={variant}>
          {buttonSizes.map((size) => (
            <div className="flex flex-wrap items-center gap-16" key={size}>
              <Button size={size} variant={variant}>
                Button
              </Button>
              <Button icon="add" size={size} variant={variant}>
                Button
              </Button>
              <Button icon="arrow-forward" iconPosition="right" size={size} variant={variant}>
                Button
              </Button>
              <Button loading size={size} variant={variant}>
                Button
              </Button>
              <Button disabled size={size} variant={variant}>
                Button
              </Button>
            </div>
          ))}
        </div>
      ))}
      <div className="flex flex-col gap-12">
        {buttonSizes.map((size) => (
          <div className="flex flex-wrap items-center gap-16" key={size}>
            {iconOnlyVariants.map((variant) => (
              <Button aria-label="Add" icon="add" iconOnly key={variant} size={size} variant={variant} />
            ))}
            {iconOnlyVariants.map((variant) => (
              <Button aria-label="Add" disabled icon="add" iconOnly key={`${variant}-disabled`} size={size} variant={variant} />
            ))}
            {iconOnlyVariants.map((variant) => (
              <Button aria-label="Add" icon="add" iconOnly key={`${variant}-loading`} loading size={size} variant={variant} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export const AllVariants: Story = {
  render: () => <Matrix />,
}

export const OnInverse: Story = {
  render: () => (
    <Section surface="inverse">
      <div className="flex flex-wrap items-center gap-16">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button disabled variant="secondary">
          Disabled
        </Button>
        <Button icon="chevron-right" iconPosition="right" variant="link">
          Link
        </Button>
        <Button disabled variant="link">
          Disabled link
        </Button>
        <Button aria-label="Share" icon="share" iconOnly variant="secondary" />
        <Button variant="ghost">Ghost</Button>
        <Button disabled variant="ghost">
          Disabled ghost
        </Button>
        <Button aria-label="Share" icon="share" iconOnly variant="ghost" />
        <Button aria-label="Close" disabled icon="close" iconOnly variant="ghost" />
      </div>
    </Section>
  ),
}

// Ghost has no resting fill, so it sits on tinted surfaces and alerts without a white square.
export const GhostOnTintedSurfaces: Story = {
  render: () => (
    <div className="flex flex-col">
      {(["subtle", "mint", "sand", "brand", "teal"] as const).map((surface) => (
        <Section key={surface} padding="small" surface={surface}>
          <div className="flex flex-wrap items-center gap-16">
            <span className="type-label-m">{surface}</span>
            <Button variant="ghost">Ghost</Button>
            <Button aria-label="Menu" icon="menu" iconOnly variant="ghost" />
            <Button aria-label="Close" icon="close" iconOnly size="small" variant="ghost" />
            <Button href="#" variant="link">
              Link
            </Button>
          </div>
        </Section>
      ))}
    </div>
  ),
}

export const LongLabelInNarrowColumn: Story = {
  args: { children: "Download the full 2026 benefits enrollment guide" },
  decorators: [
    (Story) => (
      <div className="max-w-3xs">
        <Story />
      </div>
    ),
  ],
}

export const LoadingLink: Story = {
  args: { href: "#pricing", loading: true, children: "See pricing" },
}
