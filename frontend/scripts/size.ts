import { gzipSync } from 'node:zlib'
import { readFileSync, readdirSync } from 'node:fs'
import { build } from 'vite'
import { resolve } from 'node:path'

const dir = resolve('../custom_components/pinea_dashboard/frontend')
const bundle = readFileSync(`${dir}/pinea-dashboard.js`)
const js = gzipSync(bundle).length
// Measure compiled CSS independently as well as inside the shipped JS budget.
const result = await build({
  configFile: false,
  logLevel: 'silent',
  plugins: [(await import('@tailwindcss/vite')).default()],
  build: { write: false, rollupOptions: { input: 'src/styles.css' } },
})
const outputs = Array.isArray(result) ? result : [result]
const css = outputs.flatMap(r => 'output' in r ? r.output : []).filter(o => o.type === 'asset' && o.fileName.endsWith('.css')).map(o => o.type === 'asset' ? o.source : '').join('')
const cssGzip = gzipSync(css).length
console.log(`pinea-dashboard.js: ${(bundle.length / 1024).toFixed(2)} KiB raw, ${(js / 1024).toFixed(2)} KiB gzip (limit 180 KiB)`)
console.log(`CSS (inlined): ${(cssGzip / 1024).toFixed(2)} KiB gzip (limit 30 KiB)`)
if (js > 180 * 1024 || cssGzip > 30 * 1024) throw new Error('Panel exceeds gzip budget')
if (readdirSync(dir).join() !== 'pinea-dashboard.js') throw new Error('Build must emit exactly one ES module')
