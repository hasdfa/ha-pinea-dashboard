// @vitest-environment happy-dom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, expect, it, vi } from 'vitest'
import { createMockHass } from '../../dev/mock-hass'
import { hassStore } from '@/ha/store'
import { loadRegistries } from '@/ha/registries'
import { getWidgetComponent } from './registry'
import type { Widget } from '@/layout/types'
import { dialValue, snapTemperature } from './Climate'
import { humanize, relatedIds } from './shared'
import { Notifications } from '@/lib/notifications'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
let root: Root | undefined
let container: HTMLDivElement
const storage = { getItem: () => null, setItem: () => {} }
async function mount(widget: Partial<Widget>) {
  const mock = createMockHass(storage, hass => hassStore.setHass(hass))
  hassStore.setHass(mock.hass)
  await loadRegistries()
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  const full: Widget = { id: 'test', type: 'climate', size: 'm', accent: 'auto', entity: 'climate.office_office_ac', ...widget }
  const Component = getWidgetComponent(full.type)
  await act(async () => root!.render(<><Component widget={full} /><Notifications /></>))
  return mock
}
async function click(label: string) {
  const button = [...document.querySelectorAll<HTMLButtonElement>('button')].find(b => b.getAttribute('aria-label') === label || b.textContent?.trim() === label)
  expect(button, label).toBeDefined()
  await act(async () => button!.click())
}
const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
afterEach(async () => {
  vi.useRealTimers()
  await act(async () => root?.unmount())
  container?.remove()
  vi.restoreAllMocks()
})

it('uses the registry for climate accessories even with unrelated entity names', async () => {
  await mount({})
  const registry = await loadRegistries()
  const jet = registry.entities.find(e => e.entity_id === 'switch.office_ac_jet_mode')!
  const previous = jet.entity_id
  jet.entity_id = 'switch.unrelated_jet'
  expect(relatedIds('climate.office_office_ac')).toContain('switch.unrelated_jet')
  jet.entity_id = previous
  expect(humanize('LOW_MID')).toBe('Low‑mid')
  expect(humanize('MiddleTop1')).toBe('Upper‑middle')
  expect(snapTemperature(22.26, 16, 30, .5)).toBe(22.5)
  expect(snapTemperature(100, 16, 30, .5)).toBe(30)
  expect(dialValue(-1, 1, 16, 30)).toBe(16)
  expect(dialValue(1, 1, 16, 30)).toBe(30)
})

it('remembers the last non-off climate mode and defaults an unused AC to cool', async () => {
  const mock = await mount({})
  const send = vi.spyOn(mock.hass, 'callService')
  await click('Turn off Office AC')
  await act(frame)
  await click('Turn on Office AC')
  expect(send).toHaveBeenLastCalledWith('climate', 'set_hvac_mode', { hvac_mode: 'heat' }, { entity_id: 'climate.office_office_ac' })
  await act(async () => root!.unmount())
  root = undefined
  container.remove()
  const next = await mount({ entity: 'climate.living_room_living_room_ac' })
  const start = vi.spyOn(next.hass, 'callService')
  await click('Turn on Living Room AC')
  expect(start).toHaveBeenCalledWith('climate', 'set_hvac_mode', { hvac_mode: 'cool' }, { entity_id: 'climate.living_room_living_room_ac' })
})

it('debounces temperature steps by 500ms, reverts errors, and cancels pending sends on unmount', async () => {
  const mock = await mount({})
  const send = vi.spyOn(mock.hass, 'callService').mockRejectedValue(new Error('Offline'))
  await click('Open Office AC climate controls')
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  const dial = () => document.querySelector('[role=slider]')!
  const initial = Number(dial().getAttribute('aria-valuenow'))
  await click('Increase temperature by 0.5')
  await click('Increase temperature by 0.5')
  expect(Number(dial().getAttribute('aria-valuenow'))).toBe(initial + 1)
  await act(async () => { vi.advanceTimersByTime(499) })
  expect(send).not.toHaveBeenCalled()
  await act(async () => { vi.advanceTimersByTime(1) })
  expect(send).toHaveBeenCalledTimes(1)
  expect(send).toHaveBeenCalledWith('climate', 'set_temperature', { temperature: initial + 1 }, { entity_id: 'climate.office_office_ac' })
  expect(Number(dial().getAttribute('aria-valuenow'))).toBe(initial)
  expect(document.querySelector('[role=status]')?.textContent).toContain('Could not change the temperature')
  await click('Increase temperature by 0.5')
  await act(async () => root!.unmount())
  root = undefined
  await act(async () => { vi.advanceTimersByTime(500) })
  expect(send).toHaveBeenCalledTimes(1)
})

