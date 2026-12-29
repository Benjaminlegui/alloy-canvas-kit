import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { TeamArchive, type TeamMember, teamArchiveVariations } from "../../src/kit/blocks"

const teaser = "Short bio teaser that introduces the person in one line."

const links = (handle: string): TeamMember["links"] => [
  { label: "Website", href: `https://example.com/team/${handle}`, icon: "link" },
  { label: "Email", href: `mailto:${handle}@example.com`, icon: "mail" },
]

const person = (name: string, role: string, handle: string): TeamMember => ({
  name,
  role,
  bio: teaser,
  image: { alt: `Portrait of ${name}` },
  links: links(handle),
})

const four: TeamMember[] = [
  person("Ana Ruiz", "Design", "ana"),
  person("Ben Cho", "Engineering", "ben"),
  person("Cleo Park", "Product", "cleo"),
  person("Dev Shah", "Data", "dev"),
]

const eight: TeamMember[] = [
  ...four,
  person("Eli Moss", "Support", "eli"),
  person("Fay Wong", "Marketing", "fay"),
  person("Gus Hale", "Sales", "gus"),
  person("Hana Ito", "People", "hana"),
]

const meta = {
  title: "Modules/Team Archive",
  component: TeamArchive,
  args: {
    eyebrow: "Team",
    title: "Meet the people behind Acme",
    people: four,
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: teamArchiveVariations },
  },
} satisfies Meta<typeof TeamArchive>

export default meta
type Story = StoryObj<typeof meta>

export const PhotoGrid: Story = { name: "Photo grid" }
export const ListView: Story = { name: "List view with bio teaser", args: { variation: "list" } }
export const SocialLinks: Story = { name: "With social links per person", args: { variation: "social", people: eight } }
export const DepartmentFilter: Story = { name: "With department filter", args: { variation: "filter", people: eight } }
export const ExpandableBioCard: Story = {
  name: "Expandable bio card",
  args: {
    variation: "bio-card",
    people: [
      { ...four[0], bio: "Ana leads design at Acme and previously built design systems at two SaaS companies.", expanded: true },
      ...four.slice(1),
    ],
  },
}
export const Inverse: Story = { name: "On inverse surface", args: { variation: "social", people: eight, surface: "inverse" } }
