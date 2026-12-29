# Building with this kit

Pages are made of blocks, and blocks are made of components. The kit has every component and block of the design system in Figma, so most pages need no new sections.

## Choosing

1. Find the block in `blocks.md`. It gives each Figma name, its import and its variations. "Image right / text left" is a Media & Text variation, not a new block.
2. Read the block's example before you use it for the first time. It shows the props each variation needs.
3. Use the block from `kit/blocks`, or `kit/layout` for the header and footer. Put the page's own copy in its props.
4. When no block or variation fits, build a section in the project's `src/` from the components in `components.md`, and say so: it may belong in the kit.

```tsx
// In src/pages/Pricing.tsx
import { Hero, Pricing } from "../kit/blocks"
import { Button, Section } from "../kit"
```

`Accordion` and `Carousel` exist twice: the component in `kit` and the page section in `kit/blocks`. Rename one when a file needs both: `import { Accordion as AccordionBlock } from "../kit/blocks"`.

## Rules

1. **Backgrounds are surfaces.** Set a section's background with its `surface` prop: page, subtle, inverse, brand, brand-strong, brand-subtle, mint, teal, sand or umber. A variation called "dark" or "tinted" in Figma is a surface.
2. **Tokens only.** Use the theme's utilities (`tokens.md`). No hex colors, arbitrary values such as `p-[22px]`, or inline visual styles.
3. **`className` on a component is for layout only:** margin, width and placement. A different look is a new variant in the component.
4. **One primary button per view.** The next action is secondary, the third a link.
5. **One `h1` per page.** The first block gets `headingLevel="h1"`; the others keep `h2`.
6. **Images go through the `image` props or `Media`,** with alt text, width and height. Without a `src` they show the placeholder.
7. **Nothing at the top of the page waits for an animation.** Use `Reveal`, or `RevealGroup` with `RevealItem`, from the second section down.
8. **Two breakpoints:** `md` and `lg`. Text styles change size by themselves.

## Pages

Each page is a file in `src/pages/`, listed in `src/pages/pages.json`. A page holds only its blocks. `src/App.tsx` holds what every page shares: the header, the footer and `<main id="main">`. Its links come from the list of pages, so a new page shows up in the navigation. Link to a page by its path, such as `/pricing`. The `transparent` header lies over the first block, so in `src/App.tsx` put the header and `main` in one `<div className="relative">` and give that block a dark surface.

Forms, search, maps and videos take their address as a prop. The page works without one, and a developer connects it later.

See `accessibility.md` for structure and keyboard rules.
