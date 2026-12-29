import { useEffect, useId, useRef, useState } from "react"
import { Button, Modal, Toggle, cx, useContained } from "../ds"

export const cookieConsentVariations = ["top-bar", "bottom-bar", "modal", "preferences"] as const
export type CookieConsentVariation = (typeof cookieConsentVariations)[number]

export type CookieCategory = {
  id: string
  label: string
  description?: string
  // Always on and not switchable (the cookies the site needs to work).
  required?: boolean
}

// What the visitor chose, by category id.
export type CookieChoices = Record<string, boolean>

export type CookieConsentLabels = {
  manage: string
  reject: string
  accept: string
  save: string
  revisit: string
}

export type CookieConsentProps = {
  // top-bar and bottom-bar: a fixed bar. modal: a dialog over the page. preferences: the dialog opens on the category switches.
  variation?: CookieConsentVariation
  title: string
  description: string
  categories: CookieCategory[]
  labels?: Partial<CookieConsentLabels>
  // Where the choice is kept in localStorage.
  storageKey?: string
  // Called with the choice on load (when one is stored) and whenever it changes. Load non-essential scripts from here.
  onChange?: (choices: CookieChoices) => void
  // After a choice, a floating "Cookie settings" button reopens the switches.
  showRevisit?: boolean
  // Ask on first render even if a choice is stored (for previews). Defaults to asking only when nothing is stored.
  defaultOpen?: boolean
}

const defaultLabels: CookieConsentLabels = {
  manage: "Manage",
  reject: "Reject",
  accept: "Accept all",
  save: "Save preferences",
  revisit: "Cookie settings",
}

type Stored = { choices: CookieChoices; savedAt: string }

function readStored(key: string): Stored | null {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as Stored) : null
  } catch {
    return null
  }
}

function writeStored(key: string, choices: CookieChoices) {
  try {
    window.localStorage.setItem(key, JSON.stringify({ choices, savedAt: new Date().toISOString() }))
  } catch {
    // Storage blocked: the choice holds for this page view only.
  }
}

const allTo = (categories: CookieCategory[], value: boolean): CookieChoices =>
  Object.fromEntries(categories.map((category) => [category.id, category.required ? true : value]))

type View = "closed" | "prompt" | "preferences"