it('subscribes to daily forecasts only at L and unsubscribes on unmount', async () => {
  const mock = await mount({ type: 'weather', entity: 'weather.home', size: 'm' })
  const stop = vi.fn()
  const subscribe = vi.spyOn(mock.hass.connection, 'subscribeMessage').mockImplementation(async callback => {
    callback({ forecast: Array.from({ length: 7 }, (_, i) => ({ datetime: `2026-12-0${i + 1}`, condition: 'sunny', temperature: 20 })) } as never)
    return stop
  })
  expect(subscribe).not.toHaveBeenCalled()
  const Component = getWidgetComponent('weather')
  await act(async () => root!.render(<Component widget={{ id: 'test', type: 'weather', size: 'l', accent: 'auto', entity: 'weather.home' }} />))
  expect(subscribe).toHaveBeenCalledWith(expect.any(Function), { type: 'weather/subscribe_forecast', entity_id: 'weather.home', forecast_type: 'daily' })
  expect(document.querySelectorAll('.forecast > div')).toHaveLength(5)
  await act(async () => root!.unmount())
  root = undefined
  expect(stop).toHaveBeenCalledTimes(1)
})

it('unsubscribes a forecast whose subscription resolves after unmount', async () => {
  const mock = await mount({ type: 'weather', entity: 'weather.home' })
  let finish: ((stop: () => void) => void) | undefined
  vi.spyOn(mock.hass.connection, 'subscribeMessage').mockReturnValue(new Promise(resolve => { finish = resolve }))
  const Component = getWidgetComponent('weather')
  await act(async () => root!.render(<Component widget={{ id: 'weather', type: 'weather', entity: 'weather.home', size: 'l', accent: 'auto' }} />))
  await act(async () => root!.unmount())
  root = undefined
  const stop = vi.fn()
  await act(async () => finish!(stop))
  expect(stop).toHaveBeenCalledTimes(1)
})

it('runs actions with spinner, done feedback and a 1.5 second return to idle', async () => {
  const mock = await mount({ type: 'script', entity: 'script.office_top_then_swing' })
  let finish: (() => void) | undefined
  const send = vi.spyOn(mock.hass, 'callService').mockReturnValue(new Promise<void>(resolve => { finish = resolve }))
  const button = container.querySelector<HTMLButtonElement>('.action-pill')!
  await act(async () => button.click())
  expect(button.getAttribute('aria-busy')).toBe('true')
  expect(container.textContent).toContain('Running')
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  await act(async () => finish!())
  expect(container.textContent).toContain('Done')
  expect(send).toHaveBeenCalledWith('script', 'turn_on', {}, { entity_id: 'script.office_top_then_swing' })
  await act(async () => { vi.advanceTimersByTime(1499) })
  expect(container.textContent).toContain('Done')
  await act(async () => { vi.advanceTimersByTime(1) })
  expect(container.textContent).toContain('Tap to run')
})

it('shows overload and unavailable readings without treating missing sensor values as zero', async () => {
  const mock = await mount({ type: 'power', entity: 'light.living_room_christmas_tree' })
  await act(async () => { mock.update('binary_sensor.living_room_christmas_tree_overloaded', 'on'); await frame() })
  expect(container.textContent).toContain('Overloaded')
  await act(async () => { mock.update('sensor.living_room_christmas_tree_current_consumption', 'unavailable'); await frame() })
  expect(container.querySelector('.tile-value')?.textContent).toBe('—W')
  expect(container.textContent).toContain('Unavailable')
})

it('opens details after 450ms, consumes the toggle, and cancels a press moved by more than 8px', async () => {
  const mock = await mount({ type: 'light', entity: 'light.living_room_christmas_tree' })
  const send = vi.spyOn(mock.hass, 'callService')
  const tile = container.querySelector('.entity-tile')!
  const button = container.querySelector<HTMLButtonElement>('.tile-action')!
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  await act(async () => {
    button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: 10, clientY: 10 }))
    vi.advanceTimersByTime(449)
  })
  expect(document.querySelector('[role=dialog]')).toBeNull()
  await act(async () => { vi.advanceTimersByTime(1) })
  expect(document.querySelector('[role=dialog]')?.textContent).toContain('Friendly')
  await act(async () => { button.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); button.click() })
  expect(send).not.toHaveBeenCalled()
  await click('Close')
  await act(async () => {
    button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: 10, clientY: 10 }))
    tile.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 19, clientY: 10 }))
    vi.advanceTimersByTime(450)
  })
  expect(document.querySelector('[role=dialog]')).toBeNull()
})

