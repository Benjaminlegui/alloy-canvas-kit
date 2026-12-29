# Alloy Kit for Design Canvas

The components and page sections of the Alloy starter design system, ready for Design Canvas. An admin adds this repository to the canvas once. People choose it when they create a project, and the project keeps it until it is done.

## What's in it

| Path | What |
|---|---|
| `canvas-kit.json` | The kit's name, version, Figma starter, components and blocks |
| `src/` | Copied into each new project: `App.tsx` with the header and footer, the theme, `pages/` and `kit/` |
| `src/pages/` | The starter home page and `pages.json`, the list of pages |
| `src/kit/ds/` | Components, imported from `./kit` |
| `src/kit/blocks/` | Page sections, imported from `./kit/blocks` |
| `src/kit/layout/` | Header and footer, imported from `./kit/layout` |
| `examples/` | Sample props for every component and block. Claude reads them; projects don't get a copy |
| `guides/` | How to build with the kit, written for Claude |

## Changing the kit

1. Edit the files, then run `npm install` once and `npm run manifest` when you added a component, a block or a variation.
2. Run `npm run check`. It checks the types and that `canvas-kit.json` matches the code.
3. Raise `version` in `canvas-kit.json` and `package.json`, and push.
4. In the canvas, choose **Update** on the kit. New projects get the new version. Existing projects keep the version they started with.

## Limits

- Only `react` and `react-dom` can be imported. No other package is available in the canvas.
- The canvas doesn't take font files. Link fonts by URL in `src/styles/fonts.css`. The heading font, Visby CF, needs a web license and a hosted link. Until then headings use a fallback font.
- `src/` may hold up to 300 files, and the whole kit up to 5 MB.
