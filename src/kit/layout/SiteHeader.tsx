import { useEffect, useId, useRef, useState } from "react"
import { type Action, Button, Divider, cx } from "../ds"
import type { LinkItem } from "../blocks/types"

export const siteHeaderVariations = ["standard", "sticky", "transparent"] as const
export type SiteHeaderVariation = (typeof siteHeaderVariations)[number]

// A group of links inside a mega menu panel.
export type NavColumn = {
  title: string
  links: LinkItem[]
}

// A top-level link, or (with columns) a button that opens a mega menu panel.
export type NavItem = {
  label: string
  href?: string
  columns?: NavColumn[]
}

export type SiteHeaderProps = {
  // standard: in the page flow. sticky: stays at the top and gains a raised background once the page scrolls.
  // transparent: no background, light text, laid over the first block of the page (a dark hero).
  variation?: SiteHeaderVariation
  brandName: string
  homeHref?: string
  items: NavItem[]
  secondaryAction?: Action
  primaryAction?: Action
  navLabel?: string
  openMenuLabel?: string
  closeMenuLabel?: string
  // Mobile menu open on first render (for previews).
  defaultOpen?: boolean
  // Label of the mega menu panel open on first render (for previews).
  defaultMenu?: string
}

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-")

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"

function useScrolled(enabled: boolean) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    if (!enabled) return
    const update = () => setScrolled(window.scrollY > 0)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [enabled])
  return scrolled
}