it('sends fan and swing values unchanged while displaying human labels', async () => {
  const mock = await mount({})
  const send = vi.spyOn(mock.hass, 'callService')
  await click('Open Office AC climate controls')
  const select = document.querySelector<HTMLSelectElement>('[aria-label="Fan speed"]')!
  expect(select.textContent).toContain('Low‑mid')
  await act(async () => { select.value = 'LOW_MID'; select.dispatchEvent(new Event('change', { bubbles: true })) })
  expect(send).toHaveBeenLastCalledWith('climate', 'set_fan_mode', { fan_mode: 'LOW_MID' }, { entity_id: 'climate.office_office_ac' })
  const swing = document.querySelector<HTMLSelectElement>('[aria-label="Vertical swing"]')!
  expect(swing.textContent).toContain('Upper‑middle')
  await act(async () => { swing.value = 'MiddleTop1'; swing.dispatchEvent(new Event('change', { bubbles: true })) })
  expect(send).toHaveBeenLastCalledWith('climate', 'set_swing_mode', { swing_mode: 'MiddleTop1' }, { entity_id: 'climate.office_office_ac' })
  expect(document.querySelectorAll('[role=switch]')).toHaveLength(2)
})

it('edits holiday dates with native inputs and the HA datetime service', async () => {
  const ids = ['input_datetime.holiday_start', 'input_datetime.holiday_end', 'input_datetime.holiday_return']
  const mock = await mount({ type: 'holiday', entity: 'input_boolean.holiday_mode', entities: ids })
  const send = vi.spyOn(mock.hass, 'callService')
  expect(container.textContent).toContain('26 Nov → 29 Nov')
  expect(container.textContent).toContain('back 29 Nov 12:00')
  await click('Edit holiday dates')
  const start = document.querySelector<HTMLInputElement>(`[name="${ids[0]}"]`)!
  const end = document.querySelector<HTMLInputElement>(`[name="${ids[1]}"]`)!
  const back = document.querySelector<HTMLInputElement>(`[name="${ids[2]}"]`)!
  expect(start.type).toBe('date')
  expect(back.type).toBe('datetime-local')
  start.value = '2026-12-23'
  end.value = '2026-12-28'
  back.value = '2026-12-28T13:30'
  await act(async () => { document.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })) })
  expect(send).toHaveBeenCalledWith('input_datetime', 'set_datetime', { datetime: '2026-12-23 00:00:00' }, { entity_id: ids[0] })
  expect(send).toHaveBeenCalledWith('input_datetime', 'set_datetime', { datetime: '2026-12-28 13:30:00' }, { entity_id: ids[2] })
  expect(document.querySelector('[role=dialog]')).toBeNull()
})

it('announces action errors and restores its idle action', async () => {
  const mock = await mount({ type: 'scene', entity: 'script.office_top_then_swing' })
  vi.spyOn(mock.hass, 'callService').mockRejectedValue(new Error('Offline'))
  await act(async () => container.querySelector<HTMLButtonElement>('.action-pill')!.click())
  expect(container.querySelector('.action-pill')?.textContent).toContain('Tap to run')
  expect(container.querySelector('[aria-live=polite]')?.textContent).toContain('Could not run')
})

it('captures a dial pointer, snaps the drag and releases capture', async () => {
  const mock = await mount({})
  const send = vi.spyOn(mock.hass, 'callService')
  await click('Open Office AC climate controls')
  const dial = document.querySelector<SVGSVGElement>('[role=slider]')!
  const capture = vi.fn(), release = vi.fn()
  Object.assign(dial, { setPointerCapture: capture, hasPointerCapture: () => true, releasePointerCapture: release, getBoundingClientRect: () => ({ left: 0, top: 0, width: 220, height: 220 }) })
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  await act(async () => {
    dial.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 7, clientX: 110, clientY: 28 }))
    dial.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 7, clientX: 192, clientY: 110 }))
    dial.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7 }))
  })
  expect(capture).toHaveBeenCalledWith(7)
  expect(release).toHaveBeenCalledWith(7)
  expect(dial.getAttribute('aria-valuenow')).toBe('27.5')
  await act(async () => { vi.advanceTimersByTime(500) })
  expect(send).toHaveBeenCalledWith('climate', 'set_temperature', { temperature: 27.5 }, { entity_id: 'climate.office_office_ac' })
})

