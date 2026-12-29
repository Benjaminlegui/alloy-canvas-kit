import { type ChangeEvent, type TextareaHTMLAttributes, useState } from "react"

import { cx } from "./cx"
import { Field, type FieldProps, controlBoxClasses, controlTextClasses, describedBy, useFieldIds } from "./Field"

export type TextareaProps = FieldProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "id"> & {
    // Shows "120/500" right of the helper text. Needs maxLength.
    showCount?: boolean
  }

export function Textarea({
  label,
  hideLabel,
  hint,
  error,
  id,
  className,
  showCount = false,
  maxLength,
  onChange,
  value,
  defaultValue,
  // Four 24px lines plus the padding make the 120px box of the design.
  rows = 4,
  ...props
}: TextareaProps) {
  const { controlId, labelId, messageId } = useFieldIds(id)
  const [length, setLength] = useState(String(value ?? defaultValue ?? "").length)
  const counted = showCount && maxLength !== undefined
  const disabled = props.disabled
  const hasMessage = (typeof error === "string" && error) || hint
  return (
    <Field
      aside={
        counted ? (
          // Polite live text: it reports the count as the person types.
          <p
            aria-live="polite"
            className={cx(
              "shrink-0 type-caption whitespace-nowrap",
              disabled ? "text-text-disabled" : "text-text-secondary on-dark:text-inverse-text-hover",
            )}
          >
            {value !== undefined ? String(value).length : length}/{maxLength}
          </p>
        ) : null
      }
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
      <div className={cx(controlBoxClasses({ error, disabled }), "p-12")}>
        <textarea
          {...props}
          aria-describedby={describedBy(hasMessage && messageId)}
          aria-invalid={error ? true : undefined}
          className={cx(controlTextClasses, "resize-y")}
          defaultValue={defaultValue}
          id={controlId}
          maxLength={maxLength}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
            setLength(event.target.value.length)
            onChange?.(event)
          }}
          rows={rows}
          value={value}
        />
      </div>
    </Field>
  )
}
