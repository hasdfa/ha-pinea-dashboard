import { describe, expect, it, vi } from 'vitest'
import { createMockHass, DEV_LAYOUT_KEY, fixtureRegistries } from '../../dev/mock-hass'
import { buildDefaultLayout } from './default'
import { createLayoutPersistence, isLayout, LAYOUT_UPDATED } from './persistence'

function setup() {
  const values = new Map<string, string>()
  const storage = { getItem: (key: string) => values.get(key) ?? null, setItem: (key: string, value: string) => { values.set(key, value) } }
  const { hass } = createMockHass(storage)
  const persistence = createLayoutPersistence({
    get: () => hass.callWS({ type: 'pinea_dashboard/layout/get' }),
    set: layout => hass.callWS({ type: 'pinea_dashboard/layout/set', layout }),
    subscribe: reload => hass.connection.subscribeEvents(reload, LAYOUT_UPDATED),
  })
  return { persistence, storage, hass }
}

describe('layout persistence', () => {
  it('round-trips layout, palette, lite preference and widget options through WS/localStorage', async () => {
    const { persistence, hass } = setup()
    expect(await persistence.load()).toBeNull()
    const layout = buildDefaultLayout(hass.states, fixtureRegistries)
    layout.palette = 'sand'
    layout.lite = 'on'
    layout.backgroundVersion = 1733160000000
    layout.views[0].sections[0].widgets[0].options = { sparkline: true }
    await persistence.save(layout)
    const saved = await persistence.load()
    expect(saved).toEqual(layout)
    expect(saved).not.toBe(layout)
  })

  it('publishes a reload event after saving and stops after unsubscribe', async () => {
    const { persistence, storage, hass } = setup()
    const reload = vi.fn(() => { expect(storage.getItem(DEV_LAYOUT_KEY)).not.toBeNull() })
    const stop = await persistence.subscribe(reload)
    const layout = buildDefaultLayout(hass.states, fixtureRegistries)
    await persistence.save(layout)
    expect(reload).toHaveBeenCalledOnce()
    stop()
    await persistence.save(layout)
    expect(reload).toHaveBeenCalledOnce()
  })

  it('rejects malformed, oversized and non-admin writes without changing storage', async () => {
    const { persistence, storage, hass } = setup()
    const layout = buildDefaultLayout(hass.states, fixtureRegistries)
    expect(isLayout({ ...layout, views: [{ sections: null }] })).toBe(false)
    expect(isLayout({ ...layout, palette: ['sand'] })).toBe(false)
    for (const backgroundVersion of [-1, Infinity, NaN, 'image', null]) expect(isLayout({ ...layout, backgroundVersion })).toBe(false)
    await expect(hass.callWS({ type: 'pinea_dashboard/layout/set', layout: [] })).rejects.toThrow('Invalid layout')
    layout.views[0].title = 'x'.repeat(256 * 1024)
    await expect(persistence.save(layout)).rejects.toThrow('256 KiB')
    hass.user.is_admin = false
    await expect(persistence.save(buildDefaultLayout(hass.states, fixtureRegistries))).rejects.toThrow('Administrator')
    expect(storage.getItem(DEV_LAYOUT_KEY)).toBeNull()
  })

  it('does not overwrite corrupt stored layouts with generated defaults', async () => {
    const { persistence, storage } = setup()
    storage.setItem(DEV_LAYOUT_KEY, '{"version":2}')
    await expect(persistence.load()).rejects.toThrow('Saved layout is invalid')
    expect(storage.getItem(DEV_LAYOUT_KEY)).toBe('{"version":2}')
  })
})
