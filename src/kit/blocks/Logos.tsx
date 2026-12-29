import { useEffect, useRef, useState } from "react"

import { Button, Carousel, cx, Section, type Surface } from "../ds"

export const logosVariations = ["grid", "marquee", "names", "slider"] as const
export type LogosVariation = (typeof logosVariations)[number]

export type Logo = {
  // The company name: the logo's alt text, and the caption in the names variation.
  name: string
  // The logo file. Without it the tile shows the placeholder.
  src?: string
  // Optional link to the case study or the article.
  href?: string
}

export type LogosLabels = {
  // Text inside a placeholder tile.
  placeholder?: string
  pause?: string
  play?: string
  // Names the slider and the marquee for screen readers.
  group?: string
}

export type LogosProps = {
  id?: string
  surface?: Surface
  variation?: LogosVariation
  // The short line above the logos: "Trusted by teams at", "As seen in".
  label?: string
  logos: Logo[]
  // Marquee speed, in pixels per second.
  speed?: number
  labels?: LogosLabels
}

const defaultLabels: Required<LogosLabels> = {
  placeholder: "Logo",
  pause: "Pause logo animation",
  play: "Play logo animation",
  group: "Customer logos",
}

// Wide tiles (the marquee) get a fixed 64px side padding, so placeholders come out 160px wide as in Figma.
function LogoTile({ logo, placeholder, wide = false }: { logo: Logo; placeholder: string; wide?: boolean }) {
  const tile = (
    <span className={cx("flex h-48 w-full items-center justify-center overflow-hidden rounded-sm bg-bg-subtle", wide ? "px-64" : "px-16")}>
      {logo.src ? (
        <img alt={logo.name} className="max-h-32 max-w-full object-contain" decoding="async" loading="lazy" src={logo.src} />
      ) : (
        <span aria-label={logo.name} className="type-label-m whitespace-nowrap text-text-secondary" role="img">
          {placeholder}
        </span>
      )}
    </span>
  )
  return logo.href ? (
    <a className="flex w-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring" href={logo.href}>
      {tile}
    </a>
  ) : (
    tile
  )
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

// An endless strip: the logos twice in a row, moved left by one copy's width and started again.
// Pauses on hover, on focus and with its button; stands still for people who ask for reduced motion.
function Marquee({ logos, l, speed }: { logos: Logo[]; l: Required<LogosLabels>; speed: number }) {
  const trackRef = useRef<HTMLUListElement>(null)
  const animation = useRef<Animation | null>(null)
  const reduced = usePrefersReducedMotion()
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const track = trackRef.current
    if (!track || reduced || typeof track.animate !== "function") return
    const start = () => {
      animation.current?.cancel()
      const distance = track.scrollWidth / 2
      animation.current = track.animate([{ transform: "translateX(0)" }, { transform: `translateX(-${distance}px)` }], {
        duration: (distance / speed) * 1000,
        iterations: Infinity,
      })
    }
    start()
    const observer = new ResizeObserver(start)
    observer.observe(track)
    return () => {
      observer.disconnect()
      animation.current?.cancel()
      animation.current = null
    }
  }, [reduced, speed, logos.length])

  useEffect(() => {
    if (!animation.current) return
    if (paused || held) animation.current.pause()
    else animation.current.play()
  }, [paused, held, reduced])

  if (reduced) {
    return (
      <ul aria-label={l.group} className="flex flex-wrap justify-center gap-24">
        {logos.map((logo, index) => (
          <li className="flex" key={index}>
            <LogoTile logo={logo} placeholder={l.placeholder} wide />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className="flex flex-col items-center gap-16">
      <div
        className="w-full overflow-hidden"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false)
        }}
        onFocus={() => setHeld(true)}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
      >
        <ul aria-label={l.group} className="flex w-max" ref={trackRef}>
          {logos.map((logo, index) => (
            <li className="flex shrink-0 pr-24" key={index}>
              <LogoTile logo={logo} placeholder={l.placeholder} wide />
            </li>
          ))}
          {/* The second copy only makes the loop seamless. */}
          {logos.map((logo, index) => (
            <li aria-hidden="true" className="flex shrink-0 pr-24" inert key={`copy-${index}`}>
              <LogoTile logo={logo} placeholder={l.placeholder} wide />
            </li>
          ))}
        </ul>
      </div>
      <Button
        aria-label={paused ? l.play : l.pause}
        aria-pressed={paused}
        icon={paused ? "play-arrow" : "pause"}
        iconOnly
        onClick={() => setPaused((value) => !value)}
        size="small"
        variant="ghost"
      />
    </div>
  )
}

export function Logos({ id, surface = "page", variation = "grid", label, logos, speed = 40, labels }: LogosProps) {
  const l = { ...defaultLabels, ...labels }
  const muted = surface === "page" || surface === "subtle" ? "text-text-secondary" : ""

  let body
  if (variation === "marquee") body = <Marquee l={l} logos={logos} speed={speed} />
  else if (variation === "slider")
    body = (
      <Carousel controls="sides" label={label ?? l.group} perView={{ base: 2, md: 4, lg: 5 }}>
        {logos.map((logo, index) => (
          <LogoTile key={index} logo={logo} placeholder={l.placeholder} />
        ))}
      </Carousel>
    )
  else
    body = (
      <ul className="grid grid-cols-3 gap-x-16 gap-y-24 md:grid-cols-6 md:gap-24">
        {logos.map((logo, index) => (
          <li className="flex flex-col items-center gap-8" key={index}>
            <LogoTile logo={logo} placeholder={l.placeholder} />
            {variation === "names" ? (
              <p aria-hidden="true" className={cx("type-caption text-center", muted)}>
                {logo.name}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    )

  return (
    <Section id={id} padding="compact" surface={surface}>
      <div className="flex flex-col gap-24">
        {label ? <p className={cx("type-preheader text-center", muted)}>{label}</p> : null}
        {body}
      </div>
    </Section>
  )
}
