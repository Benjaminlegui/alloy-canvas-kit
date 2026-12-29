# Component index

Import every component from `"./kit"`.

| Component | Use for | Key props |
|---|---|---|
| `Section` | The root of every block | `surface` (`surfaces`): page · subtle · inverse · brand · brand-strong · brand-subtle · mint · teal · sand · umber; `as`; `id`; `aria-labelledby` |
| `SectionHeader` | A block's intro: eyebrow, title, description, up to two actions | `eyebrow`, `title`, `description`, `primaryAction`, `secondaryAction` (an `Action`: `label`, `href`, `variant`), `headingLevel`, `headingSize`, `headingId`, `align` |
| `Heading` | Every heading | `as`: h1–h6 (HTML level) · `size`: display, h1–h6 (text style) |
| `Eyebrow` | The short label above a heading (Preheader style) | `children` |
| `Button` | Every action and every link styled as a button, and icon buttons | `variant` (`buttonVariants`): primary · secondary · link · ghost; `size`: small · medium · large; `href`; `icon` (an icon name or element); `iconPosition`; `iconOnly` + `aria-label`; `loading`; `disabled` |
| `Icon` | Every icon (with `icon-paths.ts`) | `name` (`iconNames`); `size`: 16 · 20 · 24; `title` when it means something |
| `Media` | Every image from the content, and the image placeholder | `image` (`ImageAsset`: `src`, `alt`, `width`, `height`); `ratio` (`mediaRatios`); `rounded`; `priority` for the LCP image |
| `Card` | A content card; with `href` the whole card is one link | `title`, `titleAs`, `eyebrow`, `description`, `media`, `href` or `footer` |
| `Carousel` | Slides that move a page at a time (testimonials, logos, galleries) | `label` or `aria-labelledby`; `perView` (1–4, or per breakpoint); `peek`; `gap`; `controls`: status · dots · both · none; `autoplay`, `interval`; `loop`; `labels` |
| `Tabs` | Panels the visitor switches between | `items`, `label`, `style`: underline · pill · segmented; `defaultValue`/`value`; `syncHash` |
| `Accordion` | Panels that expand and collapse, FAQs | `items`, `style`: bordered · flush · icon-led; `type`: single · multiple; `defaultOpen`; `headingAs` |
| `Input` | Single-line text fields, search | `label`, `hint`, `error`, `size`: medium · large; `leadingIcon`, `trailingIcon`, `prefix`, `suffix`, every native input prop |
| `Textarea` | Multi-line text | `label`, `hint`, `error`, `showCount` with `maxLength` |
| `Select` | Choosing one value (native) or several (`multiple`) from a list | `label`, `options`, `placeholder`, `multiple` |
| `Checkbox` | One on/off choice, or several independent ones | `label`, `description`, `indeterminate`, `error` |
| `RadioGroup` | One choice out of a few | `legend`, `name`, `options`, `style`: plain · card; `error` |
| `Toggle` | A setting that applies right away (monthly/annual) | `label`, `hideLabel`, `description`, `checked`/`defaultChecked`, `onCheckedChange` |
| `Badge` | A static status or count label | `tone` (`badgeTones`): neutral · primary · success · warning · error · info; `leading`: none · dot · icon |
| `Tag` | A category or filter label, removable with `onRemove` | `label`, `variant`: default · colored |
| `Avatar`, `AvatarGroup` | A person's photo, initials or icon | `name`, `src`, `size`: small · medium · large; `status` |
| `Divider` | A rule between pieces of content | `orientation`, `label` |
| `Breadcrumb` | Where the page sits in the site | `items`, `type`: default · collapsed |
| `Pagination` | Paging through results | `page`, `total`, `type`: numbered · previous-next · compact; `getHref` or `onChange` |
| `DropdownMenu` | A menu of actions (not navigation, not form choices) | `label`, `items`, `align` |
| `Alert` | An inline status message | `tone`: info · success · warning · error; `title`; `action`; `onDismiss` |
| `Tooltip` | A short hint for one control | `content`, `placement`, `theme`: dark · light |
| `Modal` | A dialog opened by the visitor (lightbox, drawer content, confirmation) | `open`, `onClose`, `title`, `size`: small · medium · large · full-screen; `variant`: default · destructive; `onConfirm` or `footer` |
| `Reveal`, `RevealGroup`, `RevealItem` | Entrance animations on scroll (see `motion.md`) | `as` |
