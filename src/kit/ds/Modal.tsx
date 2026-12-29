import { type ReactNode, useEffect, useId, useRef } from "react"

import { Button } from "./Button"
import { cx } from "./cx"
import { Heading, type HeadingSize } from "./Heading"
import { Icon } from "./Icon"

// Drawer is Figma's "Slide-in drawer (right side)" from the Modal / Overlay block: full height on the right, 480 wide.
export const modalSizes = ["small", "medium", "large", "full-screen", "drawer"] as const
export type ModalSize = (typeof modalSizes)[number]

export const modalVariants = ["default", "destructive"] as const
export type ModalVariant = (typeof modalVariants)[number]

// inline: the Modal component (H4 title beside the close button). stacked: the close button alone on top and a centered
// H3 title under it (Newsletter Signup popup). hidden: the title only names the dialog for screen readers.
export const modalTitleLayouts = ["inline", "stacked", "hidden"] as const
export type ModalTitleLayout = (typeof modalTitleLayouts)[number]

// Inverse is the dark surface (Video full-screen takeover); buttons inside switch to their inverse tokens.
export const modalTones = ["default", "inverse"] as const
export type ModalTone = (typeof modalTones)[number]

export type ModalProps = {
  // Opened by a person's action only, never on page load (cookie consent is the one exception).
  open: boolean
  onClose: () => void
  // Always required: it is the dialog's accessible name, even when titleLayout is hidden.
  title: string
  titleLayout?: ModalTitleLayout
  // Overrides the title's text style (inline defaults to H4, stacked to H3).
  headingSize?: Extract<HeadingSize, "h3" | "h4" | "h5" | "h6">
  size?: ModalSize
  // Full screen keeps the page margin around it (layout margin at the sides, 16 / 24 top and bottom), as the
  // Modal / Overlay block draws it. False puts it edge to edge.
  inset?: boolean
  tone?: ModalTone
  // Destructive adds a warning icon and an error-colored confirm button.
  variant?: ModalVariant
  children: ReactNode
  // With onConfirm, the footer shows Cancel (closes the dialog) and Confirm.
  // Name the action in the label ("Delete project"), not "OK".
  confirmLabel?: string
  onConfirm?: () => void
  cancelLabel?: string
  // Replaces the built-in Cancel and Confirm buttons.
  footer?: ReactNode
  // Hides the close button. Escape still closes the dialog, so the footer must offer a way out.
  showClose?: boolean
  closeLabel?: string
  className?: string
}

// Below md every dialog except full screen and drawer keeps the 16px layout margin at its sides.
const sizeClasses: Record<Exclude<ModalSize, "full-screen">, string> = {
  small: "m-auto w-full max-w-sm rounded-xl shadow-overlay max-md:mx-layout-margin max-md:w-auto",
  medium: "m-auto w-full max-w-xl rounded-xl shadow-overlay max-md:mx-layout-margin max-md:w-auto",
  large: "m-auto w-full max-w-2xl rounded-xl shadow-overlay max-md:mx-layout-margin max-md:w-auto",
  drawer: "my-0 mr-0 ml-auto h-full max-h-none w-5/6 max-w-lg shadow-overlay",
}

const fullScreenClasses = {
  inset: "mx-layout-margin my-16 h-auto max-h-none w-auto max-w-none md:my-24",
  edge: "m-0 h-full max-h-none w-full max-w-none",
}

const toneClasses: Record<ModalTone, string> = {
  default: "bg-surface text-text-primary",
  inverse: "surface-inverse",
}

// A native modal dialog: focus moves in, the rest of the page is inert, Escape closes it,
// and focus goes back to whatever opened it.
export function Modal({
  open,
  onClose,
  title,
  titleLayout = "inline",
  headingSize,
  size = "small",
  inset = true,
  tone = "default",
  variant = "default",
  children,
  confirmLabel = "Confirm",
  onConfirm,
  cancelLabel = "Cancel",
  footer,
  showClose = true,
  closeLabel = "Close",
  className,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const bodyId = useId()
  const returnFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      returnFocus.current = document.activeElement as HTMLElement | null
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
      returnFocus.current?.focus()
    }
  }, [open])

  const actions =
    footer ??
    (onConfirm ? (
      <>
        <Button onClick={onClose} variant="secondary">
          {cancelLabel}
        </Button>
        {variant === "destructive" ? (
            <button
              className="flex h-button-height-medium items-center justify-center gap-button-gap rounded-button bg-error-base px-button-padding-x-medium type-label-m text-error-on focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              onClick={onConfirm}
              type="button"
            >
              {confirmLabel}
            </button>
          ) : (
            <Button onClick={onConfirm} variant="primary">
              {confirmLabel}
            </Button>
          )}
      </>
    ) : null)

  const closeButton = showClose ? (
    <Button aria-label={closeLabel} icon="close" iconOnly onClick={onClose} variant="ghost" />
  ) : null
  const heading = (
    <Heading
      as="h2"
      className={cx(titleLayout === "inline" && "min-w-0 flex-1", titleLayout === "stacked" && "text-center", titleLayout === "hidden" && "sr-only")}
      id={titleId}
      size={headingSize ?? (titleLayout === "stacked" ? "h3" : "h4")}
    >
      {title}
    </Heading>
  )
  const warning =
    variant === "destructive" ? (
      <span className="flex text-error-base">
        <Icon name="warning" size={24} />
      </span>
    ) : null
  const drawer = size === "drawer"

  return (
    <dialog
      aria-describedby={bodyId}
      aria-labelledby={titleId}
      className={cx(
        "flex-col overflow-hidden p-0 open:flex backdrop:bg-overlay-scrim",
        toneClasses[tone],
        size === "full-screen" ? fullScreenClasses[inset ? "inset" : "edge"] : sizeClasses[size],
        className,
      )}
      data-tone={tone === "inverse" ? "dark" : undefined}
      // Escape fires cancel; keep the dialog in step with the open prop instead of closing it behind React's back.
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      ref={ref}
    >
      {titleLayout === "inline" ? (
        <div className="flex items-center gap-16 px-24 pt-24">
          {warning}
          {heading}
          {closeButton}
        </div>
      ) : (
        <div className={cx("flex flex-col px-24 pt-24", titleLayout === "stacked" && "gap-24")}>
          {closeButton ? <div className="flex justify-end">{closeButton}</div> : null}
          {heading}
        </div>
      )}
      <div
        className={cx(
          "flex flex-1 flex-col overflow-y-auto px-24 pb-24 type-body-m text-text-secondary on-dark:text-inverse-text-hover",
          drawer ? "gap-24 pt-24" : "gap-16 pt-8",
        )}
        id={bodyId}
      >
        {children}
      </div>
      {actions ? <div className={cx("flex flex-wrap gap-12 px-24 pb-24", drawer ? "flex-col" : "justify-end")}>{actions}</div> : null}
    </dialog>
  )
}
