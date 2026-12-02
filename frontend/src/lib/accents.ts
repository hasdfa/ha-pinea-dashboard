import type { CSSProperties } from 'react'
import type { Accent } from '@/layout/types'
import { palettes } from './palettes'

function fromPalette(name: string): CSSProperties {
  const vars = palettes.find(p => p.name === name)!.vars
  return Object.fromEntries(['primary', 'primary-deep', 'primary-soft', 'primary-foreground'].map(key => [`--${key}`, vars[key]]))
}

export const accentStyles: Record<Accent, CSSProperties> = {
  auto: {}, blue: fromPalette('frost'), green: fromPalette('fairway'), yellow: fromPalette('canopy'), amber: fromPalette('ember'),
  red: { '--primary': 'var(--destructive)', '--primary-deep': 'var(--destructive)', '--primary-soft': 'var(--destructive)', '--primary-foreground': palettes[0].vars['primary-foreground'] } as CSSProperties,
}
