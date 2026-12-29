// Shared timing for every animation in the project. Durations are in seconds,
// distance in pixels, easings as cubic-bezier control points.
export const duration = {
  fast: 0.2,
  base: 0.4,
  slow: 0.6,
} as const

export const ease = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const

export const distance = 24

export const stagger = 0.08

// Starts the reveal when the element is 10% inside the viewport from the bottom,
// so tall grids start animating as soon as their top edge is visible.
export const viewport = { once: true, margin: "0px 0px -10% 0px" } as const
