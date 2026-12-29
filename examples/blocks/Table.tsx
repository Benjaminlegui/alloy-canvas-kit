import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Table, tableVariations } from "../../src/kit/blocks"

const meta = {
  title: "Modules/Table",
  component: Table,
  args: {
    variation: "standard",
    caption: "Team members",
    columns: [
      { key: "name", label: "Name", type: "person" },
      { key: "role", label: "Role", type: "text", hideOnMobile: true },
      { key: "status", label: "Status", type: "status", tones: { Active: "success", Invited: "info", Suspended: "error" } },
    ],
    rows: [
      { id: "ana", cells: { name: "Ana Ruiz", role: "Designer", status: "Active" } },
      { id: "ben", cells: { name: "Ben Cho", role: "Engineer", status: "Invited" } },
      { id: "cleo", cells: { name: "Cleo Park", role: "Product manager", status: "Active" } },
      { id: "dev", cells: { name: "Dev Shah", role: "Analyst", status: "Suspended" } },
    ],
    rowActionLabel: "More actions for",
    pagination: { page: 1, total: 10 },
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: tableVariations },
  },
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Standard data table" }
export const Responsive: Story = { name: "Responsive (stacks on mobile)", args: { variation: "responsive" } }
export const Sortable: Story = { name: "Sortable columns", args: { variation: "sortable" } }
export const Striped: Story = { name: "Striped rows", args: { variation: "striped" } }
export const Sticky: Story = { name: "With sticky header row", args: { variation: "sticky" } }
