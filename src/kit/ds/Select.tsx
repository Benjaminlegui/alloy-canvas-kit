import {
  type ChangeEvent,
  type KeyboardEvent,
  type SelectHTMLAttributes,
  useEffect,
  useRef,
  useState,
} from "react"

import { cx } from "./cx"
import { Field, type FieldProps, controlBoxClasses, controlTextBaseClasses, describedBy, useFieldIds } from "./Field"
import { Icon } from "./Icon"

export type SelectOption = { value: string; label: string; disabled?: boolean }

type SelectBaseProps = FieldProps & {
  options: SelectOption[]
  // Shown while nothing is chosen, in the secondary text color.
  placeholder?: string
}

// One value: a native select, so the browser's own picker, form submission and autofill all work.
export type SingleSelectProps = SelectBaseProps &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, "className" | "id" | "multiple"> & {
    multiple?: false
    // Lets people pick the placeholder again, as the empty value "" (a filter's "All departments").
    // Otherwise the placeholder only shows until something is chosen.
    placeholderSelectable?: boolean
  }

// Several values: chosen values show as removable tags in the field and the list stays open while picking.
export type MultiSelectProps = SelectBaseProps & {
  multiple: true
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  // Submits one hidden input per chosen value under this name.
  name?: string
  disabled?: boolean
}

export type SelectProps = SingleSelectProps | MultiSelectProps

export function Select(props: SelectProps) {
  return props.multiple ? <MultiSelect {...props} /> : <SingleSelect {...props} />
}

