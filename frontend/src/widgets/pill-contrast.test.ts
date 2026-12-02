import { expect, it } from 'vitest'
import { palettes } from '@/lib/palettes'

type RGB = [number, number, number]
const rgb = (hex: string): RGB => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255) as RGB
const mix = (a: RGB, b: RGB, weight: number): RGB => a.map((v, i) => v * weight + b[i] * (1 - weight)) as RGB
const luminance = (c: RGB) => c.map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [.2126, .7152, .0722][i], 0)
const contrast = (a: RGB, b: RGB) => (Math.max(luminance(a), luminance(b)) + .05) / (Math.min(luminance(a), luminance(b)) + .05)

it('keeps pill text above 4.5:1 across all five palettes and accent overrides, including sand', () => {
  for (const palette of palettes) {
    const fg = rgb(palette.vars.foreground)
    const off = rgb(palette.vars['surface-2'])
    const muted = mix(rgb(palette.vars['muted-foreground']), fg, .92)
    expect(contrast(muted, off), `${palette.name} off state`).toBeGreaterThanOrEqual(4.5)
    for (const accent of palettes) {
      const primary = rgb(accent.vars.primary)
      const on = mix(primary, off, .18)
      const state = mix(fg, on, .78)
      expect(contrast(fg, on), `${palette.name}/${accent.name} name`).toBeGreaterThanOrEqual(4.5)
      expect(contrast(state, on), `${palette.name}/${accent.name} on state`).toBeGreaterThanOrEqual(4.5)
      expect(contrast(rgb(accent.vars['primary-foreground']), primary), `${accent.name} circle`).toBeGreaterThanOrEqual(4.5)
    }
  }
})
