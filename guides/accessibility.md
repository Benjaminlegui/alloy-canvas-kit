# Accessibility

Target: **WCAG 2.2 AA** on every page. The design system's tokens are chosen for AA contrast on every surface; the rest depends on structure and behavior. The kit's components already follow the patterns below: use them instead of rebuilding a widget.

## Page structure

- `<html lang="…">` matches the site language.
- The first focusable element is a **skip link**: "Skip to content" → `#main`. Visually hidden until focused. `src/App.tsx` has one.
- Landmarks: `header` (with `nav`), `main id="main"`, `footer`. One `main` per page. A second `nav` gets an `aria-label` ("Footer").
- **One `h1` per page.** Headings never skip a level (`h2` → `h4` is wrong). Never pick a heading level for its size: size is the `Heading` `size` prop.
- Each block's `Section` has `aria-labelledby` pointing to its heading.

## Keyboard and focus

- Everything interactive is reachable and usable with the keyboard, in visual order. No positive `tabindex`.
- Focus is always visible: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring`. Never `outline-none` without a replacement.
- Opening a modal or menu moves focus into it; `Escape` closes it; closing returns focus to the trigger. Modals trap focus (`Modal` uses the native dialog, which does).

## Semantics

- Links navigate, buttons act . No clickable `div` or `span`.
- Icon-only controls have `aria-label`. Decorative icons and images are hidden (`Icon` without `title`, `Media` with `alt: ""`).
- Lists are `ul`/`ol`. Data tables use `th` with `scope`, and a `caption` or `aria-labelledby`.
- Link text says where it goes ("See pricing"), never "Click here" or a bare "Learn more" repeated on one page without context (a visually hidden suffix or `aria-label` adds it).

## Images and media

- Every meaningful image has `alt` describing what it shows in context. Decorative images: `alt=""`.
- No text baked into images.
- Text on photography always sits on a protection overlay (`bg-overlay-scrim`) so it keeps AA contrast.
- Video: captions for speech; no autoplay with sound; background video is muted and has a pause control.

## Color and motion

- Never convey meaning by color alone (errors also have text or an icon; `Badge` and `Alert` carry text).
- Respect `prefers-reduced-motion`: animations and transitions go to 0 .
- Carousels do not auto-advance, or have a visible pause control and stop on hover and focus (`Carousel autoplay` does).

## Forms

- Every field has a visible `<label>` linked to it (`Input`, `Textarea`, `Select`, `Checkbox`, `RadioGroup` and `Toggle` do it from `label`/`legend`). Placeholder is never the label.
- Required fields say so in text. Use `autoComplete` for name, email, phone, address.
- Errors: text next to the field, linked with `aria-describedby`, field marked `aria-invalid="true"` (pass `error` to the field component), focus moves to the first error on submit.
- Success and status messages use a live region (`role="status"`).

## Touch and zoom

- Interactive targets are at least **24 × 24 px** (WCAG 2.2 AA, padding counts). Primary actions, navigation links and form controls use Button `medium` (40 px) or `large` (48 px); `small` (32 px) is for dense UI only.
- The page works at 200% zoom and at 320 px wide without horizontal scrolling.

## Widget patterns

| Widget | Pattern | Kit component |
|---|---|---|
| Tabs (Tabbed Content) | `role="tablist"` / `tab` / `tabpanel`, `aria-selected`, `aria-controls`; arrow keys and Home/End move between tabs; inactive tabs get `tabIndex={-1}` | `Tabs` |
| Accordion, FAQ | A `button` with `aria-expanded` and `aria-controls` per item; answers get `role="region"` only when there are six or fewer | `Accordion` |
| Modal | `role="dialog"`, `aria-modal="true"`, `aria-labelledby`; focus trap; `Escape` closes; focus returns to the trigger | `Modal` |
| Menu (mobile nav) | Toggle `button` with `aria-expanded` and `aria-controls`; `Escape` closes it, choosing a link closes it, focus returns to the button | `SiteHeader` |
| Menu button (actions) | `aria-haspopup`, `aria-expanded`, `role="menu"` / `menuitem`, arrow keys | `DropdownMenu` |
| Carousel | `aria-roledescription="carousel"`; previous/next are `button`s with labels; slides labelled "2 of 5"; keyboard and swipe parity; pause control when it rotates | `Carousel` |
| Tooltip | `role="tooltip"`, linked with `aria-describedby`; shows on hover and focus, `Escape` hides it; never the only name of a control | `Tooltip` |
| Switch | `role="switch"` with `aria-checked` | `Toggle` |

- Filters (category chips, toggles that change a list): the buttons sit in a `role="group"` with a label, each uses `aria-pressed`, and the result is announced in a polite live region ("Showing 3 posts in Research"). The selected filter is kept in the URL (`?category=research`) and read from it on load.
- Form errors: on submit, set the errors, then move focus to the first invalid field after the error messages have rendered (in an effect that runs after the errors change, not in the submit handler).
- Sortable tables: the sort control is a `button` inside the `th`, and the `th` carries `aria-sort`.
- Content that changes on its own (a count-up, a filtered list, a carousel status) is announced with `aria-live="polite"`, or not at all when it is decorative.

## Before you finish a page

- [ ] One `h1`, ordered headings, landmarks, skip link.
- [ ] Every image has `alt` (or `alt=""` if decorative).
- [ ] Tab through the page: every control reachable, focus visible, nothing trapped by accident.
- [ ] Widgets follow the patterns above.
- [ ] No information conveyed by color alone; reduced motion respected.
