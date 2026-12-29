import { type InputHTMLAttributes, useEffect, useId, useRef } from "react"

import { cx } from "./cx"
import { iconPaths } from "./icon-paths"

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "type"> & {
  label: string
  description?: string
  // Value=Indeterminate. Set from code only (el.indeterminate); it never comes from markup.
  indeterminate?: boolean
  // State=Error. A string is also shown under the label as the error message.
  error?: boolean | string
  className?: string
}

// The 20px box. The theme has no 20px size, so the box takes its size from the 20 × 20 mark SVG inside it, and
// its border is an inset ring so it adds nothing. The native input sits on top, transparent. Hover is on the row.
const boxClasses = {
  enabled:
    "bg-surface ring-1 ring-inset ring-border-control group-hover:ring-border-strong group-has-checked:ring-0 group-has-checked:bg-primary-default group-hover:group-has-checked:bg-primary-hover group-has-indeterminate:ring-0 group-has-indeterminate:bg-primary-default group-hover:group-has-indeterminate:bg-primary-hover",
  error:
    "bg-surface ring-1 ring-inset ring-error-base group-has-checked:bg-primary-default group-hover:group-has-checked:bg-primary-hover group-has-indeterminate:bg-primary-default group-hover:group-has-indeterminate:bg-primary-hover",
  disabled: "bg-bg-disabled ring-1 ring-inset ring-border-default group-has-checked:ring-0 group-has-indeterminate:ring-0",
}

export function Checkbox({ label, description, indeterminate = false, error, disabled, id, className, ...props }: CheckboxProps) {
  const generated = useId()
  const inputId = id ?? generated
  const descriptionId = `${inputId}-description`
  const errorId = `${inputId}-error`
  const errorMessage = typeof error === "string" && error ? error : undefined
  const describedBy = [description && descriptionId, errorMessage && errorId].filter(Boolean).join(" ") || undefined
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate
  }, [indeterminate])

  return (
    <div className={cx("group flex items-start gap-12", className)}>
      <span className="flex h-24 shrink-0 items-center">
        <span className={cx("relative flex rounded-sm", disabled ? boxClasses.disabled : error ? boxClasses.error : boxClasses.enabled)}>
          {/* The 16px mark centered in the 20px box: the 20px optical glyph drawn at 0.8 scale. */}
          <svg
            aria-hidden="true"
            className={cx(
              "invisible group-has-checked:visible group-has-indeterminate:visible",
              disabled ? "text-text-disabled" : "text-primary-on",
            )}
            fill="currentColor"
            focusable="false"
            height={20}
            viewBox="-2.5 -2.5 25 25"
            width={20}
          >
            <path d={iconPaths[indeterminate ? "remove" : "check"][20]} />
          </svg>
          <input
            {...props}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            className={cx(
              "absolute inset-0 size-full appearance-none rounded-sm opacity-0 outline-none",
              disabled ? "cursor-not-allowed" : "cursor-pointer",
            )}
            disabled={disabled}
            id={inputId}
            ref={ref}
            type="checkbox"
          />
          <span className="pointer-events-none absolute -inset-4 hidden rounded-md border-2 border-focus-ring group-has-focus-visible:block" />
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <label
          className={cx("type-body-m", disabled ? "cursor-not-allowed text-text-disabled" : "cursor-pointer text-text-primary")}
          htmlFor={inputId}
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
