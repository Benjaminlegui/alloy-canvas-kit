import { type ReactNode, useEffect, useId, useRef, useState } from "react"

import { type Action, Button, cx, Heading, type ImageAsset, Media, Modal, Section, SectionHeader, type Surface } from "../ds"

export const videoVariations = ["embed", "self-hosted", "thumbnail", "ambient", "takeover"] as const
export type VideoVariation = (typeof videoVariations)[number]

export type VideoCaptionTrack = {
  src: string
  // BCP 47 language tag, "en".
  srclang: string
  label: string
  default?: boolean
}

export type VideoSource = {
  // A self-hosted file (MP4 or WebM).
  src?: string
  type?: string
  poster?: ImageAsset
  // WebVTT captions. Every video with speech needs them.
  captions?: VideoCaptionTrack[]
}

export type VideoLabels = {
  // Accessible name of the play buttons; the video's title follows: "Play video: Product tour".
  play?: string
  pause?: string
  seek?: string
  close?: string
  pauseBackground?: string
  playBackground?: string
}

export type VideoProps = {
  id?: string
  surface?: Surface
  variation?: VideoVariation
  eyebrow?: string
  title?: string
  description?: string
  headingLevel?: "h1" | "h2"
  primaryAction?: Action
  secondaryAction?: Action
  // What the video is ("Product tour"). Names the player, the iframe and the play button.
  videoTitle: string
  // A YouTube or Vimeo embed URL (https://www.youtube-nocookie.com/embed/ID, https://player.vimeo.com/video/ID).
  // The iframe only loads after the play click, so the host's scripts never run before that.
  embedUrl?: string
  video?: VideoSource
  caption?: string
  labels?: VideoLabels
}

const defaultLabels: Required<VideoLabels> = {
  play: "Play video",
  pause: "Pause video",
  seek: "Seek",
  close: "Close video",
  pauseBackground: "Pause background video",
  playBackground: "Play background video",
}

const withAutoplay = (url: string) => `${url}${url.includes("?") ? "&" : "?"}autoplay=1`

const time = (seconds: number) => {
  const s = Math.max(0, Math.floor(seconds || 0))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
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

function Tracks({ captions }: { captions?: VideoCaptionTrack[] }) {
  return (
    <>
      {captions?.map((track) => (
        <track default={track.default} key={track.src} kind="captions" label={track.label} src={track.src} srcLang={track.srclang} />
      ))}
    </>
  )
}

// The poster with a play button. Nothing from the video host loads until it is pressed.
function Facade({
  poster,
  label,
  onPlay,
  rounded = true,
  bare = false,
}: {
  poster?: ImageAsset
  label: string
  onPlay: () => void
  rounded?: boolean
  // Without a poster, leaves the frame empty on the surface instead of drawing the image placeholder.
  bare?: boolean
}) {
  return (
    <div className="relative w-full">
      {bare && !poster?.src ? <div className="aspect-video w-full" /> : <Media image={poster ?? { alt: "" }} ratio="16/9" rounded={rounded} />}
      <div className="absolute inset-0 flex items-center justify-center">
        <Button aria-label={label} icon="play-arrow" iconOnly onClick={onPlay} size="large" variant="primary" />
      </div>
    </div>
  )
}

// Embed or native player, shown after the play click.
function Player({ embedUrl, video, videoTitle, rounded = true }: { embedUrl?: string; video?: VideoSource; videoTitle: string; rounded?: boolean }) {
  const frame = cx("aspect-video w-full bg-bg-subtle", rounded && "rounded-lg")
  if (embedUrl) {
    return (
      <iframe
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
        className={frame}
        referrerPolicy="strict-origin-when-cross-origin"
        src={withAutoplay(embedUrl)}
        title={videoTitle}
      />
    )
  }
  return (
    <video aria-label={videoTitle} autoPlay className={cx(frame, "object-cover")} controls playsInline poster={video?.poster?.src}>
      {video?.src ? <source src={video.src} type={video.type} /> : null}
      <Tracks captions={video?.captions} />
    </video>
  )
}

// Also used by the Testimonials video tiles.
export function ClickToPlay({ embedUrl, video, videoTitle, label, rounded }: { embedUrl?: string; video?: VideoSource; videoTitle: string; label: string; rounded?: boolean }) {
  const [playing, setPlaying] = useState(false)
  const playable = Boolean(embedUrl || video?.src)
  return playing && playable ? (
    <Player embedUrl={embedUrl} rounded={rounded} video={video} videoTitle={videoTitle} />
  ) : (
    <Facade label={`${label}: ${videoTitle}`} onPlay={() => setPlaying(true)} poster={video?.poster} rounded={rounded} />
  )
}

// A native video with the kit's controls: play/pause, a seek bar and the time.
function CustomPlayer({ video, videoTitle, l }: { video?: VideoSource; videoTitle: string; l: Required<VideoLabels> }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const toggle = () => {
    const element = ref.current
    if (!element || !video?.src) return
    if (element.paused) void element.play()
    else element.pause()
  }
  const progress = duration ? (current / duration) * 100 : 0

  return (
    <div className="flex flex-col gap-12">
      <div className="relative">
        <video
          aria-label={videoTitle}
          className="aspect-video w-full rounded-lg bg-bg-subtle object-cover"
          onClick={toggle}
          onDurationChange={(event) => setDuration(event.currentTarget.duration)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
          onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
          playsInline
          poster={video?.poster?.src}
          preload="metadata"
          ref={ref}
        >
          {video?.src ? <source src={video.src} type={video.type} /> : null}
          <Tracks captions={video?.captions} />
        </video>
        {playing ? null : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Button aria-label={`${l.play}: ${videoTitle}`} icon="play-arrow" iconOnly onClick={toggle} size="large" variant="primary" />
          </div>
        )}
      </div>
      <div className="flex items-center gap-16">
        <Button aria-label={playing ? l.pause : `${l.play}: ${videoTitle}`} icon={playing ? "pause" : "play-arrow"} iconOnly onClick={toggle} size="small" variant="ghost" />
        {/* The visible bar is drawn underneath; the range input on top does the seeking, by pointer and keyboard. */}
        <div className="relative flex h-24 min-w-0 flex-1 items-center rounded-full has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus-ring">
          <div className="h-4 w-full overflow-hidden rounded-full bg-bg-pressed">
            <div className="h-4 rounded-full bg-primary-default" style={{ width: `${progress}%` }} />
          </div>
          <input
            aria-label={l.seek}
            aria-valuetext={`${time(current)} of ${time(duration)}`}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
            disabled={!video?.src}
            max={duration || 0}
            min={0}
            onChange={(event) => {
              if (ref.current) ref.current.currentTime = Number(event.target.value)
            }}
            step={0.1}
            type="range"
            value={current}
          />
        </div>
        <p className="type-caption whitespace-nowrap text-text-secondary on-dark:text-inherit">
          {time(current)} / {time(duration)}
        </p>
      </div>
    </div>
  )
}

// Muted, looping footage behind the section's copy. Off for people who ask for reduced motion, with a pause button.
function AmbientVideo({ video, l }: { video?: VideoSource; l: Required<VideoLabels> }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = usePrefersReducedMotion()
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (reduced || paused) element.pause()
    else void element.play().catch(() => setPaused(true))
  }, [reduced, paused])
  if (!video?.src) return null
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <video className="size-full object-cover" loop muted playsInline poster={video.poster?.src} preload="metadata" ref={ref}>
          <source src={video.src} type={video.type} />
        </video>
        <div className="absolute inset-0 bg-overlay-scrim" />
      </div>
      <div className="absolute right-16 bottom-16">
        <Button
          aria-label={paused || reduced ? l.playBackground : l.pauseBackground}
          icon={paused || reduced ? "play-arrow" : "pause"}
          iconOnly
          onClick={() => setPaused((value) => !(value || reduced))}
          size="small"
          variant="secondary"
        />
      </div>
    </>
  )
}

