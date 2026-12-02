// @vitest-environment happy-dom
import { act } from 'react'
import { expect, it } from 'vitest'
import type { PineaDashboardPanel } from '@/entry'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

it('boots the actual Vite harness entry, including custom-element registration', async () => {
  document.body.innerHTML = '<pinea-dashboard-panel></pinea-dashboard-panel>'
  await act(async () => { await import('./main') })
  const panel = document.querySelector<PineaDashboardPanel>('pinea-dashboard-panel')!
  expect(customElements.get('pinea-dashboard-panel')).toBeDefined()
  expect(panel.shadowRoot!.querySelector('h1')?.textContent).toBe('Home')
  expect(panel.hass.states['weather.home'].state).toBe('sunny')
  await act(async () => panel.remove())
})
