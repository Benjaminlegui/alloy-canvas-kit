import { Children, type KeyboardEvent, type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react"

import { Button } from "./Button"
import { cx } from "./cx"

export const carouselPerViews = [1, 2, 3, 4, 5, 6] as const
export type CarouselPerView = (typeof carouselPerViews)[number]

// Sides puts the arrows left and right of the track (logo strips); the others sit centered below it.
export const carouselControls = ["status", "dots", "both", "sides", "none"] as const
export type CarouselControls = (typeof carouselControls)[number]

export const carouselGaps = ["default", "none"] as const
export type CarouselGap = (typeof carouselGaps)[number]

export type CarouselLabels = {
  // Accessible names of the arrow controls and the play/pause toggle.
  previous?: string
  next?: string
  pause?: string
  play?: string
  // Each slide's name: "2 of 5".
  slide?: (index: number, total: number) => string
  // Visible text between the arrows: "Page 1 of 10".
  status?: (position: number, total: number) => string
  // Accessible name of a dot.
  goTo?: (position: number) => string
}

// A number means "up to this many": one slide below md, at most two at md, the number from lg.
export type CarouselPerViewSetting = CarouselPerView | { base?: CarouselPerView; md?: CarouselPerView; lg?: CarouselPerView }

export type CarouselProps = {
  // Names the carousel ("Product gallery"). Pass aria-labelledby instead when a visible heading names it.
  label?: string
  "aria-labelledby"?: string
  // One child per slide.
  children: ReactNode
  perView?: CarouselPerViewSetting
  // Shows a sliver of the next slide so people see there is more.
  peek?: boolean
  // Default puts 24px between slides; none puts them edge to edge (full-width slides).
  gap?: CarouselGap
  controls?: CarouselControls
  // Rotates the slides on its own, every `interval` ms. Stops on hover and focus, has a pause button,
  // and never starts for people who ask their system for reduced motion.
  autoplay?: boolean
  interval?: number
  // Previous on the first slide goes to the last and the other way round. Autoplay always wraps.
  loop?: boolean
  labels?: CarouselLabels
  onIndexChange?: (position: number) => void
  className?: string
}

const defaultLabels: Required<CarouselLabels> = {
  previous: "Previous slide",
  next: "Next slide",
  pause: "Pause automatic rotation",
  play: "Start automatic rotation",
  slide: (index, total) => `${index} of ${total}`,
  status: (position, total) => `Page ${position} of ${total}`,
  goTo: (position) => `Go to slide ${position}`,
}

// Literal classes so Tailwind generates them. A slide's width includes its 24px gap on the right (see the track).
const basis: Record<"base" | "md" | "lg", Record<"plain" | "peek", Record<CarouselPerView, string>>> = {
  base: {
    plain: { 1: "basis-full", 2: "basis-1/2", 3: "basis-1/3", 4: "basis-1/4", 5: "basis-1/5", 6: "basis-1/6" },
    peek: { 1: "basis-4/5", 2: "basis-4/9", 3: "basis-4/13", 4: "basis-4/17", 5: "basis-4/21", 6: "basis-4/25" },
  },
  md: {
    plain: { 1: "md:basis-full", 2: "md:basis-1/2", 3: "md:basis-1/3", 4: "md:basis-1/4", 5: "md:basis-1/5", 6: "md:basis-1/6" },
    peek: { 1: "md:basis-4/5", 2: "md:basis-4/9", 3: "md:basis-4/13", 4: "md:basis-4/17", 5: "md:basis-4/21", 6: "md:basis-4/25" },
  },
  lg: {
    plain: { 1: "lg:basis-full", 2: "lg:basis-1/2", 3: "lg:basis-1/3", 4: "lg:basis-1/4", 5: "lg:basis-1/5", 6: "lg:basis-1/6" },
    peek: { 1: "lg:basis-4/5", 2: "lg:basis-4/9", 3: "lg:basis-4/13", 4: "lg:basis-4/17", 5: "lg:basis-4/21", 6: "lg:basis-4/25" },
  },
}

function slideBasis(perView: CarouselPerViewSetting, peek: boolean) {
  const steps =
    typeof perView === "number"
      ? { base: 1 as CarouselPerView, md: Math.min(perView, 2) as CarouselPerView, lg: perView }
      : { base: perView.base ?? 1, md: perView.md ?? perView.base ?? 1, lg: perView.lg ?? perView.md ?? perView.base ?? 1 }
  const kind = peek ? "peek" : "plain"
  return cx(basis.base[kind][steps.base], basis.md[kind][steps.md], basis.lg[kind][steps.lg])
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const update = () => setReduced(query.matches)
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  return reduced
}

// WAI-ARIA carousel: a labelled region of slides ("2 of 5") on a scroll-snap track, so touch swipe and
// trackpads work natively. Previous/next buttons, optional dots, arrow keys on the focused track, and optional
// rotation that pauses on hover and focus.
export function Carousel({
  label,
  "aria-labelledby": labelledBy,
  children,
  perView = 1,
  peek = false,
  gap = "default",
  controls = "status",
  autoplay = false,
  interval = 6000,
  loop = false,
  labels,
  onIndexChange,
  className,
}: CarouselProps) {
  const l = { ...defaultLabels, ...labels }
  const slides = Children.toArray(children)
  const trackId = useId()
  const trackRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(0)
  // How many scroll stops the track has: fewer than slides when several show at once.
  const [stops, setStops] = useState(slides.length)
  const reducedMotion = usePrefersReducedMotion()
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const rotates = autoplay && !reducedMotion && stops > 1
  const rotating = rotates && playing && !hovered && !focused
  const wraps = loop || rotates

  const slideElements = () => Array.from(trackRef.current?.children ?? []) as HTMLElement[]

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const items = Array.from(track.children) as HTMLElement[]
    if (!items.length) return
    const origin = items[0].offsetLeft
    const max = track.scrollWidth - track.clientWidth
    // Every slide that starts before the end of the track is a stop, plus the end itself (where the last ones sit).
    const count = Math.min(items.length, items.filter((item) => item.offsetLeft - origin < max - 1).length + 1)
    setStops(count)
    const step = items.length > 1 ? items[1].offsetLeft - origin : track.clientWidth
    // At the end of the track the last stop may sit less than a full step from the one before it.
    const next = track.scrollLeft >= max - 1 ? count - 1 : Math.min(count - 1, Math.round(track.scrollLeft / Math.max(step, 1)))
    setPosition((current) => (current === next ? current : next))
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    measure()
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    track.addEventListener("scroll", onScroll, { passive: true })
    const observer = new ResizeObserver(onScroll)
    observer.observe(track)
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [measure, slides.length])

  useEffect(() => {
    onIndexChange?.(position)
  }, [position, onIndexChange])

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current
      const items = slideElements()
      if (!track || !items.length) return
      const clamped = wraps ? (target + stops) % stops : Math.max(0, Math.min(stops - 1, target))
      // The browser clamps the last stop to the end of the track.
      track.scrollTo({ left: items[clamped].offsetLeft - items[0].offsetLeft, behavior: reducedMotion ? "auto" : "smooth" })
    },
    [reducedMotion, stops, wraps],
  )

  useEffect(() => {
    if (!rotating) return
    const timer = window.setInterval(() => goTo(position + 1), interval)
    return () => window.clearInterval(timer)
  }, [rotating, goTo, position, interval])

  const onTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    const moves: Record<string, number> = { ArrowLeft: position - 1, ArrowRight: position + 1, Home: 0, End: stops - 1 }
    if (!(event.key in moves)) return
    event.preventDefault()
    goTo(moves[event.key])
  }

  const atStart = !wraps && position <= 0
  const atEnd = !wraps && position >= stops - 1
  const showStatus = controls === "status" || controls === "both"
  const showDots = (controls === "dots" || controls === "both") && stops > 1
  const spaced = gap === "default"
  const sides = controls === "sides"
  // With sides the arrows stay in the layout even when everything fits, so the strip does not jump.
  const previousButton = (
    <Button
      aria-controls={trackId}
      aria-label={l.previous}
      disabled={atStart || stops < 2}
      icon="chevron-left"
      iconOnly
      onClick={() => goTo(position - 1)}
      variant="ghost"
    />
  )
  const nextButton = (
    <Button
      aria-controls={trackId}
      aria-label={l.next}
      disabled={atEnd || stops < 2}
      icon="chevron-right"
      iconOnly
      onClick={() => goTo(position + 1)}
      variant="ghost"
    />
  )

  return (
    <div
      aria-label={labelledBy ? undefined : label}
      aria-labelledby={labelledBy}
      aria-roledescription="carousel"
      className={cx("flex w-full min-w-0 flex-col gap-24", className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false)
      }}
      onFocus={() => setFocused(true)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      role="region"
    >
      <div className={cx(sides && "flex items-center gap-8 md:gap-16")}>
        {sides ? previousButton : null}
        {/* The clip box sits 4px outside the slides so focus rings inside them show, and hides the track's scrollbar. */}
        <div className={cx("-m-4 overflow-hidden", sides && "min-w-0 flex-1")}>
          <div
            aria-live={rotating ? "off" : "polite"}
            className={cx(
              "relative -mb-24 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-pl-4 p-4 pb-32 outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring",
              // Each slide carries its gap as right padding; the track runs 24px past the edge so the last one lines up.
              spaced && "-mr-24",
            )}
            id={trackId}
            onKeyDown={onTrackKeyDown}
            ref={trackRef}
            tabIndex={0}
          >
            {slides.map((slide, index) => (
              <div
                aria-label={l.slide(index + 1, slides.length)}
                aria-roledescription="slide"
                className={cx("flex shrink-0 snap-start *:min-w-0 *:flex-1", slideBasis(perView, peek), spaced && "pr-24")}
                key={index}
                role="group"
              >
                {slide}
              </div>
            ))}
          </div>
        </div>
        {sides ? nextButton : null}
      </div>

      {(controls !== "none" && !sides && stops > 1) || rotates ? (
        <div className="flex flex-wrap items-center justify-center gap-8">
          {rotates ? (
            <Button
              aria-label={playing ? l.pause : l.play}
              icon={playing ? "pause" : "play-arrow"}
              iconOnly
              onClick={() => setPlaying((value) => !value)}
              variant="ghost"
            />
          ) : null}
          {showStatus || showDots ? previousButton : null}
          {showStatus ? <p className="type-label-m">{l.status(position + 1, stops)}</p> : null}
          {showDots ? (
            <div className="flex items-center">
              {Array.from({ length: stops }, (_, index) => (
                <button
                  aria-controls={trackId}
                  aria-current={index === position ? "true" : undefined}
                  aria-label={l.goTo(index + 1)}
                  className="group flex size-24 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  key={index}
                  onClick={() => goTo(index)}
                  type="button"
                >
                  <span
                    className={cx(
                      "size-8 rounded-full transition-colors motion-reduce:transition-none",
                      index === position
                        ? "bg-border-strong on-dark:bg-inverse-border"
                        : "bg-border-default group-hover:bg-border-control on-dark:bg-inverse-disabled",
                    )}
                  />
                </button>
              ))}
            </div>
          ) : null}
          {showStatus || showDots ? nextButton : null}
        </div>
      ) : null}
    </div>
  )
}
