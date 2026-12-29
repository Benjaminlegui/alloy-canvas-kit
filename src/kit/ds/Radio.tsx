import { type ReactNode, useId, useState } from "react"

import { cx } from "./cx"

export type RadioStyle = "plain" | "card"

// Read by the component library page.
export const radioStyles: RadioStyle[] = ["plain", "card"]

export type RadioOption = { value: string; label: string; description?: string; disabled?: boolean }

export type RadioGroupProps = {
  // The question the options answer. Radios always sit in a fieldset with this legend.
  legend: string
  name: string
  options: RadioOption[]
  // Card makes each option a bordered card that is all label.
  style?: RadioStyle
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  hint?: string
  // State=Error on every option. A string is also shown under the options as the error message.
  error?: boolean | string
  required?: boolean
  className?: string
}

// The 20px circle. The theme has no 20px size, so the circle takes its size from the 20 × 20 dot SVG inside it, and
// its border is an inset ring so it adds nothing. The native input sits on top, transparent. Hover is on the option.
const circleClasses = {
  enabled:
    "bg-surface ring-1 ring-inset ring-border-control group-hover:ring-border-strong group-has-checked:ring-0 group-has-checked:bg-primary-default group-hover:group-has-checked:bg-primary-hover",
  error:
    "bg-surface ring-1 ring-inset ring-error-base group-has-checked:bg-primary-default group-hover:group-has-checked:bg-primary-hover",
  disabled: "bg-bg-disabled ring-1 ring-inset ring-border-default group-has-checked:ring-0",
}

const cardClasses = {
  enabled: "border-border-default bg-surface hover:border-border-strong has-checked:border-border-strong",
  error: "border-error-base bg-surface",
  disabled: "border-border-default bg-bg-disabled",
}

const cardFocusClasses =
  "has-focus-visible:after:pointer-events-none has-focus-visible:after:absolute has-focus-visible:after:-inset-4 has-focus-visible:after:rounded-xl has-focus-visible:after:border-2 has-focus-visible:after:border-focus-ring"

function RadioControl({
  option,
  name,
  checked,
  style,
  invalid,
  onSelect,
  required,
}: {
  option: RadioOption
  name: string
  checked: boolean
  style: RadioStyle
  invalid: boolean
  onSelect: () => void
  required?: boolean
}) {
  const id = useId()
  const descriptionId = `${id}-description`
  const disabled = option.disabled ?? false
  const state = disabled ? "disabled" : invalid ? "error" : "enabled"
  const text: ReactNode = (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className={cx("type-body-m", disabled ? "text-text-disabled" : "text-text-primary")}>{option.label}</span>
      {option.description ? (
        <span className={cx("type-body-s", disabled ? "text-text-disabled" : "text-text-secondary")} id={descriptionId}>
          {option.description}
        </span>
      ) : null}
    </span>
  )
  return (
    <label
      className={cx(
        "group flex items-start gap-12",
        disabled ? "cursor-not-allowed" : "cursor-pointer",
        style === "card" && cx("relative rounded-lg border p-16", cardClasses[state], cardFocusClasses),
      )}
      htmlFor={id}
    >
      <span className="flex h-24 shrink-0 items-center">
        <span className={cx("relative flex rounded-full", circleClasses[state])}>
          {/* The 8px dot centered in the 20px circle. */}
          <svg
            aria-hidden="true"
            className={cx("invisible group-has-checked:visible", disabled ? "text-text-disabled" : "text-primary-on")}
            fill="currentColor"
            focusable="false"
            height={20}
            viewBox="0 0 20 20"
            width={20}
          >
            <circle cx="10" cy="10" r="4" />
          </svg>
          <input
            aria-describedby={option.description ? descriptionId : undefined}
            checked={checked}
            className={cx(
              "absolute inset-0 size-full appearance-none rounded-full opacity-0 outline-none",
              disabled ? "cursor-not-allowed" : "cursor-pointer",
            )}
            disabled={disabled}
            id={id}
            name={name}
            onChange={onSelect}
            required={required}
            type="radio"
            value={option.value}
          />
          {style === "plain" ? (
            <span className="pointer-events-none absolute -inset-4 hidden rounded-full border-2 border-focus-ring group-has-focus-visible:block" />
          ) : null}
        </span>
      </span>
      {text}
    </label>
  )
}

// Native radios with one name: arrow keys move between options without extra code.
export function RadioGroup({
  legend,
  name,
  options,
  style = "plain",
  value,
  defaultValue,
  onChange,
  hint,
  error,
  required,
  className,
}: RadioGroupProps) {
  const id = useId()
  const messageId = `${id}-message`
  const [internal, setInternal] = useState(defaultValue)
  const selected = value ?? internal
  const errorMessage = typeof error === "string" && error ? error : undefined
  const message = errorMessage ?? hint
  return (
    <fieldset
      aria-describedby={message ? messageId : undefined}
      aria-invalid={error ? true : undefined}
      className={cx("flex flex-col gap-12", className)}
    >
      <legend className="mb-8 type-label-m text-text-primary">{legend}</legend>
      {options.map((option) => (
        <RadioControl
          checked={selected === option.value}
          invalid={Boolean(error)}
          key={option.value}
          name={name}
          onSelect={() => {
            if (value === undefined) setInternal(option.value)
            onChange?.(option.value)
          }}
          option={option}
          required={required}
          style={style}
        />
      ))}
      {message ? (
        <p className={cx("type-body-s", errorMessage ? "text-error-base" : "text-text-secondary")} id={messageId}>
          {message}
        </p>
      ) : null}
    </fieldset>
  )
}
