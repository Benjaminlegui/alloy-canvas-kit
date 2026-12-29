import { CallToAction, Hero, IconGrid } from "../kit/blocks"

// The starter home page, made of the kit's blocks. Replace the copy and the blocks with the project's own.
export default function Home() {
  return (
    <>
      <Hero
        variation="full-width"
        surface="brand-subtle"
        headingLevel="h1"
        eyebrow="Welcome"
        title="A site that is ready to become yours"
        description="Everything here comes from your design system. Tell Claude what the site is about and it will take it from there."
        primaryAction={{ label: "Get started", href: "#start" }}
        secondaryAction={{ label: "See what's inside", href: "#features" }}
      />
      <IconGrid
        id="features"
        title="Built from your design system"
        items={[
          { icon: "check", title: "Tokens", description: "Colors, type and spacing come from one place, so a change reaches every page." },
          { icon: "add", title: "Components", description: "Buttons, fields and cards behave the same way everywhere." },
          { icon: "arrow-forward", title: "Blocks", description: "Ready-made sections with the variations your designers drew." },
        ]}
      />
      <CallToAction
        id="start"
        title="Which pages does this site need?"
        description="Name them and Claude adds each one with the same header and footer."
        primaryAction={{ label: "Back to top", href: "#main" }}
      />
    </>
  )
}
