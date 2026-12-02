// @vitest-environment happy-dom
import { act } from 'react'
import { readFileSync } from 'node:fs'
import { afterEach, expect, it, vi } from 'vitest'
import { PineaDashboardPanel } from './entry'
import { createMockHass, DEV_LAYOUT_KEY } from '../dev/mock-hass'
import { renderCounts } from './widgets/EntityTile'
import { BACKGROUND_URL } from './ha/background'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
const css = readFileSync('src/styles.css', 'utf8')

afterEach(async () => {
  await act(async () => { document.querySelectorAll('pinea-dashboard-panel').forEach(panel => panel.remove()) })
  vi.restoreAllMocks()
  localStorage.clear()
})

it('mounts the panel, scopes entity renders, navigates rooms and round-trips live settings', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage, hass => { panel.hass = hass })
  panel.hass = mock.hass
  await act(async () => { document.body.append(panel) })
  expect(panel.shadowRoot!.mode).toBe('open')
  expect(document.head.querySelector('style')).toBeNull()
  expect(panel.shadowRoot!.adoptedStyleSheets.length || panel.shadowRoot!.querySelectorAll('style').length).toBe(1)
  expect(panel.shadowRoot!.querySelector('h1')?.textContent).toBe('Home')
  expect(panel.shadowRoot!.querySelectorAll('.pill-tile').length).toBeGreaterThan(8)
  expect(panel.shadowRoot!.querySelectorAll('h1')).toHaveLength(1)
  const before = new Map(renderCounts)
  await act(async () => {
    mock.update('light.living_room_christmas_tree', 'off')
    await new Promise(resolve => requestAnimationFrame(resolve))
  })
  const changed = [...renderCounts].filter(([key, count]) => count !== before.get(key)).map(([key]) => key)
  expect(changed).toEqual(['room:living_room:light.living_room_christmas_tree'])

  const buttons = () => [...panel.shadowRoot!.querySelectorAll<HTMLButtonElement>('button')]
  const room = buttons().find(button => button.textContent?.trim() === 'Office')!
  await act(async () => room.click())
  expect(panel.shadowRoot!.querySelector('h1')?.textContent).toBe('Office')
  const settings = panel.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Settings"]')!
  await act(async () => settings.click())
  const sand = [...panel.shadowRoot!.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.trim() === 'Sand')!
  expect(sand).toBeDefined()
  await act(async () => sand.click())
  expect(panel.dataset.palette).toBe('sand')
  const save = [...panel.shadowRoot!.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.includes('Save for all devices'))!
  await act(async () => save.click())
  expect(JSON.parse(localStorage.getItem(DEV_LAYOUT_KEY)!).palette).toBe('sand')

  await act(async () => settings.click())
  const frost = [...panel.shadowRoot!.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.trim() === 'Frost')!
  await act(async () => frost.click())
  expect(panel.dataset.palette).toBe('frost')
  const close = [...panel.shadowRoot!.querySelectorAll<HTMLButtonElement>('.settings-actions button')].find(button => button.textContent?.trim() === 'Close')!
  await act(async () => close.click())
  expect(panel.dataset.palette).toBe('sand')
})

it('reverts an optimistic toggle and announces a service failure', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage, hass => { panel.hass = hass })
  panel.hass = mock.hass
  await act(async () => { document.body.append(panel) })
  vi.spyOn(mock.hass, 'callService').mockRejectedValue(new Error('Offline'))
  const tile = panel.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label^="Christmas Tree:"]')!
  expect(tile).toBeDefined()
  await act(async () => tile.click())
  expect(tile.getAttribute('aria-pressed')).toBe('true')
  expect(tile.getAttribute('aria-busy')).toBe('false')
  expect(panel.shadowRoot!.querySelector('[role=status]')?.textContent).toContain('Could not update Christmas Tree')
})

