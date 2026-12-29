import { type ReactNode, type Ref, useEffect, useRef } from "react"
import { distance, duration, ease, stagger } from "./motion-presets"

type RevealElement = "div" | "section" | "ul" | "ol" | "li" | "article"

type RevealProps = {
  as?: RevealElement
  children: ReactNode
  className?: string
}

function rise(element: Element, delay = 0) {
  element.animate?.(
    [
      { opacity: 0, transform: `translateY(${distance}px)` },
      { opacity: 1, transform: "none" },
    ],
    {
      duration: duration.slow * 1000,
      delay: delay * 1000,
      easing: `cubic-bezier(${ease.out.join(", ")})`,
      fill: "backwards",
    },
  )
}

// Plays once, when the element scrolls into view. Nothing is hidden before that, so the content is there without
// scripts, in full-page screenshots and in print. What is already on screen, or reduced motion, does not animate.
function useReveal(play: (element: Element) => void) {
  const ref = useRef<HTMLElement>(null)
  const latest = useRef(play)
  useEffect(() => {
    const element = ref.current
    if (!element || typeof IntersectionObserver === "undefined") return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (element.getBoundingClientRect().top < window.innerHeight) return
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      latest.current(element)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return ref
}

const playOne = (element: Element) => rise(element)
const playItems = (element: Element) =>
  element.querySelectorAll("[data-reveal-item]").forEach((item, index) => rise(item, index * stagger))

export function Reveal({ as: Component = "div", children, className }: RevealProps) {
  const ref = useReveal(playOne)
  return (
    <Component className={className} ref={ref as Ref<never>}>
      {children}
    </Component>
  )
}

// Reveals its RevealItem children one after another.
export function RevealGroup({ as: Component = "div", children, className }: RevealProps) {
  const ref = useReveal(playItems)
  return (
    <Component className={className} ref={ref as Ref<never>}>
      {children}
    </Component>
  )
}

export function RevealItem({ as: Component = "div", children, className }: RevealProps) {
  return (
    <Component className={className} data-reveal-item="">
      {children}
    </Component>
  )
}
