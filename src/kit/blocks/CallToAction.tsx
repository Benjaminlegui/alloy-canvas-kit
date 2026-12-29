import { type FormEvent, useId } from "react"

import { type Action, Button, Heading, Input, type ImageAsset, Media, Reveal, Section, SectionHeader, type Surface } from "../ds"

export const callToActionVariations = ["banner", "split", "centered", "inline", "email"] as const
export type CallToActionVariation = (typeof callToActionVariations)[number]

// The email field of the "email" variation. The form submits natively to action; onSubmit runs first and may call
// preventDefault to handle it in the browser instead.
export type CallToActionForm = {
  action: string
  method?: "get" | "post"
  // The submitted field name.
  name?: string
  label: string
  placeholder?: string
  submitLabel: string
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void
}

export type CallToActionProps = {
  id?: string
  // Each variation has the surface of its Figma frame by default (banner inverse, inline sand, email mint, others page).
  surface?: Surface
  variation?: CallToActionVariation
  title: string
  description?: string
  headingLevel?: "h2" | "h3"
  primaryAction?: Action
  secondaryAction?: Action
  // Split only.
  image?: ImageAsset
  // Email only; replaces the actions.
  form?: CallToActionForm
}

const defaultSurfaces: Record<CallToActionVariation, Surface> = {
  banner: "inverse",
  split: "page",
  centered: "page",
  inline: "sand",
  email: "mint",
}

export function CallToAction({
  id,
  surface,
  variation = "banner",
  headingLevel = "h2",
  title,
  description,
  primaryAction,
  secondaryAction,
  image,
  form,
}: CallToActionProps) {
  const headingId = useId()
  const tone = surface ?? defaultSurfaces[variation]

  if (variation === "inline") {
    return (
      <Section aria-labelledby={headingId} id={id} padding="small" surface={tone}>
        <div className="flex flex-col items-start gap-16 md:flex-row md:items-center md:justify-between">
          <Heading as={headingLevel} id={headingId} size="h4">
            {title}
          </Heading>
          {primaryAction ? (
            <Button className="shrink-0" href={primaryAction.href} variant={primaryAction.variant}>
              {primaryAction.label}
            </Button>
          ) : null}
        </div>
      </Section>
    )
  }

  if (variation === "split") {
    return (
      <Section aria-labelledby={headingId} id={id} surface={tone}>
        <Reveal>
          <div className="flex flex-col gap-32 md:flex-row md:items-center md:gap-72">
            <Media className="aspect-5/3 md:flex-1 md:aspect-3/2" image={image ?? { alt: "" }} ratio="auto" />
            <SectionHeader
              className="md:flex-1"
              description={description}
              headingId={headingId}
              headingLevel={headingLevel}
              headingSize="h2"
              primaryAction={primaryAction}
              secondaryAction={secondaryAction}
              title={title}
            />
          </div>
        </Reveal>
      </Section>
    )
  }

  return (
    <Section aria-labelledby={headingId} id={id} surface={tone}>
      <Reveal>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-24">
          <SectionHeader
            align="center"
            description={description}
            headingId={headingId}
            headingLevel={headingLevel}
            headingSize="h2"
            primaryAction={variation === "email" ? undefined : primaryAction}
            secondaryAction={variation === "email" ? undefined : secondaryAction}
            title={title}
          />
          {variation === "email" && form ? <EmailForm form={form} /> : null}
        </div>
      </Reveal>
    </Section>
  )
}

function EmailForm({ form }: { form: CallToActionForm }) {
  return (
    <form
      action={form.action}
      className="flex w-full max-w-lg flex-col gap-12 text-left md:flex-row md:items-end"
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
      <Button type="submit">{form.submitLabel}</Button>
    </form>
  )
}
