# Tokens

Every token comes from the design system in Figma. `src/styles/theme.css` holds the starting values. In a project linked to Figma, `src/styles/tokens.css` holds the project's own values and wins.

## Where to look

- **The `@theme static` block in `src/styles/theme.css`** lists every utility you may use. A variable `--color-text-primary` means `text-text-primary`, `bg-…`, `border-…`, `outline-…` exist; `--spacing-16` means `p-16`, `gap-16`, `mt-16`, `h-16`, `size-16`; `--spacing-button-height-medium` means `h-button-height-medium`; `--radius-button` means `rounded-button`; `--container-content` means `max-w-content`; `--shadow-overlay` means `shadow-overlay`.
- **`@utility type-<style>` rules** are the text styles: `type-h2` sets family, size, line height, letter spacing and weight in one class, and switches from mobile to desktop size by itself.
- **The `:root` block and the `@media (min-width: 48rem)` block** hold the raw values: mobile first, desktop overrides. Read them to tell the designer what a token resolves to; never use the raw names (`--space-16`, `--font-size-48`, `--color-neutral-950`) in code.
- **Surface classes** (`.surface-page`, `.surface-inverse`…) set the background and text color of everything inside them. Use them through `Section surface`, never directly on random containers.

## Naming

| Kind | CSS variable | Utilities | Figma |
|---|---|---|---|
| Semantic colors | `--color-<role>` (`bg-default`, `text-primary`, `border-control`, `primary-default`, `error-base`, `inverse-text`…) | `bg-`, `text-`, `border-`, `outline-`, `ring-<role>` | Color collection |
| Component colors | `--color-<component>-<part>-<state>` (`button-primary-bg-hover`, `text-link-label-default`, `icon-button-ghost-icon-disabled`) | the same, used only by the component they name | Component tokens collection |
| Surfaces | `--color-surface-<name>`, `--color-surface-on-<name>` | through `.surface-<name>` and `Section surface` | Component tokens → `surface/*` |
| Spacing | `--spacing-<px>`: 0 4 8 12 16 24 32 40 48 56 64 72 80 96 120 | `p-`, `m-`, `gap-`, `w-`, `h-`, `size-`, `inset-<px>` | Spacing (`space/<px>`) |
| Component sizes | `--spacing-button-height-<size>`, `--spacing-button-padding-x-<size>`, `--spacing-icon-button-size-<size>`, `--spacing-button-gap` | `h-`, `px-`, `size-`, `gap-` | Component tokens |
| Layout | `--spacing-layout-margin`, `--spacing-layout-gutter`, `--spacing-layout-section-padding`, `--container-content` | `px-layout-margin`, `gap-layout-gutter`, `py-layout-section-padding`, `max-w-content` (mobile values, desktop from `md`) | Layout |
| Radius | `--radius-<name>`: none, sm (4), md (8), lg (12), xl (16), full, button, icon-button, button-focus | `rounded-<name>` | Radius, Component tokens |
| Text styles | `--text-<style>` with `--line-height`, `--letter-spacing`, `--font-weight` | `type-<style>`: display, h1 to h6, body-l, body-m, body-s, label-l, label-m, label-s, caption, preheader, link-l, link-m | Text styles (Desktop/* and Mobile/*) |
| Fonts | `--font-heading`, `--font-body` | used by the text styles; no need to set them | Typography |
| Weights | `--font-weight-regular`, `-medium`, `-demibold`, `-bold` | `font-regular`… (rare: the text styles already set a weight) | Typography |
| Shadow | `--shadow-overlay` | `shadow-overlay` | Effect style Elevation/Overlay |
| Palette | `--color-<hue>-<step>` (`--color-neutral-950`, `--color-lime-400`) | technically generated, never used in code | Primitives |

The Figma variable behind a CSS name is the same words with Figma's groups: `--color-bg-default` is `bg/default` in Color, `--spacing-16` is `space/16`, `--radius-button` is `button/radius` in Component tokens. When you are not sure of the group, give the designer the CSS name and the value; they search for it in the Variables panel.

## Rules

1. Use semantic and component tokens (`text-text-primary`, `bg-primary-default`, `border-border-default`), never the palette (`bg-neutral-100`, `text-lime-400`), in components and blocks. Component tokens stay with their component: `bg-button-primary-bg-default` belongs to `Button`, not to a card.
2. Text is one `type-*` utility. Never `text-<size>`, `leading-*`, `tracking-*` or `font-<weight>` next to it, and never `md:type-…`: the styles switch at `md` by themselves.
3. Spacing only has the steps above, in px: `p-16` is 16px, `p-4` is 4px. `p-20`, `gap-6` or `w-60` do not exist; use the nearest step. A width with no token uses the nearest `max-w-*` container size (`max-w-sm`, `max-w-xl`, `max-w-3xl`), and the Figma value you could not match goes in your summary.
4. Borders are 1px (`border`). Focus rings are `outline-2 outline-offset-2 outline-focus-ring`.
5. Tailwind's default palette, type scale, radius, shadows and spacing are turned off (`bg-blue-500`, `text-sm`, `shadow-lg` and `rounded-2xl` do not exist, and the spacing numbers are px, not Tailwind's quarter rems). If a utility does not generate, the token does not exist: use the nearest token, or add a new one to the project's theme when the design needs it.
6. Text that should follow its surface takes no color class: it inherits the surface's text color.
7. On a dark surface (`inverse`, `brand-strong`, `teal`, `umber`), a component switches to its inverse tokens with the `on-dark:` variant (`on-dark:text-inverse-text`). Never pick a light color by hand for a dark section.
8. A dynamic value that is data, not looks (a chart bar's length, a progress percentage), may use `style={{ width: \`${n}%\` }}` or a CSS variable. Nothing else goes in `style={{}}`.
9. Never edit `src/styles/tokens.css` by hand. Change tokens through the canvas, so Figma and the project stay the same.