// A dark full-screen dialog that plays the video. Opened by the play button on the poster.
function Takeover({ embedUrl, video, videoTitle, l }: { embedUrl?: string; video?: VideoSource; videoTitle: string; l: Required<VideoLabels> }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Facade bare label={`${l.play}: ${videoTitle}`} onPlay={() => setOpen(true)} poster={video?.poster} />
      <Modal
        closeLabel={l.close}
        inset={false}
        onClose={() => setOpen(false)}
        open={open}
        size="full-screen"
        title={videoTitle}
        titleLayout="hidden"
        tone="inverse"
      >
        <div className="mx-auto flex w-full max-w-content flex-1 items-center justify-center">
          {open ? (
            embedUrl || video?.src ? (
              <Player embedUrl={embedUrl} rounded={false} video={video} videoTitle={videoTitle} />
            ) : (
              <Button aria-label={`${l.play}: ${videoTitle}`} disabled icon="play-arrow" iconOnly size="large" variant="primary" />
            )
          ) : null}
        </div>
      </Modal>
    </>
  )
}

export function Video({
  id,
  surface = "page",
  variation = "embed",
  eyebrow,
  title,
  description,
  headingLevel = "h2",
  primaryAction,
  secondaryAction,
  videoTitle,
  embedUrl,
  video,
  caption,
  labels,
}: VideoProps) {
  const l = { ...defaultLabels, ...labels }
  const headingId = useId()

  if (variation === "ambient") {
    return (
      <Section aria-labelledby={title ? headingId : undefined} className="relative isolate overflow-hidden" id={id} padding="spacious" surface={surface}>
        <AmbientVideo l={l} video={video} />
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-24 text-center">
          {eyebrow ? <p className="type-preheader">{eyebrow}</p> : null}
          {title ? (
            <Heading as={headingLevel} id={headingId} size="h1">
              {title}
            </Heading>
          ) : null}
          {description ? <p className="type-body-l on-dark:text-inverse-text-hover">{description}</p> : null}
          {primaryAction || secondaryAction ? (
            <div className="flex flex-col gap-12 md:flex-row">
              {primaryAction ? (
                <Button href={primaryAction.href} size="large" variant={primaryAction.variant}>
                  {primaryAction.label}
                </Button>
              ) : null}
              {secondaryAction ? (
                <Button href={secondaryAction.href} size="large" variant={secondaryAction.variant ?? "secondary"}>
                  {secondaryAction.label}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </Section>
    )
  }

  let player: ReactNode
  if (variation === "self-hosted") player = <CustomPlayer l={l} video={video} videoTitle={videoTitle} />
  else if (variation === "takeover") player = <Takeover embedUrl={embedUrl} l={l} video={video} videoTitle={videoTitle} />
  else player = <ClickToPlay embedUrl={embedUrl} label={l.play} video={video} videoTitle={videoTitle} />

  return (
    <Section aria-labelledby={title ? headingId : undefined} id={id} surface={surface}>
      <div className={cx("flex flex-col", title ? "gap-32" : "gap-12")}>
        {title ? (
          <SectionHeader
            align="center"
            description={description}
            eyebrow={eyebrow}
            headingId={headingId}
            headingLevel={headingLevel}
            primaryAction={primaryAction}
            secondaryAction={secondaryAction}
            title={title}
          />
        ) : null}
        {player}
        {caption ? <p className="type-caption text-center text-text-secondary on-dark:text-inherit">{caption}</p> : null}
      </div>
    </Section>
  )
}
