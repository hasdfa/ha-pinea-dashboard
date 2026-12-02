// @vitest-environment happy-dom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, expect, it, vi } from 'vitest'
import { SectionGrid } from './LayoutEditor'
import type { LayoutAction } from '@/layout/reducer'
import type { Section } from '@/layout/types'
import { hassStore } from '@/ha/store'
import { createMockHass, fixtureRegistries } from '../../dev/mock-hass'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
let root: Root | undefined
let container: HTMLDivElement
const section: Section = { id: 'section', title: 'Lights', widgets: ['light.living_room_christmas_tree', 'light.balcony_balcony_led_strip'].map((entity, i) => ({ id: `widget${i}`, type: 'light', entity, size: 's', accent: 'auto' })) }
async function mount() {
  const mock = createMockHass({ getItem: () => null, setItem: () => {} }, hass => hassStore.setHass(hass))
  hassStore.setHass(mock.hass)
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  const actions: LayoutAction[] = []
  await act(async () => root!.render(<SectionGrid section={section} view="home" editing registries={fixtureRegistries} dispatch={action => actions.push(action)} />))
  return actions
}
afterEach(async () => { await act(async () => root?.unmount()); container?.remove(); vi.restoreAllMocks() })

it('drags with transform, commits on drop only, and cancels without changing order', async () => {
  const actions = await mount()
  const slots = [...container.querySelectorAll<HTMLElement>('.widget-slot')]
  slots.forEach((slot, i) => Object.assign(slot, { getBoundingClientRect: () => ({ x: i * 200, y: 0, width: 180, height: 220 }) }))
  const handles = container.querySelectorAll<HTMLButtonElement>('.drag-handle')
  handles.forEach(handle => Object.assign(handle, { setPointerCapture: vi.fn() }))
  const grid = container.querySelector('.widget-grid')!
  await act(async () => {
    handles[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerId: 1, clientX: 20, clientY: 20 }))
    grid.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 1, clientX: 220, clientY: 20 }))
  })
  expect(slots[0].style.transform).toBe('translate(200px, 0px)')
  expect(actions).toEqual([])
  await act(async () => grid.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1 })))
  expect(actions).toEqual([{ type: 'widget/move', view: 'home', section: 'section', id: 'widget0', to: 1 }])
  expect(slots[0].style.transform).toBe('')
  actions.length = 0
  await act(async () => {
    handles[0].dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, clientX: 20, clientY: 20 }))
    grid.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, clientX: 220, clientY: 20 }))
    grid.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true }))
  })
  expect(actions).toEqual([])
  expect(slots[0].style.transform).toBe('')
})

it('searches by name or ID, groups by area, auto-picks the domain and allows a different type', async () => {
  const actions = await mount()
  await act(async () => [...container.querySelectorAll<HTMLButtonElement>('button')].find(b => b.textContent === 'Add widget')!.click())
  const input = document.querySelector<HTMLInputElement>('[aria-label="Search entities"]')!
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
  await act(async () => { setter.call(input, 'climate.office'); input.dispatchEvent(new Event('input', { bubbles: true })) })
  const results = [...document.querySelectorAll<HTMLButtonElement>('.entity-search-results button')]
  expect(results).toHaveLength(1)
  expect(document.querySelector('.entity-search-results h3')?.textContent).toBe('Office')
  await act(async () => results[0].click())
  const select = document.querySelector<HTMLSelectElement>('[aria-label="Widget type"]')!
  expect(select.value).toBe('climate')
  await act(async () => { select.value = 'sensor'; select.dispatchEvent(new Event('change', { bubbles: true })) })
  const add = [...document.querySelectorAll<HTMLButtonElement>('[role=dialog] button')].find(b => b.textContent === 'Add widget')!
  await act(async () => add.click())
  expect(actions[0]).toMatchObject({ type: 'widget/add', view: 'home', section: 'section', widget: { type: 'sensor', entity: 'climate.office_office_ac' } })
})