it('isolates repeated ?ticks-style power updates to the one power widget', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage, hass => { panel.hass = hass })
  panel.hass = mock.hass
  await act(async () => { document.body.append(panel) })
  const before = new Map(renderCounts)
  for (const watts of ['101.2', '208.4', '31.7']) {
    await act(async () => {
      mock.update('sensor.living_room_christmas_tree_current_consumption', watts)
      await new Promise(resolve => requestAnimationFrame(resolve))
    })
  }
  const changed = [...renderCounts].filter(([key, count]) => count !== before.get(key)).map(([key]) => key)
  expect(changed).toEqual(['room:living_room:light.living_room_christmas_tree'])
  expect(renderCounts.get(changed[0])! - before.get(changed[0])!).toBe(3)
  expect(panel.shadowRoot!.querySelector('[data-widget-id="room:living_room:light.living_room_christmas_tree"] .pill-state')?.textContent).toContain('31.7')
})

it('keeps edits transactional across settings, remote events, cancel and save', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage, hass => { panel.hass = hass })
  panel.hass = mock.hass
  await act(async () => { document.body.append(panel) })
  const click = async (label: string) => {
    const button = [...panel.shadowRoot!.querySelectorAll<HTMLButtonElement>('button')].find(b => b.getAttribute('aria-label') === label || b.textContent?.trim() === label)
    expect(button, label).toBeDefined()
    await act(async () => button!.click())
  }
  await click('Edit dashboard')
  await act(async () => panel.shadowRoot!.querySelector<HTMLButtonElement>('.climate-tile')!.closest('.widget-slot')!.querySelector<HTMLButtonElement>('[aria-label="Size L"]')!.click())
  expect(panel.shadowRoot!.querySelector('.climate-tile')?.getAttribute('data-size')).toBe('l')
  await click('Settings')
  await click('Sand')
  await click('Apply settings')
  expect(panel.dataset.palette).toBe('sand')
  expect(localStorage.getItem(DEV_LAYOUT_KEY)).toBeNull()
  await act(async () => mock.reloadLayout())
  expect(panel.shadowRoot!.querySelector('.climate-tile')?.getAttribute('data-size')).toBe('l')
  await click('Cancel')
  expect(panel.shadowRoot!.querySelector('.climate-tile')?.getAttribute('data-size')).toBe('s')
  expect(panel.dataset.palette).toBe('frost')
  await click('Edit dashboard')
  await act(async () => panel.shadowRoot!.querySelector<HTMLButtonElement>('.climate-tile')!.closest('.widget-slot')!.querySelector<HTMLButtonElement>('[aria-label="Size L"]')!.click())
  await click('Save')
  const saved = JSON.parse(localStorage.getItem(DEV_LAYOUT_KEY)!)
  expect(saved.views[0].sections[0].widgets.find((w: { type: string }) => w.type === 'climate').size).toBe('l')
  expect(panel.shadowRoot!.querySelector('.edit-bar')).toBeNull()
})

it('hides layout editing from non-admins', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage)
  panel.hass = { ...mock.hass, user: { ...mock.hass.user, is_admin: false } }
  await act(async () => { document.body.append(panel) })
  expect(panel.shadowRoot!.querySelector('[aria-label="Edit dashboard"]')).toBeNull()
  await act(async () => panel.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Settings"]')!.click())
  expect(panel.shadowRoot!.querySelector('[aria-label="Background photo"]')).toBeNull()
})

