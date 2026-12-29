import { type FormEvent, useId, useState } from "react"

import { Badge, Button, Heading, type ImageAsset, Input, Media, Modal, Reveal, Section, type Surface, cx } from "../ds"

export const newsletterSignupVariations = ["inline", "card", "incentive", "strip", "modal"] as const
export type NewsletterSignupVariation = (typeof newsletterSignupVariations)[number]

// The email form. It submits natively to action; onSubmit runs first and may call preventDefault to handle it in
// the browser instead.
export type NewsletterForm = {
  action: string
  method?: "get" | "post"
  // The submitted field name.
  name?: string
  label: string
  placeholder?: string
  submitLabel: string
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void
}

export type NewsletterSignupProps = {
  id?: string
  // Each variation has the surface of its Figma frame by default (inline and card subtle, strip inverse, others page).
  surface?: Surface
  variation?: NewsletterSignupVariation
  title: string
  description?: string
  headingLevel?: "h2" | "h3"
  form: NewsletterForm
  // Incentive only: the badge above the title ("Free guide") and the image on the left.
  badge?: string
  image?: ImageAsset
  // Modal only: the button that opens the dialog. defaultOpen shows it open at first render, for previews; on a
  // live page open it from a person's action.
  triggerLabel?: string
  defaultOpen?: boolean
}

const defaultSurfaces: Record<NewsletterSignupVariation, Surface> = {
  inline: "subtle",
  card: "subtle",
  incentive: "page",
  strip: "inverse",
  modal: "page",
}

function EmailForm({ form, hideLabel = false, className }: { form: NewsletterForm; hideLabel?: boolean; className?: string }) {
  return (
    <form
      action={form.action}
      className={cx("flex w-full flex-col gap-12 text-left md:flex-row", hideLabel ? "md:items-center" : "md:items-end", className)}
      method={form.method ?? "post"}
      onSubmit={form.onSubmit}
    >
      <Input
        autoComplete="email"
        className="md:flex-1"
        hideLabel={hideLabel}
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

export function NewsletterSignup({
  id,
  surface,
  variation = "inline",
  headingLevel = "h2",
  title,
  description,
  form,
  badge,
  image,
  triggerLabel,
  defaultOpen = false,
}: NewsletterSignupProps) {
  const headingId = useId()
  const tone = surface ?? defaultSurfaces[variation]
  const [open, setOpen] = useState(defaultOpen)

  if (variation === "strip") {
    const StripTitle = headingLevel
    return (
      <Section aria-labelledby={headingId} id={id} padding="strip" surface={tone}>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between md:gap-32">
          <StripTitle className="type-label-l" id={headingId}>
            {title}
          </StripTitle>
          <EmailForm className="md:max-w-lg" form={form} hideLabel />
        </div>
      </Section>
    )
  }

  if (variation === "inline") {
    return (
      <Section aria-labelledby={headingId} id={id} padding="compact" surface={tone}>
        <div className="flex flex-col gap-32 md:flex-row md:items-center md:gap-72">
          <div className="flex flex-col gap-8 md:flex-1">
            <Heading as={headingLevel} id={headingId} size="h3">
              {title}
            </Heading>
            {description ? <p className="type-body-m text-text-secondary on-dark:text-inverse-text-hover">{description}</p> : null}
          </div>
          <EmailForm className="md:flex-1" form={form} />
        </div>
      </Section>
    )
  }

  if (variation === "modal") {
    return (
      <Section aria-labelledby={headingId} id={id} surface={tone}>
        <div className="flex justify-center">
          <Button onClick={() => setOpen(true)} size="large">
            {triggerLabel ?? title}
          </Button>
        </div>
        <Modal onClose={() => setOpen(false)} open={open} size="medium" title={title} titleLayout="stacked">
          {/* The dialog is labelled by its own title; this heading id names the section for the trigger. */}
          <span className="sr-only" id={headingId}>
            {title}
          </span>
          {description ? <p className="text-center">{description}</p> : null}
          <EmailForm form={form} />
        </Modal>
      </Section>
    )
  }

  if (variation === "incentive") {
    return (
      <Section aria-labelledby={headingId} id={id} surface={tone}>
        <Reveal>
          <div className="flex flex-col gap-24 md:flex-row md:items-center md:gap-72">
            <Media className="aspect-15/8 md:flex-1 md:aspect-video" image={image ?? { alt: "" }} ratio="auto" />
            <div className="flex flex-col items-start gap-16 md:flex-1">
              {badge ? <Badge tone="primary">{badge}</Badge> : null}
              <Heading as={headingLevel} id={headingId} size="h3">
                {title}
              </Heading>
              {description ? <p className="type-body-m text-text-secondary on-dark:text-inverse-text-hover">{description}</p> : null}
              <EmailForm form={form} />
            </div>
          </div>
        </Reveal>
      </Section>
    )
  }

  // card
  return (
    <Section aria-labelledby={headingId} id={id} surface={tone}>
      <Reveal>
        <div className="mx-auto flex max-w-2xl flex-col gap-24 rounded-xl border border-border-default bg-surface p-24 text-text-primary md:p-48" data-tone="light">
          <div className="flex flex-col gap-8 text-center">
            <Heading as={headingLevel} id={headingId} size="h3">
              {title}
            </Heading>
            {description ? <p className="type-body-m text-text-secondary">{description}</p> : null}
          </div>
          <EmailForm form={form} />
        </div>
      </Reveal>
    </Section>
  )
}
