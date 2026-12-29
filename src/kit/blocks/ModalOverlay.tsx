import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react"

import { Button, Icon, Modal, Section, SectionHeader, Select, type Surface, cx } from "../ds"

export const modalOverlayVariations = ["dialog", "full-screen", "drawer", "video", "confirmation"] as const
export type ModalOverlayVariation = (typeof modalOverlayVariations)[number]

export type OverlayField = {
  name: string
  label: string
  placeholder?: string
  options: { value: string; label: string }[]
}

export type ModalOverlayProps = {
  id?: string
  surface?: Surface
  variation?: ModalOverlayVariation
  eyebrow?: string
  title?: string
  headingLevel?: "h1" | "h2"
  description?: string
  // The button that opens the overlay.
  triggerLabel: string
  // The overlay's own title and message. The video lightbox keeps the title for screen readers only.
  dialogTitle: string
  dialogBody?: string
  confirmLabel?: string
  cancelLabel?: string
  closeLabel?: string
  // Called by the confirm button; the overlay closes after it.
  onConfirm?: () => void
  // Drawer: the filter fields, submitted with GET to action.
  fields?: OverlayField[]
  action?: string
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void
  // Video lightbox: a YouTube/Vimeo embed URL, loaded only after the play click, or a self-hosted file.
  embedUrl?: string
  videoSrc?: string
  playLabel?: string
}

export function ModalOverlay({
  id,
  surface = "page",
  variation = "dialog",
  headingLevel = "h2",
  triggerLabel,
  dialogTitle,
  dialogBody,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  closeLabel = "Close",
  onConfirm,
  fields = [],
  action,
  onSubmit,
  embedUrl,
  videoSrc,
  playLabel = "Play video",
  ...header
}: ModalOverlayProps) {
  const headingId = useId()
  const formId = useId()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const confirm = () => {
    onConfirm?.()
    close()
  }

  let overlay: ReactNode
  if (variation === "drawer") {
    // The apply button sits in the drawer's footer and submits the form through its form attribute.
    overlay = (
      <Modal
        closeLabel={closeLabel}
        footer={
          <Button className="w-full" form={formId} size="large" type="submit">
            {confirmLabel}
          </Button>
        }
        onClose={close}
        open={open}
        size="drawer"
        title={dialogTitle}
      >
        {dialogBody ? <p>{dialogBody}</p> : null}
        <form action={action} className="flex flex-col gap-24" id={formId} method="get" onSubmit={onSubmit}>
          {fields.map((field) => (
            <Select key={field.name} label={field.label} name={field.name} options={field.options} placeholder={field.placeholder} />
          ))}
        </form>
      </Modal>
    )
  } else if (variation === "video") {
    overlay = (
      <NativeOverlay className="m-auto max-w-4xl overflow-visible bg-transparent px-layout-margin md:px-0" onClose={close} open={open}>
        {(titleId) => (
          <div className="flex flex-col items-end gap-16" data-tone="dark">
            <h2 className="sr-only" id={titleId}>
              {dialogTitle}
            </h2>
            <Button aria-label={closeLabel} icon={<Icon name="close" size={24} />} iconOnly onClick={close} variant="ghost" />
            <VideoFrame embedUrl={embedUrl} playLabel={playLabel} title={dialogTitle} videoSrc={videoSrc} />
          </div>
        )}
      </NativeOverlay>
    )
  } else {
    overlay = (
      <Modal
        cancelLabel={cancelLabel}
        closeLabel={closeLabel}
        confirmLabel={confirmLabel}
        onClose={close}
        onConfirm={confirm}
        open={open}
        size={variation === "full-screen" ? "full-screen" : variation === "confirmation" ? "small" : "medium"}
        title={dialogTitle}
        variant={variation === "confirmation" ? "destructive" : "default"}
      >
        {dialogBody}
      </Modal>
    )
  }

  return (
    <Section id={id} surface={surface} aria-labelledby={header.title ? headingId : undefined}>
      <div className="flex flex-col items-start gap-24">
        {header.title ? <SectionHeader {...header} headingId={headingId} headingLevel={headingLevel} title={header.title} /> : null}
        <Button
          aria-haspopup="dialog"
          icon={variation === "video" ? "play-arrow" : undefined}
          onClick={() => setOpen(true)}
          variant={variation === "confirmation" ? "secondary" : "primary"}
        >
          {triggerLabel}
        </Button>
        {overlay}
      </div>
    </Section>
  )
}

// The video lightbox has no dialog frame (the player floats over the scrim with the close button outside it), so it
// sits on its own native dialog: focus moves in, the page behind is inert, Escape closes it and focus returns to the trigger.
function NativeOverlay({
  open,
  onClose,
  className,
  children,
}: {
  open: boolean
  onClose: () => void
  className?: string
  children: (titleId: string) => ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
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

  return (
    <dialog
      aria-labelledby={titleId}
      className={cx("w-full bg-surface p-0 text-text-primary backdrop:bg-overlay-scrim", className)}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      // A click on the backdrop lands on the dialog element itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      ref={ref}
    >
      {open ? children(titleId) : null}
    </dialog>
  )
}

function VideoFrame({ embedUrl, videoSrc, title, playLabel }: { embedUrl?: string; videoSrc?: string; title: string; playLabel: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="relative aspect-video w-full overflow-clip rounded-lg bg-surface-inverse">
      {playing && embedUrl ? (
        <iframe
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
          src={embedUrl}
          title={title}
        />
      ) : playing && videoSrc ? (
        <video autoPlay className="absolute inset-0 size-full" controls src={videoSrc} />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" data-tone="light">
          <Button
            aria-label={playLabel}
            icon="play-arrow"
            iconOnly
            onClick={() => setPlaying(Boolean(embedUrl || videoSrc))}
            size="large"
            variant="primary"
          />
        </div>
      )}
    </div>
  )
}
