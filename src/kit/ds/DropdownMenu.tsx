import { type KeyboardEvent, useEffect, useId, useRef, useState } from "react"

import { Button, type ButtonSize, type ButtonVariant } from "./Button"
import { cx } from "./cx"
import { Icon, type IconName } from "./Icon"

export const menuTones = ["default", "destructive"] as const
export type MenuTone = (typeof menuTones)[number]

export const dropdownAligns = ["start", "end"] as const
export type DropdownAlign = (typeof dropdownAligns)[number]

export type MenuAction = {
  id: string
  label: string
  icon?: IconName
  // Destructive actions sit last, below a divider; the action itself should ask for confirmation.
  tone?: MenuTone
  // Makes the item a checkable option (menuitemcheckbox) with a trailing check when true.
  selected?: boolean
  disabled?: boolean
  onSelect?: () => void
}

export type MenuEntry = MenuAction | { type: "divider"; id: string }

export type DropdownMenuProps = {
  // Visible text of the menu button.
  label: string
  items: MenuEntry[]
  // Which edge of the button the menu lines up with.
  align?: DropdownAlign
  triggerVariant?: ButtonVariant
  triggerSize?: ButtonSize
  className?: string
}

const isAction = (entry: MenuEntry): entry is MenuAction => !("type" in entry)

const itemTone: Record<MenuTone, string> = {
  default: "text-text-primary hover:bg-bg-hover focus:bg-bg-hover",
  destructive: "text-error-base hover:bg-error-bg focus:bg-error-bg",
}

// A menu button: actions only, not navigation links or form choices (use Select for those).
export function DropdownMenu({
  label,
  items,
  align = "start",
  triggerVariant = "secondary",
  triggerSize = "medium",
  className,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const buttonId = useId()
  // Which item gets focus when the menu opens: the first, or the last when opened with ArrowUp.
  const openFocus = useRef<"first" | "last">("first")

  const menuItems = () =>
    Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])') ?? [])
  const trigger = () => document.getElementById(buttonId)

  const close = (returnFocus: boolean) => {
    setOpen(false)
    if (returnFocus) trigger()?.focus()
  }

  useEffect(() => {
    if (!open) return
    const list = menuItems()
    ;(openFocus.current === "last" ? list[list.length - 1] : list[0])?.focus()

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  const onTriggerKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      openFocus.current = event.key === "ArrowUp" ? "last" : "first"
      setOpen(true)
    }
  }

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const list = menuItems()
    const index = list.indexOf(document.activeElement as HTMLElement)
    const focusAt = (i: number) => list[(i + list.length) % list.length]?.focus()

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault()
        focusAt(index + 1)
        break
      case "ArrowUp":
        event.preventDefault()
        focusAt(index - 1)
        break
      case "Home":
        event.preventDefault()
        focusAt(0)
        break
      case "End":
        event.preventDefault()
        focusAt(list.length - 1)
        break
      case "Escape":
        event.preventDefault()
        close(true)
        break
      case "Tab":
        close(false)
        break
      default:
        // Typeahead: a printable key moves to the next item that starts with it.
        if (event.key.length === 1 && /\S/.test(event.key)) {
          const key = event.key.toLowerCase()
          const ordered = [...list.slice(index + 1), ...list.slice(0, index + 1)]
          ordered.find((item) => item.textContent?.trim().toLowerCase().startsWith(key))?.focus()
        }
    }
  }

  return (
    // w-fit and h-fit keep the wrapper the size of the button, so the menu opens right under it in any flex or grid parent.
    <div className={cx("relative inline-block h-fit w-fit", className)} ref={rootRef}>
      <Button
        aria-controls={open ? menuId : undefined}
        aria-expanded={open}
        aria-haspopup="menu"
        icon={open ? "keyboard-arrow-up" : "keyboard-arrow-down"}
        iconPosition="right"
        id={buttonId}
        onClick={() => {
          openFocus.current = "first"
          setOpen((value) => !value)
        }}
        onKeyDown={onTriggerKeyDown}
        size={triggerSize}
        variant={triggerVariant}
      >
        {label}
      </Button>
      {open ? (
        <div
          aria-labelledby={buttonId}
          className={cx(
            "absolute top-full z-10 mt-4 flex w-3xs flex-col gap-4 rounded-lg border border-border-default bg-surface p-8 shadow-overlay",
            align === "end" ? "right-0" : "left-0",
          )}
          id={menuId}
          onKeyDown={onMenuKeyDown}
          ref={menuRef}
          role="menu"
        >
          {items.map((entry) => {
            if (!isAction(entry)) {
              return <div className="h-px w-full shrink-0 bg-border-default" key={entry.id} role="separator" />
            }
            const checkable = entry.selected !== undefined
            return (
              <button
                aria-checked={checkable ? entry.selected : undefined}
                aria-disabled={entry.disabled || undefined}
                className={cx(
                  "flex h-40 w-full shrink-0 items-center gap-12 rounded-sm px-12 text-left type-body-m outline-none",
                  entry.disabled
                    ? "cursor-default text-text-disabled"
                    : cx(itemTone[entry.tone ?? "default"], entry.selected && "bg-bg-subtle"),
                )}
                key={entry.id}
                onClick={() => {
                  if (entry.disabled) return
                  close(true)
                  entry.onSelect?.()
                }}
                role={checkable ? "menuitemcheckbox" : "menuitem"}
                tabIndex={-1}
                type="button"
              >
                {entry.icon ? <Icon name={entry.icon} size={20} /> : null}
                <span className="min-w-0 flex-1 truncate">{entry.label}</span>
                {entry.selected ? <Icon name="check" size={20} /> : null}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
