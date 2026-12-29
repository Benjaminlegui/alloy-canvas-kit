// Keeps canvas-kit.json in step with the code: every component and block has an entry, and the variations are the
// ones the block exports. `npm run manifest` updates the file, `npm run check` only reports what is out of date.
import fs from "node:fs"
import path from "node:path"

const root = path.resolve(import.meta.dirname, "..")
const file = path.join(root, "canvas-kit.json")
const manifest = JSON.parse(fs.readFileSync(file, "utf8"))
const files = (dir) =>
  fs.readdirSync(path.join(root, dir)).filter((name) => /^[A-Z].*\.tsx$/.test(name)).map((name) => `${dir}/${name}`)
const nameOf = (rel) => path.basename(rel, ".tsx")

function variations(rel) {
  const list = /export const \w+Variations = \[([^\]]*)\]/.exec(fs.readFileSync(path.join(root, rel), "utf8"))?.[1] ?? ""
  return [...list.matchAll(/"([^"]+)"/g)].map((match) => match[1])
}

// The entries keep their order and Figma names; new files go last.
function sync(entries, paths, build) {
  const known = new Map(entries.map((entry) => [entry.name, entry]))
  const byName = new Map(paths.map((rel) => [nameOf(rel), rel]))
  const names = [...entries.map((entry) => entry.name).filter((name) => byName.has(name)), ...[...byName.keys()].filter((name) => !known.has(name))]
  return names.map((name) => build(name, byName.get(name), known.get(name) ?? {}))
}

const internal = new Set(["Contained", "Field"])
const next = {
  ...manifest,
  components: sync(manifest.components, files("src/kit/ds").filter((rel) => !internal.has(nameOf(rel))), (name, _rel, old) => ({
    name,
    ...(old.figma ? { figma: old.figma } : {}),
  })),
  blocks: sync(manifest.blocks, [...files("src/kit/layout"), ...files("src/kit/blocks")], (name, rel, old) => ({
    name,
    ...(old.figma ? { figma: old.figma } : {}),
    ...(rel.startsWith("src/kit/blocks/") ? {} : { path: rel }),
    variations: variations(rel),
  })),
}

const text = JSON.stringify(next, null, 2) + "\n"
if (text === fs.readFileSync(file, "utf8")) {
  console.log(`canvas-kit.json is up to date: ${next.components.length} components, ${next.blocks.length} blocks.`)
} else if (process.argv.includes("--check")) {
  console.error("canvas-kit.json is out of date. Run `npm run manifest`.")
  process.exit(1)
} else {
  fs.writeFileSync(file, text)
  console.log("canvas-kit.json updated.")
}
