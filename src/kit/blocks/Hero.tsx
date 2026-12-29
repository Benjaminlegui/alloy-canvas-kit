import { type FormEventHandler, useId } from "react"
import { type Action, Badge, Button, cx, type ImageAsset, Input, Media, Section, SectionHeader, type Surface } from "../ds"
import type { Stat } from "./types"

export const heroVariations = ["full-width", "split", "compact", "email", "stats"] as const
export type HeroVariation = (typeof heroVariations)[number]

// The sign-up field of the "email" variation. The form posts natively to `action`; `onSubmit` is for a script
// that handles it instead.
export type HeroEmailForm = {
  action: string
  method?: "get" | "post"
  label: string
  placeholder?: string
  // The field's name in the submitted data.
  name?: string
  submitLabel: string
  onSubmit?: FormEventHandler<HTMLFormElement>
}

export type HeroProps = {
  id?: string
  surface?: Surface
  variation?: HeroVariation
  // A short label above the title, drawn as a primary Badge with a dot.
  badge?: string
  eyebrow?: string
  title: string
  description?: string
  headingLevel?: "h1" | "h2"
  primaryAction?: Action
  secondaryAction?: Action
  // The image of "full-width" (below the intro) and "split" (beside it).
  image?: ImageAsset
  // The sign-up form of "email". It takes the place of the actions.
  form?: HeroEmailForm
  // The numbers of "stats", in a row below the intro.
  stats?: Stat[]
}

export function Hero({
  id,
  surface = "page",
  variation = "full-width",
  headingLevel = "h2",
  badge,
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  image,
  form,
  stats,
}: HeroProps) {
  const headingId = useId()
  const centered = variation !== "split"
  const showActions = variation !== "email"

  // The actions are drawn here rather than by SectionHeader because they fill the width on mobile.
  const intro = (
    <div className={cx("flex flex-col gap-24", centered ? "items-center" : "items-start")}>
      {badge && variation !== "compact" && (
        <Badge leading="dot" tone="primary">
          {badge}
        </Badge>
      )}
      <SectionHeader
        align={centered ? "center" : "left"}
        className={centered ? "w-full" : undefined}
        description={description}
        eyebrow={eyebrow}
        headingId={headingId}
        headingLevel={headingLevel}
        headingSize={variation === "compact" ? "h1" : "display"}
        title={title}
      />
      {showActions && (primaryAction || secondaryAction) && (
        <div className="flex w-full flex-col gap-12 md:w-auto md:flex-row">
          {primaryAction && (
            <Button className="w-full md:w-auto" href={primaryAction.href} size="large" variant={primaryAction.variant}>
              {primaryAction.label}
            </Button>
          )}
          {secondaryAction && (
            <Button
              className="w-full md:w-auto"
              href={secondaryAction.href}
              size="large"
              variant={secondaryAction.variant ?? "secondary"}
            >
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
      {variation === "email" && form && <EmailForm form={form} />}
    </div>
  )

  return (
    <Section aria-labelledby={headingId} id={id} padding={variation === "compact" ? "compact" : "default"} surface={surface}>
      {variation === "split" ? (
        <div className="grid items-center gap-32 md:grid-cols-2 md:gap-72">
          {intro}
          {image && <Media className="aspect-19/14 md:aspect-4/3" image={image} priority ratio="auto" />}
        </div>
      ) : (
        <div className="flex flex-col gap-32 md:gap-48">
          {intro}
          {variation === "full-width" && image && (
            <Media className="aspect-16/15 md:aspect-2/1" image={image} priority ratio="auto" />
          )}
          {variation === "stats" && stats && stats.length > 0 && (
            <dl className="grid gap-24 md:grid-flow-col md:auto-cols-fr">
              {stats.map((stat) => (
                <div className="flex flex-col-reverse gap-4" key={stat.label}>
                  <dt className="type-body-m text-text-secondary">
                    {stat.label}
                    {stat.description && <span className="mt-4 block type-body-s">{stat.description}</span>}
                  </dt>
                  <dd className="type-h1">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      )}
    </Section>
  )
}

function EmailForm({ form }: { form: HeroEmailForm }) {
  return (
    <form
      action={form.action}
      className="flex w-full max-w-lg flex-col gap-12 md:flex-row md:items-end"
      method={form.method ?? "post"}
      onSubmit={form.onSubmit}
    >
      <Input
        autoComplete="email"
        className="md:flex-1"
        label={form.label}
        name={form.name ?? "email"}
        placeholder={form.placeholder}
        required
        type="email"
      />
      <Button className="w-full md:w-auto" type="submit">
        {form.submitLabel}
      </Button>
    </form>
  )
}
