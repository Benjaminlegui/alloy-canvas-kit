// The shape of the example files: a default export with the component and its shared props, and one named export per
// example. An example's props are the shared args plus its own. These files are for reading, not for projects.
import type { ComponentProps, ComponentType, ReactNode } from "react"

type AnyComponent = ComponentType<any>
export type Decorator = (Story: ComponentType, context: { args: Record<string, unknown> }) => ReactNode
export type ArgTypes = Record<string, { options?: readonly unknown[]; control?: unknown; description?: string }>

export type Meta<C extends AnyComponent> = {
  title: string
  component: C
  args?: Partial<ComponentProps<C>>
  argTypes?: ArgTypes
  decorators?: Decorator[]
  tags?: string[]
  render?: (args: ComponentProps<C>) => ReactNode
}

export type StoryObj<M> =
  M extends Meta<infer C>
    ? {
        name?: string
        args?: Partial<ComponentProps<C>>
        argTypes?: ArgTypes
        decorators?: Decorator[]
        render?: (args: ComponentProps<C>) => ReactNode
      }
    : never
