import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { EventsArchive, eventsArchiveVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Events Archive",
  component: EventsArchive,
  args: {
    variation: "calendar",
    eyebrow: "Events",
    title: "Upcoming events",
    initialMonth: "2026-06",
    events: [
      {
        title: "Acme Summit 2026",
        shortTitle: "Summit",
        date: "2026-06-12",
        location: "Denver, CO",
        format: { label: "In person", tone: "neutral" },
        href: "#summit",
        action: { label: "Register", href: "#register-summit" },
      },
      {
        title: "Automations deep dive",
        shortTitle: "Webinar",
        date: "2026-06-17",
        location: "Webinar",
        format: { label: "Online", tone: "info" },
        href: "#deep-dive",
        action: { label: "Register", href: "#register-deep-dive" },
      },
      {
        title: "Customer roundtable",
        shortTitle: "Roundtable",
        date: "2026-07-09",
        location: "Austin, TX",
        format: { label: "In person", tone: "neutral" },
        href: "#roundtable",
        action: { label: "Register", href: "#register-roundtable" },
      },
    ],
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: eventsArchiveVariations },
    weekStartsOn: { options: [0, 1] },
  },
} satisfies Meta<typeof EventsArchive>

export default meta
type Story = StoryObj<typeof meta>

const listEvents = meta.args.events.map((event) => (event.date === "2026-06-17" ? { ...event, date: "2026-06-24" } : event))

export const Default: Story = { name: "Calendar month grid" }
export const List: Story = { name: "Upcoming chronological list", args: { variation: "list", events: listEvents } }
export const Cards: Story = { name: "Card grid", args: { variation: "cards", events: listEvents } }
export const Rsvp: Story = { name: "With RSVP / register CTA", args: { variation: "rsvp", events: listEvents } }
