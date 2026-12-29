import { useId, useState } from "react"

import { Badge, Button, Heading, type ImageAsset, Media, Section, SectionHeader, type Surface } from "../ds"
import type { Stat } from "./types"

export const customerStoriesVariations = ["card-grid", "featured", "stats", "video", "case-study"] as const
export type CustomerStoriesVariation = (typeof customerStoriesVariations)[number]

// One column under the case study image: a label with either a sentence or a headline number.
export type CustomerStoryOutcome = {
  label: string
  text?: string
  stat?: Stat
}

export type CustomerStory = {
  title: string
  // The industry or category, shown as a badge.
  category?: string
  image: ImageAsset
  // Supporting copy: shown on the featured story and under the case study title.
  description?: string
  href?: string
  // Visible text of the story link ("Read the Northwind story").
  linkLabel?: string
  // The headline result, shown by the "stats" variation.
  stat?: Stat
  // The "video" variation: the iframe loads only after the play button is pressed. Label = the play button's name.
  video?: { embedUrl?: string; label: string }
  // The "case-study" variation: Challenge / Solution / Result columns.
  outcomes?: CustomerStoryOutcome[]
}

export type CustomerStoriesProps = {
  id?: string
  surface?: Surface
  variation?: CustomerStoriesVariation
  eyebrow?: string
  title?: string
  description?: string
  headingLevel?: "h1" | "h2"
  // "case-study" shows the first story only; "featured" shows the first story large and the rest below.
  stories: CustomerStory[]
}

const secondaryText = "text-text-secondary on-dark:text-inherit"

// The thumbnail swaps to the video player in place; the iframe is not in the page until the click.
function VideoThumbnail({ image, video, mediaClass }: { image: ImageAsset; video: NonNullable<CustomerStory["video"]>; mediaClass: string }) {
  const [playing, setPlaying] = useState(false)
  if (playing && video.embedUrl) {
    const src = `${video.embedUrl}${video.embedUrl.includes("?") ? "&" : "?"}autoplay=1`
    return (
      <div className={`${mediaClass} w-full overflow-clip rounded-lg bg-bg-subtle`}>
        <iframe
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="size-full"
          src={src}
          title={video.label}
        />
      </div>
    )
  }
  return (
    <div className="relative w-full">
      <Media className={mediaClass} image={image} ratio="auto" />
      {video.embedUrl ? (
        <div className="absolute inset-0 flex items-center justify-center">
          <Button aria-label={video.label} icon="play-arrow" iconOnly onClick={() => setPlaying(true)} size="large" variant="primary" />
        </div>
      ) : null}
    </div>
  )
}

function StoryCard({
  story,
  titleAs,
  showStat,
  showVideo,
  mediaClass,
}: {
  story: CustomerStory
  titleAs: "h2" | "h3"
  showStat: boolean
  showVideo: boolean
  // Aspect classes of the image: mobile frames crop it wider than desktop.
  mediaClass: string
}) {
  return (
    <article className="flex flex-col items-start gap-16">
      {showVideo && story.video ? (
        <VideoThumbnail image={story.image} mediaClass={mediaClass} video={story.video} />
      ) : (
        // The wrapper keeps the placeholder's h-full from stretching it to the row height.
        <div className="w-full">
          <Media className={mediaClass} image={story.image} ratio="auto" />
        </div>
      )}
      {story.category ? <Badge>{story.category}</Badge> : null}
      <Heading as={titleAs} size="h4">
        {story.title}
      </Heading>
      {showStat && story.stat ? (
        <p className="flex flex-wrap items-center gap-8">
          <span className="type-h3">{story.stat.value}</span>
          <span className={`type-body-s ${secondaryText}`}>{story.stat.label}</span>
        </p>
      ) : null}
      {story.href && story.linkLabel ? (
        <Button href={story.href} variant="link">
          {story.linkLabel}
        </Button>
      ) : null}
    </article>
  )
}

