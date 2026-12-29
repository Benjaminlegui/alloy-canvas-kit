import { surfaces } from "../../src/kit"
import type { Meta, StoryObj } from "../story"
import { Form, type FormAside, type FormField, formVariations } from "../../src/kit/blocks"

const teamSizes = [
  { value: "1-10", label: "1–10" },
  { value: "11-50", label: "11–50" },
  { value: "51-200", label: "51–200" },
  { value: "201+", label: "201+" },
]

const name: FormField[] = [
  { name: "firstName", label: "First name", type: "text", placeholder: "Jane", width: "half", required: true, autoComplete: "given-name" },
  { name: "lastName", label: "Last name", type: "text", placeholder: "Doe", width: "half", required: true, autoComplete: "family-name" },
  { name: "email", label: "Work email", type: "email", placeholder: "jane@company.com", required: true, autoComplete: "email" },
]

const contactFields: FormField[] = [
  ...name,
  { name: "teamSize", label: "Team size", type: "select", placeholder: "Select an option", options: teamSizes, required: true },
  { name: "message", label: "How can we help?", type: "textarea", placeholder: "Placeholder" },
  { name: "news", label: "Send me product news", type: "checkbox" },
]

const aside: FormAside = {
  title: "Talk to us",
  description: "Questions about plans, security or onboarding? We are happy to help.",
  items: [
    { icon: "mail", label: "sales@acme.example", href: "mailto:sales@acme.example" },
    { icon: "location-on", label: "Denver, CO" },
  ],
}

const meta = {
  title: "Modules/Form",
  component: Form,
  args: {
    variation: "contact",
    title: "Contact sales",
    description: "We reply within one business day.",
    fields: contactFields,
    submitLabel: "Send message",
    action: "/contact",
  },
  argTypes: {
    surface: { options: surfaces },
    variation: { options: formVariations },
    fields: { control: false },
    steps: { control: false },
  },
} satisfies Meta<typeof Form>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: "Contact form" }

export const ContactPage: Story = {
  name: "Contact page layout",
  args: {
    variation: "contact-page",
    fields: contactFields.filter((field) => field.type !== "checkbox"),
    aside: { ...aside, image: { alt: "Map of the Denver office" } },
  },
}

export const Wizard: Story = {
  name: "Multi-step wizard",
  args: {
    variation: "wizard",
    steps: [
      { id: "details", title: "Details", fields: name },
      {
        id: "team",
        title: "Team",
        fields: [
          { name: "teamSize", label: "Team size", type: "select", placeholder: "Select an option", options: teamSizes, required: true },
          { name: "message", label: "How can we help?", type: "textarea", placeholder: "Placeholder" },
        ],
      },
      {
        id: "confirm",
        title: "Confirm",
        fields: [
          { name: "news", label: "Send me product news", type: "toggle" },
          { name: "terms", label: "I agree to be contacted about my request", type: "checkbox", required: true },
        ],
      },
    ],
  },
}

export const Sidebar: Story = {
  name: "Sidebar layout (form right / info left)",
  args: {
    variation: "sidebar",
    title: undefined,
    description: undefined,
    fields: contactFields.filter((field) => field.type !== "checkbox"),
    aside,
  },
}

export const FullWidth: Story = { name: "Full-width single column", args: { variation: "full-width" } }

export const Conditional: Story = {
  name: "With conditional logic",
  args: {
    variation: "conditional",
    fields: [
      {
        name: "interest",
        label: "I am interested in",
        type: "radio",
        required: true,
        defaultValue: "enterprise",
        options: [
          { value: "demo", label: "A product demo" },
          { value: "enterprise", label: "Enterprise pricing" },
        ],
      },
      {
        name: "seats",
        label: "Number of seats",
        type: "select",
        placeholder: "Select an option",
        options: teamSizes,
        required: true,
        showIf: { field: "interest", equals: "enterprise" },
      },
      {
        name: "company",
        label: "Company",
        type: "text",
        placeholder: "Acme, Inc.",
        hint: "Shown because Enterprise pricing is selected.",
        autoComplete: "organization",
        showIf: { field: "interest", equals: "enterprise" },
      },
    ],
  },
}
