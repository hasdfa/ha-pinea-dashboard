// @vitest-environment happy-dom
import { act } from 'react'
import { afterEach, expect, it, vi } from 'vitest'
import { PineaDashboardPanel } from './entry'
import { createMockHass, DEV_LAYOUT_KEY } from '../dev/mock-hass'
import { renderCounts } from './widgets/EntityTile'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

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
  expect(document.head.querySelectorAll('#pinea-dashboard-styles')).toHaveLength(1)
  expect(panel.querySelector('h1')?.textContent).toBe('Home')
  expect(panel.querySelectorAll('.entity-tile')).toHaveLength(16)
  const before = new Map(renderCounts)
  await act(async () => {
    mock.update('light.living_room_christmas_tree', 'off')
    await new Promise(resolve => requestAnimationFrame(resolve))
  })
  const changed = [...renderCounts].filter(([key, count]) => count !== before.get(key)).map(([key]) => key)
  expect(changed).toEqual(['power:light.living_room_christmas_tree'])

  const buttons = () => [...panel.querySelectorAll<HTMLButtonElement>('button')]
  const room = buttons().find(button => button.textContent?.trim() === 'Office')!
  await act(async () => room.click())
  expect(panel.querySelector('h1')?.textContent).toBe('Office')
  const settings = panel.querySelector<HTMLButtonElement>('[aria-label="Settings"]')!
  await act(async () => settings.click())
  const sand = [...document.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.trim() === 'Sand')!
  expect(sand).toBeDefined()
  await act(async () => sand.click())
  expect(document.documentElement.dataset.palette).toBe('sand')
  const save = [...document.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.includes('Save for all devices'))!
  await act(async () => save.click())
  expect(JSON.parse(localStorage.getItem(DEV_LAYOUT_KEY)!).palette).toBe('sand')

  await act(async () => settings.click())
  const frost = [...document.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.trim() === 'Frost')!
  await act(async () => frost.click())
  expect(document.documentElement.dataset.palette).toBe('frost')
  const close = [...document.querySelectorAll<HTMLButtonElement>('.settings-actions button')].find(button => button.textContent?.trim() === 'Close')!
  await act(async () => close.click())
  expect(document.documentElement.dataset.palette).toBe('sand')
})

it('reverts an optimistic toggle and announces a service failure', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage, hass => { panel.hass = hass })
  panel.hass = mock.hass
  await act(async () => { document.body.append(panel) })
  vi.spyOn(mock.hass, 'callService').mockRejectedValue(new Error('Offline'))
  const tile = panel.querySelector<HTMLButtonElement>('[aria-label="Christmas Tree: on"]')!
  expect(tile).toBeDefined()
  await act(async () => tile.click())
  expect(tile.getAttribute('aria-pressed')).toBe('true')
  expect(tile.getAttribute('aria-busy')).toBe('false')
  expect(panel.querySelector('[role=status]')?.textContent).toContain('Could not update Christmas Tree')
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
  expect(changed).toEqual(['power:light.living_room_christmas_tree'])
  expect(renderCounts.get(changed[0])! - before.get(changed[0])!).toBe(3)
  expect(panel.querySelector('[data-widget-id="power:light.living_room_christmas_tree"] .tile-value')?.textContent).toContain('31.7')
})

it('keeps edits transactional across settings, remote events, cancel and save', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage, hass => { panel.hass = hass })
  panel.hass = mock.hass
  await act(async () => { document.body.append(panel) })
  const click = async (label: string) => {
    const button = [...document.querySelectorAll<HTMLButtonElement>('button')].find(b => b.getAttribute('aria-label') === label || b.textContent?.trim() === label)
    expect(button, label).toBeDefined()
    await act(async () => button!.click())
  }
  await click('Edit dashboard')
  await click('Size L')
  expect(panel.querySelector('.climate-tile')?.getAttribute('data-size')).toBe('l')
  await click('Settings')
  await click('Sand')
  await click('Apply settings')
  expect(document.documentElement.dataset.palette).toBe('sand')
  expect(localStorage.getItem(DEV_LAYOUT_KEY)).toBeNull()
  await act(async () => mock.reloadLayout())
  expect(panel.querySelector('.climate-tile')?.getAttribute('data-size')).toBe('l')
  await click('Cancel')
  expect(panel.querySelector('.climate-tile')?.getAttribute('data-size')).toBe('s')
  expect(document.documentElement.dataset.palette).toBe('frost')
  await click('Edit dashboard')
  await click('Size L')
  await click('Save')
  const saved = JSON.parse(localStorage.getItem(DEV_LAYOUT_KEY)!)
  expect(saved.views[0].sections[0].widgets[0].size).toBe('l')
  expect(panel.querySelector('.edit-bar')).toBeNull()
})

it('hides layout editing from non-admins', async () => {
  const panel = new PineaDashboardPanel()
  const mock = createMockHass(localStorage)
  panel.hass = { ...mock.hass, user: { ...mock.hass.user, is_admin: false } }
  await act(async () => { document.body.append(panel) })
  expect(panel.querySelector('[aria-label="Edit dashboard"]')).toBeNull()
})