function CaseStudy({ story, headingId, headingLevel }: { story: CustomerStory; headingId: string; headingLevel: "h1" | "h2" }) {
  return (
    <div className="flex flex-col gap-32 md:gap-48">
      <div className="flex max-w-3xl flex-col items-start gap-24">
        {story.category ? <Badge>{story.category}</Badge> : null}
        <Heading as={headingLevel} id={headingId} size="h1">
          {story.title}
        </Heading>
        {story.description ? <p className={`type-body-l ${secondaryText}`}>{story.description}</p> : null}
      </div>
      <Media className="aspect-8/7 md:aspect-2/1" image={story.image} priority={headingLevel === "h1"} ratio="auto" />
      {story.outcomes?.length ? (
        <dl className="grid gap-32 md:grid-cols-3 md:gap-48">
          {story.outcomes.map((outcome) => (
            <div className="flex flex-col gap-8" key={outcome.label}>
              <dt className={`type-preheader ${secondaryText}`}>{outcome.label}</dt>
              {outcome.text ? <dd className={`type-body-m ${secondaryText}`}>{outcome.text}</dd> : null}
              {outcome.stat ? (
                <dd className="flex flex-col gap-8">
                  <span className="type-h2">{outcome.stat.value}</span>
                  <span className={`type-body-m ${secondaryText}`}>{outcome.stat.label}</span>
                </dd>
              ) : null}
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  )
}

export function CustomerStories({
  id,
  surface = "page",
  variation = "card-grid",
  headingLevel = "h2",
  eyebrow,
  title,
  description,
  stories,
}: CustomerStoriesProps) {
  const headingId = useId()
  // Story titles sit one level below the block heading.
  const cardLevel = headingLevel === "h1" ? "h2" : "h3"

  if (variation === "case-study") {
    const [story] = stories
    if (!story) return null
    return (
      <Section aria-labelledby={headingId} id={id} surface={surface}>
        <CaseStudy headingId={headingId} headingLevel={headingLevel} story={story} />
      </Section>
    )
  }

  const header = title ? (
    <SectionHeader description={description} eyebrow={eyebrow} headingId={headingId} headingLevel={headingLevel} title={title} />
  ) : null

  if (variation === "featured") {
    const [featured, ...rest] = stories
    return (
      <Section aria-labelledby={title ? headingId : undefined} id={id} surface={surface}>
        <div className="flex flex-col gap-32 md:gap-48">
          {header}
          {featured ? (
            <article className="grid items-center gap-24 md:grid-cols-2 md:gap-48">
              <Media image={featured.image} ratio="3/2" />
              <div className="flex flex-col items-start gap-16">
                {featured.category ? <Badge>{featured.category}</Badge> : null}
                <Heading as={cardLevel} size="h3">
                  {featured.title}
                </Heading>
                {featured.description ? <p className={`type-body-m ${secondaryText}`}>{featured.description}</p> : null}
                {featured.href && featured.linkLabel ? (
                  <Button href={featured.href} variant="secondary">
                    {featured.linkLabel}
                  </Button>
                ) : null}
              </div>
            </article>
          ) : null}
          {rest.length ? (
            <div className="mt-16 grid gap-24 md:mt-0 md:grid-cols-2">
              {rest.map((story) => (
                <StoryCard key={story.title} mediaClass="aspect-5/2 md:aspect-2/1" showStat={false} showVideo={false} story={story} titleAs={cardLevel} />
              ))}
            </div>
          ) : null}
        </div>
      </Section>
    )
  }

  return (
    <Section aria-labelledby={title ? headingId : undefined} id={id} surface={surface}>
      <div className="flex flex-col gap-32 md:gap-48">
        {header}
        <div className="grid gap-24 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard
              key={story.title}
              mediaClass={variation === "video" ? "aspect-video md:aspect-3/2" : "aspect-5/2 md:aspect-3/2"}
              showStat={variation === "stats"}
              showVideo={variation === "video"}
              story={story}
              titleAs={cardLevel}
            />
          ))}
        </div>
      </div>
    </Section>
  )
}
