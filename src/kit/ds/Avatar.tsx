import { useState } from "react"

import { cx } from "./cx"
import { Icon } from "./Icon"

// Read by the component library page.
export const avatarSizes = ["small", "medium", "large"] as const

export type AvatarSize = (typeof avatarSizes)[number]
// Which content the avatar shows. It follows the props: src, then initials (or the name), then the person icon.
export type AvatarType = "image" | "initials" | "icon"

const sizeClasses: Record<AvatarSize, string> = {
  small: "size-32",
  medium: "size-40",
  large: "size-56",
}

const initialsClasses: Record<AvatarSize, string> = {
  small: "type-label-s",
  medium: "type-label-m",
  large: "type-h5",
}

const iconSizes = { small: 16, medium: 20, large: 24 } as const

const statusClasses: Record<AvatarSize, string> = {
  small: "size-12",
  medium: "size-12",
  large: "size-16",
}

export function initialsOf(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const letters = words.length > 1 ? [words[0][0], words[words.length - 1][0]] : [words[0]?.[0] ?? ""]
  return letters.join("").toUpperCase()
}

export function avatarTypeOf({ src, initials, name }: { src?: string; initials?: string; name: string }): AvatarType {
  if (src) return "image"
  return initials || name.trim() ? "initials" : "icon"
}

const fillClasses: Record<AvatarType, string> = {
  image: "bg-bg-pressed text-text-secondary",
  initials: "bg-secondary-sand text-secondary-umber-text",
  icon: "bg-secondary-sand text-secondary-umber-text",
}

// The circle and its content, shared by Avatar and the AvatarGroup overflow.
function Circle({
  type,
  size,
  src,
  text,
  outlined,
}: {
  type: AvatarType
  size: AvatarSize
  src?: string
  text?: string
  // A 2px page-colored edge, so stacked avatars stay apart.
  outlined?: boolean
}) {
  // A photo that fails to load leaves the image placeholder showing.
  const [failedSrc, setFailedSrc] = useState<string>()
  return (
    <span
      className={cx(
        "relative inline-flex shrink-0 items-center justify-center overflow-clip rounded-full",
        sizeClasses[size],
        fillClasses[type],
        outlined && "border-2 border-bg-default",
      )}
    >
      {type === "image" ? (
        <>
          <Icon name="image" size={iconSizes[size]} />
          {src && src !== failedSrc ? (
            <img
              alt=""
              className="absolute inset-0 size-full object-cover"
              onError={() => setFailedSrc(src)}
              src={src}
            />
          ) : null}
        </>
      ) : type === "icon" ? (
        <Icon name="person" size={iconSizes[size]} />
      ) : (
        <span aria-hidden="true" className={cx("whitespace-nowrap", initialsClasses[size])}>
          {text}
        </span>
      )}
    </span>
  )
}

export type AvatarProps = {
  // The person's name: the avatar's accessible name, and the source of the initials.
  name: string
  // A photo. Without it the avatar shows the initials.
  src?: string
  // Overrides the initials taken from the name. One or two letters.
  initials?: string
  // Forces what the avatar shows instead of following the props. "image" without a src shows the image placeholder
  // (Figma Type=Image), for a photo that is still to come.
  type?: AvatarType
  size?: AvatarSize
  // Shows the status dot. The text is read by screen readers ("Online").
  status?: string
  // Hides the avatar from screen readers when the name is already next to it.
  decorative?: boolean
  className?: string
}

export function Avatar({ name, src, initials, type, size = "medium", status, decorative = false, className }: AvatarProps) {
  // One accessible name for the whole avatar, status included: "Jane Doe (Online)".
  const accessibleName = status ? `${name} (${status})` : name
  return (
    <span
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : accessibleName}
      className={cx("relative inline-flex shrink-0", className)}
      role={decorative ? undefined : "img"}
    >
      <Circle size={size} src={src} text={initials ?? initialsOf(name)} type={type ?? avatarTypeOf({ src, initials, name })} />
      {status ? (
        <span
          aria-hidden="true"
          className={cx("absolute right-0 bottom-0 rounded-full border-2 border-bg-default bg-success-base", statusClasses[size])}
        />
      ) : null}
    </span>
  )
}

export type AvatarGroupProps = {
  people: { name: string; src?: string; initials?: string }[]
  // How many avatars show before the "+N" overflow avatar.
  max?: number
  size?: AvatarSize
  className?: string
}

// Literal classes so Tailwind generates them: earlier avatars sit on top, as in the design.
const stack = ["z-9", "z-8", "z-7", "z-6", "z-5", "z-4", "z-3", "z-2", "z-1"]

// A stack of avatars overlapping by 8px, then a "+N" overflow avatar.
export function AvatarGroup({ people, max = 3, size = "medium", className }: AvatarGroupProps) {
  const shown = people.slice(0, Math.min(max, stack.length - 1))
  const rest = people.length - shown.length
  return (
    <ul aria-label={`${people.length} people`} className={cx("isolate flex items-center -space-x-8", className)}>
      {shown.map((person, index) => (
        <li className={cx("relative flex", stack[index])} key={`${person.name}-${index}`}>
          <span aria-label={person.name} className="flex" role="img">
            <Circle
              outlined
              size={size}
              src={person.src}
              text={person.initials ?? initialsOf(person.name)}
              type={avatarTypeOf(person)}
            />
          </span>
        </li>
      ))}
      {rest > 0 ? (
        <li className={cx("relative flex", stack[shown.length])}>
          <Circle outlined size={size} text={`+${rest}`} type="initials" />
          <span className="sr-only">{rest} more</span>
        </li>
      ) : null}
    </ul>
  )
}