it.each([767, 768, 1280])('renders one responsive navigation at %ipx and uses the section grid', async width => {
  const media = window.matchMedia('(min-width: 768px)')
  Object.defineProperty(media, 'matches', { value: width >= 768 })
  vi.spyOn(window, 'matchMedia').mockReturnValue(media)
  const panel = new PineaDashboardPanel()
  panel.hass = createMockHass(localStorage).hass
  await act(async () => document.body.append(panel))
  const shadow = panel.shadowRoot!
  expect(shadow.querySelectorAll('nav[aria-label="Rooms"]')).toHaveLength(1)
  expect(shadow.querySelector('.desktop-navigation')).toBeNull()
  expect(shadow.querySelector(width >= 768 ? '.top-navigation' : '.mobile-navigation')).not.toBeNull()
  expect(shadow.querySelector(width >= 768 ? '.mobile-navigation' : '.top-navigation')).toBeNull()
  expect(shadow.querySelector('#view-content.section-grid')).not.toBeNull()
  expect(shadow.querySelectorAll('.room-section').length).toBeGreaterThan(3)
  expect(shadow.querySelector('.app-header .summary-row')).not.toBeNull()
  expect(shadow.querySelector('#view-content .summary-row')).toBeNull()
  expect(css).toContain('@media (min-width: 1024px)')
  expect(css).toContain('grid-template-columns: repeat(auto-fill, minmax(340px, 1fr))')
  expect(css).toContain('.section-grid > :not(.room-section) { grid-column: 1 / -1; }')
  expect(css).toContain('.room-section > .widget-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }')
  if (width >= 768) {
    expect(shadow.querySelector('.header-actions button')).toBeNull()
    const menu = shadow.querySelector<HTMLDetailsElement>('.navigation-menu')!
    await act(async () => { menu.open = true; menu.querySelector<HTMLButtonElement>('[aria-label="Settings"]')!.click() })
    expect(shadow.querySelector('[role=dialog]')?.textContent).toContain('Background photo')
    await act(async () => shadow.querySelector<HTMLButtonElement>('.settings-actions button')!.click())
    const map = [...menu.querySelectorAll('button')].find(b => b.textContent === 'Map')!
    await act(async () => { menu.open = true; map.click() })
    expect(shadow.querySelector('h1')?.textContent).toBe('Map')
    expect(menu.open).toBe(false)
    await act(async () => { menu.open = true; menu.querySelector<HTMLButtonElement>('[aria-label="Edit dashboard"]')!.click() })
    expect(shadow.querySelector('.edit-bar')).not.toBeNull()
  }
})

it('switches navigation when the media query changes', async () => {
  let wide = false
  const media = window.matchMedia('(min-width: 768px)')
  Object.defineProperty(media, 'matches', { get: () => wide })
  vi.spyOn(window, 'matchMedia').mockReturnValue(media)
  const panel = new PineaDashboardPanel()
  panel.hass = createMockHass(localStorage).hass
  await act(async () => document.body.append(panel))
  expect(panel.shadowRoot!.querySelector('.mobile-navigation')).not.toBeNull()
  await act(async () => { wide = true; media.dispatchEvent(new Event('change')) })
  expect(panel.shadowRoot!.querySelector('.top-navigation')).not.toBeNull()
  expect(panel.shadowRoot!.querySelector('.mobile-navigation')).toBeNull()
})

it('stages background changes, persists the uploaded version, and removes the photo', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage)
  panel.hass = mock.hass
  const fetch = vi.spyOn(mock.hass, 'fetchWithAuth')
  await act(async () => document.body.append(panel))
  const shadow = panel.shadowRoot!
  const click = async (label: string) => {
    const button = [...shadow.querySelectorAll<HTMLButtonElement>('button')].find(b => b.getAttribute('aria-label') === label || b.textContent?.trim() === label)!
    await act(async () => button.click())
  }
  const choose = async () => {
    const input = shadow.querySelector<HTMLInputElement>('[aria-label="Background photo"]')!
    Object.defineProperty(input, 'files', { value: [new File(['<svg/>'], 'photo.svg', { type: 'image/svg+xml' })] })
    await act(async () => input.dispatchEvent(new Event('change', { bubbles: true })))
  }
  await click('Settings')
  await choose()
  await click('Close')
  expect(fetch).not.toHaveBeenCalled()
  await click('Settings')
  await choose()
  fetch.mockResolvedValueOnce(Response.json({ version: 501 }))
  localStorage.setItem('pinea-dashboard.background.501', 'data:image/jpeg;base64,dGlueQ==')
  await click('Save for all devices')
  expect(fetch).toHaveBeenCalledWith(BACKGROUND_URL, expect.objectContaining({ method: 'POST' }))
  expect(JSON.parse(localStorage.getItem(DEV_LAYOUT_KEY)!).backgroundVersion).toBe(501)
  expect(shadow.querySelector<HTMLImageElement>('.background-photo img')?.src).toBe('data:image/jpeg;base64,dGlueQ==')
  await click('Settings')
  await click('Remove photo')
  await click('Save for all devices')
  expect(fetch).toHaveBeenCalledWith(BACKGROUND_URL, { method: 'DELETE' })
  expect(JSON.parse(localStorage.getItem(DEV_LAYOUT_KEY)!).backgroundVersion).toBeUndefined()
  expect(shadow.querySelector('.background-photo')).toBeNull()
})
