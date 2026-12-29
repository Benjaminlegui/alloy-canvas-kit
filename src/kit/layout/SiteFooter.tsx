import { type FormEvent, useId } from "react"
import { Button, Divider, Heading, type IconName, Input, type Surface, cx, isDarkSurface } from "../ds"
import type { LinkItem } from "../blocks/types"

export const siteFooterVariations = ["standard", "minimal", "newsletter"] as const
export type SiteFooterVariation = (typeof siteFooterVariations)[number]

export type FooterColumn = {
  title: string
  links: LinkItem[]
}

export type SocialLink = {
  // The accessible name of the icon link ("Acme on LinkedIn").
  label: string
  href: string
  icon: IconName
}

export type FooterNewsletter = {
  title: string
  description?: string
  fieldLabel: string
  placeholder?: string
  submitLabel: string
  // Where the form posts. Wire the signup endpoint here, or handle it in onSubmit.
  action?: string
  method?: "get" | "post"
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void
}

export type SiteFooterProps = {
  // standard: brand + link columns. minimal: brand and one row of links. newsletter: standard with a signup row on top.
  variation?: SiteFooterVariation
  // Dark surfaces (inverse, brand-strong, teal, umber) switch links and icon buttons to their inverse colors.
  surface?: Surface
  brandName: string
  homeHref?: string
  tagline?: string
  // Link columns (standard and newsletter).
  columns?: FooterColumn[]
  // The single row of links (minimal).
  links?: LinkItem[]
  social?: SocialLink[]
  copyright: string
  newsletter?: FooterNewsletter
  navLabel?: string
}

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring on-dark:focus-visible:outline-inverse-border"

function FooterLink({ link }: { link: LinkItem }) {
  return (
    <Button href={link.href} size="small" variant="link">
      {link.label}
    </Button>
  )
}

export function SiteFooter({
  variation = "standard",
  surface = "subtle",
  brandName,
  homeHref = "/",
  tagline,
  columns = [],
  links = [],
  social = [],
  copyright,
  newsletter,
  navLabel = "Footer",
}: SiteFooterProps) {
  const dark = isDarkSurface(surface)
  const newsletterHeadingId = useId()
  const minimal = variation === "minimal"

  const brand = (
    <a className={cx("self-start rounded-sm type-h5", focusRing)} href={homeHref}>
      {brandName}
    </a>
  )

  return (
    <footer className={cx(`surface-${surface}`, "px-layout-margin", minimal ? "py-32" : "py-48")} data-tone={dark ? "dark" : "light"}>
      <div className={cx("mx-auto flex max-w-content flex-col", minimal ? "gap-24" : "gap-32 md:gap-48")}>
        {variation === "newsletter" && newsletter ? (
          <>
            <section aria-labelledby={newsletterHeadingId} className="flex flex-col gap-32 md:flex-row md:items-center md:gap-48">
              <div className="flex flex-1 flex-col gap-4">
                <Heading as="h2" id={newsletterHeadingId} size="h4">
                  {newsletter.title}
                </Heading>
                {newsletter.description ? (
                  <p className="type-body-s text-text-secondary on-dark:text-inverse-text-hover">{newsletter.description}</p>
                ) : null}
              </div>
              <form
                action={newsletter.action}
                className="flex flex-1 flex-col gap-12 md:flex-row md:items-end"
                method={newsletter.method ?? "post"}
                onSubmit={newsletter.onSubmit}
              >
                <Input
                  autoComplete="email"
                  className="flex-1"
                  label={newsletter.fieldLabel}
                  name="email"
                  placeholder={newsletter.placeholder}
                  required
                  type="email"
                />
                <Button type="submit">{newsletter.submitLabel}</Button>
              </form>
            </section>
            {dark ? null : <Divider />}
          </>
        ) : null}

        {minimal ? (
          <div className="flex flex-col gap-16 md:flex-row md:items-center md:justify-between">
            {brand}
            {links.length ? (
              <nav aria-label={navLabel}>
                <ul className="flex flex-wrap gap-x-12 gap-y-8 md:gap-x-24">
                  {links.map((link) => (
                    <li key={link.href}>
                      <FooterLink link={link} />
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        ) : (
          <div className="grid gap-32 md:auto-cols-fr md:grid-flow-col md:gap-24">
            <div className="flex flex-col gap-8">
              {brand}
              {tagline ? <p className="type-body-s text-text-secondary on-dark:text-inverse-text-hover">{tagline}</p> : null}
            </div>
            {columns.length ? (
              // The columns join the brand column in one grid on desktop.
              <nav aria-label={navLabel} className="contents">
                {columns.map((column) => (
                  <div key={column.title} className="flex flex-col items-start gap-4">
                    <h2 className="type-label-m text-text-primary on-dark:text-inverse-text">{column.title}</h2>
                    <ul className="flex flex-col items-start gap-4">
                      {column.links.map((link) => (
                        <li key={link.href}>
                          <FooterLink link={link} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            ) : null}
          </div>
        )}

        {dark ? null : <Divider />}

        <div className="flex items-center justify-between gap-16">
          <p className="type-caption text-text-secondary on-dark:text-inverse-text-hover">{copyright}</p>
          {social.length ? (
            <ul className="flex items-center gap-4">
              {social.map((item) => (
                <li key={item.href}>
                  <Button aria-label={item.label} href={item.href} icon={item.icon} iconOnly size="small" variant="ghost" />
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