export function CookieConsent({
  variation = "bottom-bar",
  title,
  description,
  categories,
  labels: labelOverrides,
  storageKey = "cookie-consent",
  onChange,
  showRevisit = true,
  defaultOpen,
}: CookieConsentProps) {
  const labels = { ...defaultLabels, ...labelOverrides }
  const contained = useContained()
  const firstView: View = variation === "preferences" ? "preferences" : "prompt"
  const [stored] = useState(() => readStored(storageKey))
  const [view, setView] = useState<View>(() => ((defaultOpen ?? !stored) ? firstView : "closed"))
  const [choices, setChoices] = useState<CookieChoices>(() => ({ ...allTo(categories, false), ...stored?.choices }))
  const [shown, setShown] = useState(false)
  const titleId = useId()
  const descriptionId = useId()
  const revisitRef = useRef<HTMLDivElement>(null)
  const [hasChoice, setHasChoice] = useState(() => stored !== null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  // A stored choice applies as soon as the page loads.
  useEffect(() => {
    if (stored) onChangeRef.current?.(stored.choices)
  }, [stored])

  // The top bar slides down after its first paint (instantly under reduced motion).
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setShown(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const inDialog = view === "preferences" || (view === "prompt" && variation === "modal")

  const commit = (next: CookieChoices) => {
    setChoices(next)
    writeStored(storageKey, next)
    onChangeRef.current?.(next)
    setHasChoice(true)
    setView("closed")
    // Focus would otherwise drop to the body when the prompt goes away.
    window.requestAnimationFrame(() => revisitRef.current?.querySelector("button")?.focus())
  }

  const actions = (
    <div className="flex w-full flex-col gap-8 md:w-auto md:flex-row">
      <Button className="w-full md:w-auto" onClick={() => setView("preferences")} variant="ghost">
        {labels.manage}
      </Button>
      <Button className="w-full md:w-auto" onClick={() => commit(allTo(categories, false))} variant="secondary">
        {labels.reject}
      </Button>
      <Button className="w-full md:w-auto" onClick={() => commit(allTo(categories, true))}>
        {labels.accept}
      </Button>
    </div>
  )

  const intro = (
    <div className="flex flex-1 flex-col gap-4">
      <h2 className="type-h6" id={titleId}>
        {title}
      </h2>
      <p className="type-body-s text-text-secondary" id={descriptionId}>
        {description}
      </p>
    </div>
  )

  const bar = view === "prompt" && (variation === "top-bar" || variation === "bottom-bar")

  const switches =
    view === "preferences" ? (
      <form
        className="flex flex-col gap-16"
        method="dialog"
        onSubmit={(event) => {
          event.preventDefault()
          commit(choices)
        }}
      >
        <ul className="flex flex-col gap-12">
          {categories.map((category) => (
            <li key={category.id} className="flex items-center justify-between gap-16">
              <span aria-hidden="true" className="flex flex-col">
                <span className="type-label-m text-text-primary">{category.label}</span>
                {category.description ? <span className="type-body-s text-text-secondary">{category.description}</span> : null}
              </span>
              <Toggle
                checked={category.required ? true : Boolean(choices[category.id])}
                disabled={category.required}
                hideLabel
                label={category.label}
                onCheckedChange={(value) => setChoices({ ...choices, [category.id]: value })}
              />
            </li>
          ))}
        </ul>
        <Button className="w-full" type="submit">
          {labels.save}
        </Button>
      </form>
    ) : (
      actions
    )

  const revisit = (
    <Button icon="settings" onClick={() => setView("preferences")} size="small" variant="secondary">
      {labels.revisit}
    </Button>
  )

  // In the library: the same bar, dialog and revisit button, drawn in a frame that stands in for the page.
  if (contained) {
    return (
      <div className="px-layout-margin py-24" data-tone="light">
        <div className="mx-auto flex max-w-content flex-col overflow-clip rounded-lg border border-border-default bg-bg-subtle text-text-primary">
          {bar && variation === "top-bar" ? (
            <section
              aria-describedby={descriptionId}
              aria-labelledby={titleId}
              className="border-b border-border-default bg-surface-raised px-24 py-16"
            >
              <div className="flex flex-col items-start gap-16 md:flex-row md:items-center md:gap-32">
                {intro}
                {actions}
              </div>
            </section>
          ) : null}
          {inDialog ? (
            <div className="flex justify-center bg-overlay-scrim px-16 py-48">
              <section
                aria-describedby={descriptionId}
                aria-labelledby={titleId}
                className="flex w-full max-w-lg flex-col gap-16 rounded-lg bg-surface-raised p-24 shadow-overlay"
                role="dialog"
              >
                <h2 className="type-h6" id={titleId}>
                  {title}
                </h2>
                <p className="type-body-s text-text-secondary" id={descriptionId}>
                  {description}
                </p>
                {switches}
              </section>
            </div>
          ) : (
            <div aria-hidden="true" className="py-120" />
          )}
          {bar && variation === "bottom-bar" ? (
            <section aria-describedby={descriptionId} aria-labelledby={titleId} className="px-24 pb-24">
              <div className="flex flex-col items-start gap-16 rounded-lg border border-border-default bg-surface-raised p-24 shadow-overlay md:flex-row md:items-center md:gap-32">
                {intro}
                {actions}
              </div>
            </section>
          ) : null}
          {view === "closed" && showRevisit ? (
            <div className="px-24 pb-24" ref={revisitRef}>
              {revisit}
            </div>
          ) : null}
        </div>
      </div>
    )
  }

  return (
    <>
      {bar && variation === "top-bar" ? (
        <section
          aria-describedby={descriptionId}
          aria-labelledby={titleId}
          className={cx(
            "fixed inset-x-0 top-0 z-50 border-b border-border-default bg-surface-raised px-layout-margin py-16 text-text-primary transition-transform duration-300 motion-reduce:transition-none",
            shown ? "translate-y-0" : "-translate-y-full",
          )}
          data-tone="light"
        >
          <div className="mx-auto flex max-w-content flex-col items-start gap-16 md:flex-row md:items-center md:gap-32">
            {intro}
            {actions}
          </div>
        </section>
      ) : null}

      {bar && variation === "bottom-bar" ? (
        <section
          aria-describedby={descriptionId}
          aria-labelledby={titleId}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-layout-margin pb-24"
          data-tone="light"
        >
          <div className="pointer-events-auto mx-auto flex max-w-content flex-col items-start gap-16 rounded-lg border border-border-default bg-surface-raised p-24 text-text-primary shadow-overlay md:flex-row md:items-center md:gap-32">
            {intro}
            {actions}
          </div>
        </section>
      ) : null}

      <Modal
        // Escape leaves the switches without saving; the first prompt waits for a choice.
        onClose={() => {
          if (view === "preferences" && hasChoice) setView("closed")
          else if (view === "preferences" && variation !== "preferences") setView("prompt")
        }}
        open={inDialog}
        headingSize="h6"
        showClose={false}
        size="medium"
        title={title}
      >
        {inDialog ? (
          <>
            <p className="type-body-s">{description}</p>
            {switches}
          </>
        ) : null}
      </Modal>

      {view === "closed" && showRevisit ? (
        <div className="fixed bottom-24 left-layout-margin z-40" data-tone="light" ref={revisitRef}>
          {revisit}
        </div>
      ) : null}
    </>
  )
}
