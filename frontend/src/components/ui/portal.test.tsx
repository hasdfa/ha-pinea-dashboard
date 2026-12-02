// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { act } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { PineaDashboardPanel, installStyles } from '@/entry'
import { createMockHass } from '../../../dev/mock-hass'
import { notify } from '@/lib/notifications'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
afterEach(async () => {
  await act(async () => document.querySelectorAll('pinea-dashboard-panel').forEach(p => p.remove()))
  vi.restoreAllMocks()
})

it('keeps Sheet portals and toast portals inside the open shadow root with host-scoped palettes', async () => {
  const panel = new PineaDashboardPanel()
  panel.hass = createMockHass({ getItem: () => null, setItem: () => {} }).hass
  await act(async () => document.body.append(panel))
  const root = panel.shadowRoot!
  await act(async () => root.querySelector<HTMLButtonElement>('[aria-label="Settings"]')!.click())
  expect(root.querySelector('#pinea-portals [role=dialog]')).not.toBeNull()
  expect(document.querySelector('[role=dialog]')).toBeNull()
  const sand = [...root.querySelectorAll<HTMLButtonElement>('button')].find(b => b.textContent === 'Sand')!
  await act(async () => sand.click())
  expect(panel.dataset.palette).toBe('sand')
  expect(document.documentElement.dataset.palette).toBeUndefined()
  await act(async () => notify('Scoped toast'))
  expect(root.querySelector('#pinea-portals [role=status]')?.textContent).toContain('Scoped toast')
  expect(document.querySelector('[role=status]')).toBeNull()
})

it('adopts compiled CSS or injects a style fallback with Tailwind defaults on the host', () => {
  const host = document.createElement('div')
  const shadow = host.attachShadow({ mode: 'open' })
  const replace = vi.spyOn(CSSStyleSheet.prototype, 'replaceSync').mockImplementation(() => { throw new Error('Unsupported') })
  installStyles(shadow)
  expect(shadow.querySelector('style')).not.toBeNull()
  const css = readFileSync('src/styles.css', 'utf8')
  expect(css).toContain('--tw-ring-shadow')
  expect(css).toContain(':host')
  expect(css).toContain('safe-area-inset-bottom')
  replace.mockRestore()
  const second = document.createElement('div').attachShadow({ mode: 'open' })
  installStyles(second)
  expect(second.adoptedStyleSheets).toHaveLength(1)
  expect(second.querySelector('style')).toBeNull()
})