function MegaPanel({ columns, id, label }: { columns: NavColumn[]; id: string; label: string }) {
  return (
    <div id={id} className="flex flex-col gap-24">
      <Divider />
      <div className="grid gap-32 md:auto-cols-fr md:grid-flow-col md:gap-48">
        {columns.map((column) => (
          <div key={column.title} className="flex flex-col items-start gap-8">
            <p className="type-preheader text-text-secondary">{column.title}</p>
            <ul aria-label={`${label}: ${column.title}`} className="flex flex-col items-start gap-8">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Button href={link.href} variant="link">
                    {link.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SiteHeader({
  variation = "standard",
  brandName,
  homeHref = "/",
  items,
  secondaryAction,
  primaryAction,
  navLabel = "Main",
  openMenuLabel = "Open menu",
  closeMenuLabel = "Close menu",
  defaultOpen = false,
  defaultMenu,
}: SiteHeaderProps) {
  const [open, setOpen] = useState(defaultOpen)
  const [menu, setMenu] = useState<string | undefined>(defaultMenu)
  const scrolled = useScrolled(variation === "sticky")
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const mobileId = useId()

  // Escape closes whatever is open and returns focus to the control that opened it; a click outside closes the mega menu.
  useEffect(() => {
    if (!open && !menu) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (menu) {
        const triggers = headerRef.current?.querySelectorAll<HTMLElement>('[aria-expanded="true"]:not([aria-label])') ?? []
        Array.from(triggers).find((trigger) => trigger.offsetParent !== null)?.focus()
        setMenu(undefined)
      } else {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onPointer = (event: PointerEvent) => {
      if (menu && !headerRef.current?.contains(event.target as Node)) setMenu(undefined)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [open, menu])

  // Over a hero the bar has no fill; with a panel open it needs one to stay readable.
  const overlay = variation === "transparent" && !open && !menu
  const activeItem = items.find((item) => item.label === menu && item.columns)

  const surface = overlay
    ? "bg-transparent text-inverse-text"
    : variation === "sticky" && scrolled
      ? "border-b border-border-default bg-surface-raised text-text-primary shadow-overlay"
      : cx("bg-bg-default text-text-primary", variation === "sticky" && "border-b border-transparent")

  const position =
    variation === "sticky" ? "sticky top-0 z-40" : variation === "transparent" ? "absolute inset-x-0 top-0 z-40" : "relative z-40"

  return (
    <header
      ref={headerRef}
      className={cx(position, surface, "px-layout-margin py-16 transition-colors motion-reduce:transition-none")}
      data-tone={overlay ? "dark" : "light"}
      // Focus leaving the header closes the mega menu.
      onBlur={(event) => {
        if (menu && !event.currentTarget.contains(event.relatedTarget as Node)) setMenu(undefined)
      }}
    >
      <div className="mx-auto flex max-w-content flex-col gap-16 md:gap-24">
        <div className="flex items-center justify-between gap-16">
          <a href={homeHref} className={cx("rounded-sm type-h5", focusRing)}>
            {brandName}
          </a>

          <nav aria-label={navLabel} className="hidden md:block">
            <ul className={cx("flex items-center", overlay ? "gap-32" : "gap-4")}>
              {items.map((item) => {
                const expanded = menu === item.label
                if (item.columns) {
                  return (
                    <li key={item.label}>
                      {overlay ? (
                        <button
                          aria-controls={panelId}
                          aria-expanded={expanded}
                          className={cx("rounded-sm type-label-m hover:underline", focusRing, "outline-inverse-border")}
                          onClick={() => setMenu(expanded ? undefined : item.label)}
                          type="button"
                        >
                          {item.label}
                        </button>
                      ) : (
                        <Button
                          aria-controls={panelId}
                          aria-expanded={expanded}
                          onClick={() => setMenu(expanded ? undefined : item.label)}
                          variant="ghost"
                        >
                          {item.label}
                        </Button>
                      )}
                    </li>
                  )
                }
                return (
                  <li key={item.label}>
                    {overlay ? (
                      <a className={cx("rounded-sm type-label-m hover:underline", focusRing, "outline-inverse-border")} href={item.href}>
                        {item.label}
                      </a>
                    ) : (
                      <Button href={item.href ?? "#"} variant="ghost">
                        {item.label}
                      </Button>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-8">
            {secondaryAction ? (
              <span className="hidden md:inline-flex">
                {overlay ? (
                  <a
                    className={cx("rounded-sm px-16 type-label-m hover:underline", focusRing, "outline-inverse-border")}
                    href={secondaryAction.href}
                  >
                    {secondaryAction.label}
                  </a>
                ) : (
                  <Button href={secondaryAction.href} variant={secondaryAction.variant ?? "ghost"}>
                    {secondaryAction.label}
                  </Button>
                )}
              </span>
            ) : null}
            {primaryAction ? (
              <span className="hidden md:inline-flex">
                <Button href={primaryAction.href} variant={primaryAction.variant ?? "primary"}>
                  {primaryAction.label}
                </Button>
              </span>
            ) : null}
            <Button
              aria-controls={mobileId}
              aria-expanded={open}
              aria-label={open ? closeMenuLabel : openMenuLabel}
              className="md:hidden"
              icon={open ? "close" : "menu"}
              iconOnly
              onClick={() => setOpen(!open)}
              ref={toggleRef}
              size="large"
              variant="ghost"
            />
          </div>
        </div>

        {activeItem?.columns ? (
          <div className="hidden md:block">
            <MegaPanel columns={activeItem.columns} id={panelId} label={activeItem.label} />
          </div>
        ) : null}

        {open ? (
          <nav aria-label={navLabel} className="flex flex-col gap-16 md:hidden" id={mobileId}>
            <Divider />
            <ul className="flex flex-col items-start gap-4">
              {items.map((item) =>
                item.columns ? (
                  <li key={item.label} className="flex w-full flex-col items-start gap-16">
                    <Button
                      aria-controls={`${mobileId}-${slug(item.label)}`}
                      aria-expanded={menu === item.label}
                      icon={menu === item.label ? "keyboard-arrow-up" : "keyboard-arrow-down"}
                      iconPosition="right"
                      onClick={() => setMenu(menu === item.label ? undefined : item.label)}
                      size="large"
                      variant="ghost"
                    >
                      {item.label}
                    </Button>
                    {menu === item.label ? (
                      <div className="px-24 pb-16" id={`${mobileId}-${slug(item.label)}`}>
                        <MegaPanelMobile columns={item.columns} label={item.label} />
                      </div>
                    ) : null}
                  </li>
                ) : (
                  <li key={item.label}>
                    <Button href={item.href ?? "#"} size="large" variant="ghost">
                      {item.label}
                    </Button>
                  </li>
                ),
              )}
            </ul>
            {secondaryAction ? (
              <Button className="w-full" href={secondaryAction.href} size="large" variant="secondary">
                {secondaryAction.label}
              </Button>
            ) : null}
            {primaryAction ? (
              <Button className="w-full" href={primaryAction.href} size="large" variant={primaryAction.variant ?? "primary"}>
                {primaryAction.label}
              </Button>
            ) : null}
          </nav>
        ) : null}
      </div>
    </header>
  )
}

// In the mobile menu a mega menu item lists its columns as labelled groups, no second tap needed.
function MegaPanelMobile({ columns, label }: { columns: NavColumn[]; label: string }) {
  return (
    <div className="flex flex-col gap-32">
      {columns.map((column) => (
        <div key={column.title} className="flex flex-col items-start gap-8">
          <p className="type-preheader text-text-secondary">{column.title}</p>
          <ul aria-label={`${label}: ${column.title}`} className="flex flex-col items-start gap-8">
            {column.links.map((link) => (
              <li key={link.href}>
                <Button href={link.href} variant="link">
                  {link.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
