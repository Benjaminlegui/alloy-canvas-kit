import { useEffect, useId, useRef, useState } from "react"
import { Button, type IconName, cx } from "../ds"

export const socialShareVariations = ["inline", "floating", "counts"] as const
export type SocialShareVariation = (typeof socialShareVariations)[number]

export type ShareTarget = {
  // The accessible name of the icon button ("Share on LinkedIn").
  label: string
  // The network's share URL with the page's canonical link, built by the site (no third-party scripts).
  href: string
  icon: IconName
  // Shown by the counts variation.
  count?: number
}

export type CopyLink = {
  label: string
  copiedLabel: string
  // Defaults to the current page.
  url?: string
}

export type SocialShareProps = {
  // inline: a row at the end of a post. floating: a vertical bar that sticks beside the article. counts: the row with share counts.
  variation?: SocialShareVariation
  title: string
  targets: ShareTarget[]
  // A "Copy link" button after the icons (inline and counts).
  copyLink?: CopyLink
  locale?: string
  className?: string
}

const external = (href: string) => /^https?:/.test(href)

function CopyLinkButton({ copyLink }: { copyLink: CopyLink }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  return (
    <>
      <Button
        icon={copied ? "check" : "link"}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(copyLink.url ?? window.location.href)
            setCopied(true)
            window.clearTimeout(timer.current)
            timer.current = window.setTimeout(() => setCopied(false), 2000)
          } catch {
            // Clipboard blocked (insecure context or denied): nothing to announce.
          }
        }}
        variant="ghost"
      >
        {copied ? copyLink.copiedLabel : copyLink.label}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? copyLink.copiedLabel : ""}
      </span>
    </>
  )
}

export function SocialShare({ variation = "inline", title, targets, copyLink, locale, className }: SocialShareProps) {
  const titleId = useId()
  const format = new Intl.NumberFormat(locale, { notation: "compact" })

  const button = (target: ShareTarget, withCount: boolean) => (
    <Button
      aria-label={withCount && target.count !== undefined ? `${target.label} (${format.format(target.count)})` : target.label}
      href={target.href}
      icon={target.icon}
      iconOnly
      rel={external(target.href) ? "noopener noreferrer" : undefined}
      target={external(target.href) ? "_blank" : undefined}
      variant="secondary"
    />
  )

  if (variation === "floating") {
    return (
      <aside
        aria-label={title}
        className={cx(
          "flex w-fit gap-8 self-start rounded-lg border border-border-default bg-surface-raised p-8 shadow-overlay md:sticky md:top-96 md:flex-col",
          className,
        )}
      >
        {targets.map((target) => (
          <span key={target.href} className="flex">
            {button(target, false)}
          </span>
        ))}
      </aside>
    )
  }

  const counts = variation === "counts"
  return (
    <div aria-labelledby={titleId} className={cx("flex flex-col items-start gap-12 md:flex-row md:flex-wrap md:items-center md:gap-16", className)} role="group">
      <p className="type-label-l" id={titleId}>
        {title}
      </p>
      <ul className={cx("flex flex-wrap items-center", counts ? "gap-16" : "gap-8")}>
        {targets.map((target) => (
          <li key={target.href} className="flex items-center gap-4">
            {button(target, counts)}
            {counts && target.count !== undefined ? (
              <span aria-hidden="true" className="type-label-m text-text-secondary">
                {format.format(target.count)}
              </span>
            ) : null}
          </li>
        ))}
      </ul>
      {copyLink ? (
        <div className="mt-4 md:mt-0">
          <CopyLinkButton copyLink={copyLink} />
        </div>
      ) : null}
    </div>
  )
}
