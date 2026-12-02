// @vitest-environment happy-dom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, expect, it, vi } from 'vitest'
import { MapView } from './MapView'
import { createMockHass, fixtureRegistries } from '../../dev/mock-hass'
import { hassStore } from '@/ha/store'
import type { LayoutAction } from '@/layout/reducer'
import type { View } from '@/layout/types'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
let root: Root | undefined
let container: HTMLDivElement
const pin = { id: 'pin', entity: 'light.living_room_christmas_tree', x: 50, y: 50 }
const view: View = { id: 'map', kind: 'map', title: 'Map', sections: [], pins: [pin] }
afterEach(async () => { await act(async () => root?.unmount()); container?.remove(); vi.restoreAllMocks() })

async function mount(editing: boolean, pins = [pin]) {
  const mock = createMockHass({ getItem: () => null, setItem: () => {} }, hass => hassStore.setHass(hass))
  hassStore.setHass(mock.hass)
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:floorplan')
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  const actions: LayoutAction[] = []
  await act(async () => root!.render(<MapView view={{ ...view, pins }} version={1001} editing={editing} admin registries={fixtureRegistries} dispatch={action => actions.push(action)} />))
  return { mock, actions }
}

it('drags with pointer capture and a transform, commits percentages on drop, and cancels cleanly', async () => {
  const { actions } = await mount(true)
  const button = container.querySelector<HTMLButtonElement>('.map-pin-pill')!
  const capture = vi.fn(), release = vi.fn()
  Object.assign(button, { setPointerCapture: capture, hasPointerCapture: () => true, releasePointerCapture: release })
  Object.assign(container.querySelector('.map-plane')!, { getBoundingClientRect: () => ({ width: 400, height: 200 }) })
  await act(async () => {
    button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerId: 7, clientX: 100, clientY: 100 }))
    button.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 7, clientX: 200, clientY: 150 }))
  })
  expect(capture).toHaveBeenCalledWith(7)
  expect(container.querySelector<HTMLElement>('.map-pin')!.style.transform).toBe('translate(100px, 50px)')
  expect(actions).toEqual([])
  await act(async () => button.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 7 })))
  expect(actions).toEqual([{ type: 'pin/move', view: 'map', id: 'pin', x: 75, y: 75 }])
  expect(release).toHaveBeenCalledWith(7)
  expect(container.querySelector<HTMLElement>('.map-pin')!.style.transform).toBe('')
  actions.length = 0
  await act(async () => {
    button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerId: 8, clientX: 100, clientY: 100 }))
    button.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 8, clientX: 150, clientY: 120 }))
    button.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true, pointerId: 8 }))
  })
  expect(actions).toEqual([])
  expect(container.querySelector<HTMLElement>('.map-pin')!.style.transform).toBe('')
  await act(async () => button.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'ArrowLeft' })))
  expect(actions).toEqual([{ type: 'pin/move', view: 'map', id: 'pin', x: 49, y: 50 }])
})

it('toggles in view mode and opens sensor details without calling a service', async () => {
  const { mock } = await mount(false, [pin, { id: 'sensor', entity: 'sensor.living_room_christmas_tree_current_consumption', x: 25, y: 25 }, { id: 'climate', entity: 'climate.office_office_ac', x: 75, y: 75 }])
  const service = vi.spyOn(mock.hass, 'callService')
  const buttons = container.querySelectorAll<HTMLButtonElement>('.map-pin-pill')
  await act(async () => buttons[0].click())
  expect(service).toHaveBeenCalledWith('light', 'turn_off', {}, { entity_id: pin.entity })
  await act(async () => buttons[1].click())
  expect(document.querySelector('[role=dialog]')?.textContent).toContain('sensor.living_room_christmas_tree_current_consumption')
  await act(async () => document.querySelector<HTMLButtonElement>('[data-slot=sheet-close]')!.click())
  await act(async () => buttons[2].click())
  expect(document.querySelector('[role=dialog]')?.textContent).toContain('Mode')
  expect(service).toHaveBeenCalledTimes(1)
})

it('uses the entity search to add a centered pin and exposes removal only while editing', async () => {
  const { actions } = await mount(true)
  const button = (text: string) => [...document.querySelectorAll<HTMLButtonElement>('button')].find(b => b.textContent === text)!
  await act(async () => button('Add pin').click())
  const entity = document.querySelector<HTMLButtonElement>('.entity-search-results button')!
  const id = entity.querySelector('small')!.textContent
  await act(async () => entity.click())
  await act(async () => [...document.querySelectorAll<HTMLButtonElement>('[role=dialog] button')].find(b => b.textContent === 'Add pin')!.click())
  expect(actions[0]).toMatchObject({ type: 'pin/add', view: 'map', pin: { entity: id, x: 50, y: 50 } })
  await act(async () => container.querySelector<HTMLButtonElement>('[aria-label^="Remove pin"]')!.click())
  expect(actions[1]).toEqual({ type: 'pin/remove', view: 'map', id: 'pin' })
})
