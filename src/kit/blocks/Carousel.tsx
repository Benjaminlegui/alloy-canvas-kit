import { useId } from "react"

import {
  type Action,
  Button,
  Carousel as Slider,
  cx,
  Eyebrow,
  Heading,
  type ImageAsset,
  Media,
  Section,
  SectionHeader,
  type Surface,
} from "../ds"

export const carouselVariations = ["standard", "peek", "full-width", "content"] as const
export type CarouselVariation = (typeof carouselVariations)[number]

export type CarouselSlide = {
  image: ImageAsset
  // Text for the content variation; the image variations show the image only.
  eyebrow?: string
  title?: string
  description?: string
  action?: Action
}

export type CarouselProps = {
  id?: string
  surface?: Surface
  variation?: CarouselVariation
  eyebrow?: string
  title?: string
  description?: string
  headingLevel?: "h1" | "h2"
  slides: CarouselSlide[]
  // Names the carousel when there is no title.
  label?: string
  autoplay?: boolean
}

// Image frames per variation, from the Figma frames (mobile, then desktop).
const frames: Record<Exclude<CarouselVariation, "content">, string> = {
  standard: "aspect-5/4 md:aspect-5/2",
  peek: "aspect-4/3 md:aspect-10/9",
  "full-width": "aspect-13/12 md:aspect-12/5",
}

export function Carousel({
  id,
  surface = "page",
  variation = "standard",
  eyebrow,
  title,
  description,
  headingLevel = "h2",
  slides,
  label,
  autoplay = false,
}: CarouselProps) {
  const headingId = useId()
  const itemLevel = headingLevel === "h1" ? "h2" : "h3"
  const fullWidth = variation === "full-width"

  return (
    <Section aria-labelledby={title ? headingId : undefined} id={id} padding={fullWidth ? "small" : "default"} surface={surface}>
      <div className="flex flex-col gap-24">
        {title ? (
          <SectionHeader
            description={description}
            eyebrow={eyebrow}
            headingId={headingId}
            headingLevel={headingLevel}
            title={title}
          />
        ) : null}
        {/* Full width breaks out of the content column to the viewport edges. */}
        <div className={cx(fullWidth && "relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip")}>
          <Slider
            aria-labelledby={title ? headingId : undefined}
            autoplay={autoplay}
            gap={fullWidth ? "none" : "default"}
            label={title ? undefined : label}
            peek={variation === "peek"}
            perView={variation === "peek" ? 3 : 1}
          >
            {slides.map((slide, index) =>
              variation === "content" ? (
                <div className="flex flex-col gap-32 md:flex-row md:items-center md:gap-72" key={index}>
                  <div className="flex flex-1 flex-col items-start gap-16">
                    {slide.eyebrow ? <Eyebrow className="text-text-secondary on-dark:text-inherit">{slide.eyebrow}</Eyebrow> : null}
                    {slide.title ? (
                      <Heading as={itemLevel} size="h3">
                        {slide.title}
                      </Heading>
                    ) : null}
                    {slide.description ? <p className="type-body-m text-text-secondary on-dark:text-inherit">{slide.description}</p> : null}
                    {slide.action ? (
                      <Button href={slide.action.href} variant={slide.action.variant ?? "secondary"}>
                        {slide.action.label}
                      </Button>
                    ) : null}
                  </div>
                  <Media className="flex-1 aspect-3/2 md:aspect-7/5" image={slide.image} ratio="auto" />
                </div>
              ) : (
                <Media className={frames[variation]} image={slide.image} key={index} ratio="auto" rounded={!fullWidth} />
              ),
            )}
          </Slider>
        </div>
      </div>
    </Section>
  )
}
