import type { ReactNode } from "react"
import { useId } from "react"

import { cx } from "./cx"
import { Icon } from "./Icon"

// Shared by Input, Textarea and Select: visible label, helper text below, the error message in place of the helper
// text, both linked to the control with aria-describedby.

export type FieldProps = {
  label: string
  // Keeps the label for screen readers only. Use it when a visible heading next to the field already names it.
  hideLabel?: boolean
  hint?: string
  // A message replaces the hint and marks the control invalid; true marks it invalid without a message.
  error?: string | boolean
  id?: string
  className?: string
}

export function useFieldIds(id?: string) {
  const generated = useId()
  const controlId = id ?? generated
  return { controlId, labelId: `${controlId}-label`, messageId: `${controlId}-message` }
}

// The bordered box around the control. Padding and height are set by each control. The focus ring is drawn outside
// the border, so the box doesn't move.
export const controlBoxClasses = ({ error, disabled }: { error?: string | boolean; disabled?: boolean }) =>
  cx(
    "relative flex w-full gap-8 rounded-md border",
    disabled
      ? "border-border-default bg-bg-disabled"
      : cx(
          "bg-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-focus-ring",
          error ? "border-error-base" : "border-border-control hover:border-border-strong focus-within:border-border-strong",
        ),
  )

// Without a text color, for controls that pick it themselves (a select showing its placeholder).
export const controlTextBaseClasses =
  "min-w-0 flex-1 bg-transparent type-body-m outline-none placeholder:text-text-secondary disabled:cursor-not-allowed disabled:placeholder:text-text-disabled"

export const controlTextClasses = `${controlTextBaseClasses} text-text-primary disabled:text-text-disabled`

export function Field({
  label,
  hideLabel = false,
  hint,
  error,
  controlId,
  labelId,
  messageId,
  aside,
  disabled,
  className,
  children,
}: FieldProps & {
  controlId: string
  labelId: string
  messageId: string
  aside?: ReactNode
  disabled?: boolean
  children: ReactNode
}) {
  const errorMessage = typeof error === "string" && error ? error : undefined
  const message = errorMessage ?? hint
  return (
    <div className={cx("flex w-full flex-col items-start gap-8", className)}>
      <label
        className={cx(
          "type-label-m",
          hideLabel && "sr-only",
          disabled ? "text-text-disabled" : "text-text-primary on-dark:text-inverse-text",
        )}
        htmlFor={controlId}
        id={labelId}
      >
        {label}
      </label>
      {children}
      {message || aside ? (
        <div className="flex w-full items-start gap-4">
          {errorMessage ? (
            // The zero-width space gives the box the message's line height, so the icon centers on the first line.
            <span aria-hidden="true" className="flex shrink-0 items-center type-body-s text-error-base">
              {"​"}
              <Icon name="error" size={16} />
            </span>
          ) : null}
          {message ? (
            <p
              className={cx(
                "min-w-0 flex-1 type-body-s",
                errorMessage
                  ? "text-error-base"
                  : disabled
                    ? "text-text-disabled"
                    : "text-text-secondary on-dark:text-inverse-text-hover",
              )}
              id={messageId}
            >
              {message}
            </p>
          ) : (
            <span className="flex-1" />
          )}
          {aside}
        </div>
      ) : null}
    </div>
  )
}

// aria-describedby for a control: the visible message plus any extra ids (prefix, suffix).
export function describedBy(...ids: Array<string | false | null | undefined>) {
  const joined = ids.filter(Boolean).join(" ")
  return joined || undefined
}
