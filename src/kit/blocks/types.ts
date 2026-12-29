// Content shapes shared by several blocks. A block's own item types live in its file.
export type { Action, ImageAsset, Surface } from "../ds"

export type LinkItem = {
  label: string
  href: string
}

// A headline number: "98%", "$2.4M", "4.9/5".
export type Stat = {
  value: string
  label: string
  description?: string
}
