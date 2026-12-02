import { writeFileSync } from 'node:fs'
import { palettes, defaultPalette } from '../src/lib/palettes'

const blocks = palettes.map(p => {
  const selector = p.name === defaultPalette ? `:host, :root, [data-palette="${p.name}"], :host([data-palette="${p.name}"])` : `[data-palette="${p.name}"], :host([data-palette="${p.name}"])`
  return `${selector} {\n  color-scheme: ${p.mode};\n${Object.entries(p.vars).map(([k, v]) => `  --${k}: ${v};`).join('\n')}\n}`
})
writeFileSync('src/palettes.css', `/* Generated from lib/palettes.ts. */\n${blocks.join('\n\n')}\n`)
