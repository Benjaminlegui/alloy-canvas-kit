import { createContext, useContext } from "react"

// True while a block renders as a story (the component library and /preview). Blocks that fix themselves to the
// screen on a page, like the cookie bar, draw inside their story's frame instead, so the library stays usable.
// On a site page nothing provides it, so it is false.
export const ContainedContext = createContext(false)

export const useContained = () => useContext(ContainedContext)
