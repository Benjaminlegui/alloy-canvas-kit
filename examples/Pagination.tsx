import { useState } from "react"

import type { Meta, StoryObj } from "./story"
import { Pagination, type PaginationProps, paginationTypes } from "../src/kit"

// Keeps the current page in state so the controls work in the library.
function Stateful(props: PaginationProps) {
  const [page, setPage] = useState(props.page)
  return <Pagination {...props} onChange={setPage} page={page} />
}

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  args: { page: 1, total: 10, type: "numbered" },
  argTypes: {
    type: { options: paginationTypes },
    labels: { control: false },
    getHref: { control: false },
  },
  render: (args) => <Stateful key={`${args.page}-${args.total}-${args.type}`} {...args} />,
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllTypes: Story = {
  render: (args) => (
    <div className="flex w-full max-w-lg flex-col gap-24">
      {paginationTypes.map((type) => (
        <Stateful key={type} page={args.page} total={args.total} type={type} />
      ))}
    </div>
  ),
}

export const Middle: Story = {
  args: { page: 5, total: 12 },
}

export const AsLinks: Story = {
  args: { page: 3, total: 8, getHref: (page: number) => `?page=${page}` },
  render: (args) => <Pagination {...args} />,
}