function SingleSelect({
  label,
  hideLabel,
  hint,
  error,
  id,
  className,
  options,
  placeholder,
  value,
  defaultValue,
  onChange,
  multiple: _multiple,
  placeholderSelectable = false,
  ...props
}: SingleSelectProps) {
  const { controlId, labelId, messageId } = useFieldIds(id)
  const [current, setCurrent] = useState(String(defaultValue ?? ""))
  const showingPlaceholder = Boolean(placeholder) && String(value ?? current) === ""
  const disabled = props.disabled
  const hasMessage = (typeof error === "string" && error) || hint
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
      <div className={cx(controlBoxClasses({ error, disabled }), "h-40 items-center")}>
        {/* The select covers the whole box so the chevron area opens it too; pr-40 keeps text clear of the chevron. */}
        <select
          {...props}
          aria-describedby={describedBy(hasMessage && messageId)}
          aria-invalid={error ? true : undefined}
          className={cx(
            controlTextBaseClasses,
            "absolute inset-0 cursor-pointer appearance-none rounded-md pr-40 pl-12",
            disabled ? "text-text-disabled" : showingPlaceholder ? "text-text-secondary" : "text-text-primary",
          )}
          defaultValue={value === undefined ? (defaultValue ?? (placeholder ? "" : undefined)) : undefined}
          id={controlId}
          onChange={(event: ChangeEvent<HTMLSelectElement>) => {
            setCurrent(event.target.value)
            onChange?.(event)
          }}
          value={value}
        >
          {placeholder ? (
            <option disabled={!placeholderSelectable} value="">
              {placeholder}
            </option>
          ) : null}
          {options.map((option) => (
            <option disabled={option.disabled} key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon
          className={cx("pointer-events-none absolute right-12", disabled ? "text-text-disabled" : "text-text-primary")}
          name="keyboard-arrow-down"
          size={20}
        />
      </div>
    </Field>
  )
}

// WAI-ARIA select-only combobox: focus stays on the button and aria-activedescendant points at the active option.
function MultiSelect({
  label,
  hideLabel,
  hint,
  error,
  id,
  className,
  options,
  placeholder = "Select options",
  value,
  defaultValue,
  onValueChange,
  name,
  disabled = false,
}: MultiSelectProps) {
  const { controlId, labelId, messageId } = useFieldIds(id)
  const listId = `${controlId}-listbox`
  const valueId = `${controlId}-value`
  const optionId = (index: number) => `${controlId}-option-${index}`

  const [ownValue, setOwnValue] = useState<string[]>(defaultValue ?? [])
  const selected = value ?? ownValue
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const typed = useRef({ text: "", at: 0 })

  const chosen = options.filter((option) => selected.includes(option.value))
  const enabled = options.flatMap((option, index) => (option.disabled ? [] : [index]))
  const hasMessage = (typeof error === "string" && error) || hint

  const update = (next: string[]) => {
    if (value === undefined) setOwnValue(next)
    onValueChange?.(next)
  }
  // Keeps the options' order, whatever order they were picked in.
  const toggle = (optionValue: string) => {
    const next = selected.includes(optionValue) ? selected.filter((v) => v !== optionValue) : [...selected, optionValue]
    update(options.map((option) => option.value).filter((v) => next.includes(v)))
  }

  const openList = (start: "first" | "last") => {
    const firstChosen = enabled.find((index) => selected.includes(options[index].value))
    setActive(firstChosen ?? (start === "first" ? enabled[0] : enabled[enabled.length - 1]) ?? -1)
    setOpen(true)
  }
  const close = () => {
    setOpen(false)
    setActive(-1)
  }
  const move = (step: 1 | -1) => {
    const position = enabled.indexOf(active)
    const next = enabled[Math.min(Math.max(position + step, 0), enabled.length - 1)]
    if (next !== undefined) setActive(next)
  }

  // Closes on a pointer press anywhere outside the field.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close()
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  useEffect(() => {
    if (open && active >= 0) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" })
  }, [open, active])

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault()
        if (open) move(1)
        else openList("first")
        return
      case "ArrowUp":
        event.preventDefault()
        if (!open) openList("last")
        else if (event.altKey) close()
        else move(-1)
        return
      case "Home":
      case "End":
        if (!open) return
        event.preventDefault()
        setActive((event.key === "Home" ? enabled[0] : enabled[enabled.length - 1]) ?? -1)
        return
      case "Enter":
      case " ":
        event.preventDefault()
        if (!open) openList("first")
        else if (active >= 0) toggle(options[active].value)
        return
      case "Escape":
        if (!open) return
        event.preventDefault()
        close()
        return
      case "Tab":
        close()
        return
    }
    // Type-ahead: letters typed within half a second jump to the next option starting with them.
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const now = Date.now()
      typed.current = { text: (now - typed.current.at < 500 ? typed.current.text : "") + event.key.toLowerCase(), at: now }
      // A longer prefix may still match the active option; a single letter moves on to the next one.
      const from = enabled.indexOf(active) + (typed.current.text.length > 1 ? 0 : 1)
      const ordered = [...enabled.slice(from), ...enabled.slice(0, from)]
      const match = ordered.find((index) => options[index].label.toLowerCase().startsWith(typed.current.text))
      if (match !== undefined) {
        setActive(match)
        setOpen(true)
      }
    }
  }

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
      <div
        className="relative w-full"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) close()
        }}
        ref={rootRef}
      >
        <div
          className={cx(
            controlBoxClasses({ error, disabled }),
            "h-40 items-center pr-12",
            chosen.length ? "pl-4" : "pl-12",
          )}
        >
          <button
            aria-activedescendant={open && active >= 0 ? optionId(active) : undefined}
            aria-controls={listId}
            aria-describedby={describedBy(hasMessage && messageId)}
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-invalid={error ? true : undefined}
            aria-labelledby={`${labelId} ${valueId}`}
            className="absolute inset-0 cursor-pointer rounded-md outline-none disabled:cursor-not-allowed"
            disabled={disabled}
            id={controlId}
            onClick={() => (open ? close() : openList("first"))}
            onKeyDown={onKeyDown}
            ref={buttonRef}
            role="combobox"
            type="button"
          >
            <span className="sr-only" id={valueId}>
              {chosen.length ? chosen.map((option) => option.label).join(", ") : placeholder}
            </span>
          </button>
          {chosen.length ? (
            // Above the button so the remove buttons get the click; the rest of the row lets clicks through.
            <ul className="pointer-events-none relative flex min-w-0 flex-1 gap-4 overflow-hidden">
              {chosen.map((option) => (
                <li
                  className="flex h-32 shrink-0 items-center gap-4 rounded-sm border border-border-default bg-surface px-12"
                  key={option.value}
                >
                  <span className={cx("type-label-m whitespace-nowrap", disabled ? "text-text-disabled" : "text-text-primary")}>
                    {option.label}
                  </span>
                  <button
                    aria-label={`Remove ${option.label}`}
                    className={cx(
                      "pointer-events-auto flex cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring disabled:cursor-not-allowed",
                      disabled ? "text-text-disabled" : "text-text-primary",
                    )}
                    disabled={disabled}
                    onClick={() => {
                      toggle(option.value)
                      buttonRef.current?.focus()
                    }}
                    type="button"
                  >
                    <Icon name="close" size={16} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <span
              aria-hidden="true"
              className={cx("pointer-events-none min-w-0 flex-1 truncate type-body-m", disabled ? "text-text-disabled" : "text-text-secondary")}
            >
              {placeholder}
            </span>
          )}
          <Icon
            className={cx("pointer-events-none ml-auto", disabled ? "text-text-disabled" : "text-text-primary")}
            name={open ? "keyboard-arrow-up" : "keyboard-arrow-down"}
            size={20}
          />
        </div>
        <ul
          aria-labelledby={labelId}
          aria-multiselectable="true"
          className={cx(
            "absolute top-full right-0 left-0 z-10 mt-8 flex-col gap-4 rounded-lg border border-border-default bg-surface p-8 shadow-overlay",
            open ? "flex" : "hidden",
          )}
          id={listId}
          role="listbox"
          tabIndex={-1}
        >
          {options.map((option, index) => {
            const isSelected = selected.includes(option.value)
            const isActive = index === active
            return (
              <li
                aria-disabled={option.disabled || undefined}
                aria-selected={isSelected}
                className={cx(
                  "flex h-40 shrink-0 items-center gap-12 rounded-sm px-12 type-body-m",
                  option.disabled ? "cursor-not-allowed text-text-disabled" : "cursor-pointer text-text-primary",
                  isSelected ? (isActive ? "bg-secondary-mint-pressed" : "bg-secondary-mint") : isActive && "bg-bg-hover",
                )}
                id={optionId(index)}
                key={option.value}
                onClick={() => {
                  if (option.disabled) return
                  setActive(index)
                  toggle(option.value)
                }}
                // Keeps focus on the combobox button.
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => !option.disabled && setActive(index)}
                role="option"
              >
                <span className="min-w-0 flex-1">{option.label}</span>
                {isSelected ? <Icon name="check" size={20} /> : null}
              </li>
            )
          })}
        </ul>
        {name ? selected.map((v) => <input key={v} name={name} type="hidden" value={v} />) : null}
      </div>
    </Field>
  )
}
