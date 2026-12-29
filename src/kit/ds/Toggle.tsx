import { type ButtonHTMLAttributes, useId, useState } from "react"

import { cx } from "./cx"

export type ToggleProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className" | "type" | "role" | "aria-checked" | "onChange" | "children" | "defaultChecked"
> & {
  label: string
  // Show label=false in Figma: the label is still read by screen readers.
  hideLabel?: boolean
  description?: string
  // Value=On. Pass checked to control it, or defaultChecked to let the toggle hold its own state.
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  // State=Error. A string is also shown under the label as the error message.
  error?: boolean | string
  // Submitted with a form as name=value when on, like a checkbox.
  name?: string
  value?: string
  className?: string
}

// Hover is on the whole row (group), so hovering the label also previews the track.
const trackClasses = {
  enabled:
    "bg-border-control group-hover:bg-text-secondary aria-checked:bg-primary-default group-hover:aria-checked:bg-primary-hover",
  error:
    "bg-border-control ring-1 ring-inset ring-error-base aria-checked:bg-primary-default group-hover:aria-checked:bg-primary-hover",
  disabled: "cursor-not-allowed bg-bg-disabled",
}

// A switch: a button with role="switch" whose aria-checked carries the value.
export function Toggle({
  label,
  hideLabel = false,
  description,
  checked,
  defaultChecked = false,
  onCheckedChange,
  error,
  disabled,
  name,
  value = "on",
  id,
  className,
  onClick,
  ...props
}: ToggleProps) {
  const generated = useId()
  const buttonId = id ?? generated
  const descriptionId = `${buttonId}-description`
  const errorId = `${buttonId}-error`
  const [internal, setInternal] = useState(defaultChecked)
  const on = checked ?? internal
  const errorMessage = typeof error === "string" && error ? error : undefined
  const describedBy = [description && descriptionId, errorMessage && errorId].filter(Boolean).join(" ") || undefined
  const state = disabled ? "disabled" : error ? "error" : "enabled"

  return (
    <div className={cx("group flex items-start gap-12", className)}>
      <span className="flex h-24 shrink-0 items-center">
        <button
          {...props}
          aria-checked={on}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          className={cx(
            "relative inline-flex h-24 w-40 shrink-0 cursor-pointer items-center rounded-full p-4 transition-colors outline-none motion-reduce:transition-none",
            "focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:-inset-4 focus-visible:after:rounded-full focus-visible:after:border-2 focus-visible:after:border-focus-ring",
            trackClasses[state],
          )}
          disabled={disabled}
          id={buttonId}
          onClick={(event) => {
            onClick?.(event)
            if (event.defaultPrevented) return
            if (checked === undefined) setInternal(!on)
            onCheckedChange?.(!on)
          }}
          role="switch"
          type="button"
        >
          <span
            className={cx(
              "size-16 rounded-full transition-transform motion-reduce:transition-none",
              on && "translate-x-16",
              disabled ? "bg-text-disabled" : on ? "bg-primary-on" : "bg-bg-default",
            )}
          />
        </button>
      </span>
      {name && on ? <input name={name} type="hidden" value={value} /> : null}
      <span className={cx("flex min-w-0 flex-1 flex-col", hideLabel && !description && !errorMessage && "sr-only")}>
        <label
          className={cx(
            "type-body-m",
            hideLabel && "sr-only",
            disabled ? "cursor-not-allowed text-text-disabled" : "cursor-pointer text-text-primary",
          )}
          htmlFor={buttonId}
        >
          {label}
        </label>
        {description ? (
          <span className={cx("type-body-s", disabled ? "text-text-disabled" : "text-text-secondary")} id={descriptionId}>
            {description}
          </span>
        ) : null}
        {errorMessage ? (
          <span className="type-body-s text-error-base" id={errorId}>
            {errorMessage}
          </span>
        ) : null}
      </span>
    </div>
  )
}