it('renders missing entity IDs as compact unavailable placeholders', async () => {
  await mount({ entity: 'climate.removed' })
  expect(container.querySelector('.missing-entity')?.textContent).toContain('climate.removed')
  expect(container.textContent).toContain('Unavailable')
})

it('uses the scene domain when executing a scene', async () => {
  const mock = await mount({ type: 'scene', entity: 'scene.evening' })
  const template = mock.hass.states['script.office_top_then_swing']
  const states = { ...mock.hass.states, 'scene.evening': { ...template, entity_id: 'scene.evening', state: '2026-12-01T10:00:00Z' } }
  const send = vi.fn().mockResolvedValue(undefined)
  await act(async () => { hassStore.setHass({ ...mock.hass, states, callService: send }); await frame() })
  await act(async () => container.querySelector<HTMLButtonElement>('.action-pill')!.click())
  expect(send).toHaveBeenCalledWith('scene', 'turn_on', {}, { entity_id: 'scene.evening' })
})

it('keeps the queued target when the climate sheet closes before its idle deadline', async () => {
  const mock = await mount({})
  const send = vi.spyOn(mock.hass, 'callService')
  await click('Open Office AC climate controls')
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  await click('Increase temperature by 0.5')
  await click('Close')
  expect(send).not.toHaveBeenCalled()
  await act(async () => { vi.advanceTimersByTime(500) })
  expect(send).toHaveBeenCalledWith('climate', 'set_temperature', { temperature: 26.5 }, { entity_id: 'climate.office_office_ac' })
})

it('offers brightness only for supported lights and commits its value', async () => {
  const mock = await mount({ type: 'light', entity: 'light.living_room_christmas_tree' })
  expect(container.querySelector('input[type=range]')).toBeNull()
  await act(async () => { mock.update('light.living_room_christmas_tree', 'on', { supported_color_modes: ['brightness'], brightness: 128 }); await frame() })
  const slider = container.querySelector<HTMLInputElement>('input[type=range]')!
  expect(slider).toBeDefined()
  const send = vi.spyOn(mock.hass, 'callService')
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  await act(async () => { setter.call(slider, '80'); slider.dispatchEvent(new Event('input', { bubbles: true })); slider.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })) })
  expect(send).toHaveBeenCalledWith('light', 'turn_on', { brightness: 204 }, { entity_id: 'light.living_room_christmas_tree' })
})

it('renders small climate pills with a temperature circle and opens controls on tap', async () => {
  const mock = await mount({ size: 's' })
  const send = vi.spyOn(mock.hass, 'callService')
  expect(container.querySelector('.pill-icon')?.textContent).toContain('26')
  expect(container.querySelector('.pill-state')?.textContent).toBe('Heat · 26°')
  expect(container.querySelector('.climate-power')).toBeNull()
  expect(container.querySelector('.detail-link')).toBeNull()
  await act(async () => container.querySelector<HTMLButtonElement>('.pill-action')!.click())
  expect(document.querySelector('[role=dialog]')?.textContent).toContain('Mode')
  expect(send).not.toHaveBeenCalled()
  expect(humanize('clear-night')).toBe('Clear night')
})

it('toggles small pills, consumes long presses and opens sensor details on tap', async () => {
  const mock = await mount({ type: 'light', entity: 'light.living_room_christmas_tree', size: 's' })
  const send = vi.spyOn(mock.hass, 'callService')
  const button = container.querySelector<HTMLButtonElement>('.pill-action')!
  await act(async () => button.click())
  expect(send).toHaveBeenCalledWith('light', 'turn_off', {}, { entity_id: 'light.living_room_christmas_tree' })
  await act(frame)
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
  await act(async () => {
    button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }))
    vi.advanceTimersByTime(450)
    button.dispatchEvent(new PointerEvent('pointerup', { bubbles: true }))
    button.click()
  })
  expect(send).toHaveBeenCalledTimes(1)
  expect(document.querySelector('[role=dialog]')).not.toBeNull()
  await click('Close')
  vi.useRealTimers()
  const Sensor = getWidgetComponent('sensor')
  await act(async () => root!.render(<Sensor widget={{ id: 'sensor', type: 'sensor', entity: 'sensor.living_room_christmas_tree_current_consumption', size: 's', accent: 'auto' }} />))
  await act(async () => container.querySelector<HTMLButtonElement>('.pill-action')!.click())
  expect(document.querySelector('[role=dialog]')?.textContent).toContain('sensor.living_room_christmas_tree_current_consumption')
})
