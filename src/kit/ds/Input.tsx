import type { InputHTMLAttributes } from "react"

import { cx } from "./cx"
import { Field, type FieldProps, controlBoxClasses, controlTextClasses, describedBy, useFieldIds } from "./Field"
import { Icon, type IconName } from "./Icon"

export const inputSizes = ["medium", "large"] as const
export type InputSize = (typeof inputSizes)[number]

const heights: Record<InputSize, string> = { medium: "h-40", large: "h-48" }

export type InputProps = FieldProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "id" | "size" | "prefix"> & {
    size?: InputSize
    // A search field is type="search" with the search icon.
    leadingIcon?: IconName
    trailingIcon?: IconName
    // Fixed text inside the field, before or after the value ("https://", ".com").
    prefix?: string
    suffix?: string
  }

export function Input({
  label,
  hideLabel,
  hint,
  error,
  id,
  className,
  size = "medium",
  leadingIcon,
  trailingIcon,
  prefix,
  suffix,
  type = "text",
  ...props
}: InputProps) {
  const { controlId, labelId, messageId } = useFieldIds(id)
  const disabled = props.disabled
  const hasMessage = (typeof error === "string" && error) || hint
  const adornment = cx("shrink-0", disabled ? "text-text-disabled" : "text-text-secondary")
  return (
    <Field
      className={className}
      controlId={controlId}
      disabled={disabled}
      error={error}
      hideLabel={hideLabel}
      hint={hint}
      label={label}
      labelId={labelId}
      messageId={messageId}
    >
      <div className={cx(controlBoxClasses({ error, disabled }), heights[size], "items-center px-12")}>
        {leadingIcon ? <Icon className={adornment} name={leadingIcon} size={20} /> : null}
        {prefix ? (
          <span className={cx(adornment, "type-body-m whitespace-nowrap")} id={`${controlId}-prefix`}>
            {prefix}
          </span>
        ) : null}
        <input
          {...props}
          aria-describedby={describedBy(prefix && `${controlId}-prefix`, suffix && `${controlId}-suffix`, hasMessage && messageId)}
          aria-invalid={error ? true : undefined}
          className={controlTextClasses}
          id={controlId}
          type={type}
        />
        {suffix ? (
          <span className={cx(adornment, "type-body-m whitespace-nowrap")} id={`${controlId}-suffix`}>
            {suffix}
          </span>
        ) : null}
        {trailingIcon ? <Icon className={adornment} name={trailingIcon} size={20} /> : null}
      </div>
    </Field>
  )
}
