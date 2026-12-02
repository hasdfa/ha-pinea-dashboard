import { describe, expect, it } from 'vitest'
import states from '../../dev/fixtures/states.json'
import { fixtureRegistries } from '../../dev/mock-hass'
import { buildDefaultLayout, buildRoomSection, migrateLayout, mapView } from './default'
import { isLayout } from './persistence'

describe('default layout', () => {
  it('builds the target home with four climates, deduplicated plugs, modes, and populated areas', () => {
    const layout = buildDefaultLayout(states, fixtureRegistries)
    expect(isLayout(layout)).toBe(true)
    expect(layout.views.map(v => v.title)).toEqual(['Home', 'Living Room', 'Bedroom', 'Kid’s room', 'Office', 'Balcony', 'Map'])
    const sections = layout.views[0].sections
    const widgets = sections.flatMap(s => s.widgets)
    expect(widgets.filter(w => w.type === 'climate')).toHaveLength(4)
    expect(widgets.filter(w => w.type === 'power').map(w => w.entity).sort()).toEqual(['light.balcony_balcony_led_strip', 'light.living_room_christmas_tree'])
    expect(widgets.filter(w => ['script', 'scene'].includes(w.type))).toHaveLength(3)
    expect(widgets.every(w => w.size === 's')).toBe(true)
    expect(sections.filter(s => s.areaId)).toHaveLength(5)
    expect(layout.views.find(v => v.areaId === 'living_room')?.sections[1].widgets.every(w => w.size === 'm')).toBe(true)
    expect(sections.find(s => s.id === 'automations')?.widgets).toHaveLength(5)
    const ids = layout.views.flatMap(v => v.sections.flatMap(s => s.widgets.flatMap(w => [w.entity, ...(w.entities ?? [])]))).filter(Boolean)
    const hidden = fixtureRegistries.entities.filter(e => e.entity_category).map(e => e.entity_id)
    expect(ids.some(id => hidden.includes(id!))).toBe(false)
    expect(ids.some(id => id?.includes('jet_mode'))).toBe(false)
  })

  it('is pure and deterministic regardless of state object ordering', () => {
    const input = structuredClone(states)
    const before = JSON.stringify(input)
    const layout = buildDefaultLayout(input, fixtureRegistries)
    expect(JSON.stringify(input)).toBe(before)
    expect(buildDefaultLayout(Object.fromEntries(Object.entries(input).reverse()), fixtureRegistries)).toEqual(layout)
    const ids = layout.views.flatMap(v => v.sections.flatMap(s => s.widgets.map(w => w.id)))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('resolves an entity area override ahead of its device and filters diagnostic entities', () => {
    const registries = structuredClone(fixtureRegistries)
    registries.entities.find(e => e.entity_id === 'climate.office_office_ac')!.area_id = 'balcony'
    const layout = buildDefaultLayout(states, registries)
    expect(layout.views.find(v => v.areaId === 'balcony')!.sections[0].widgets.some(w => w.entity === 'climate.office_office_ac')).toBe(true)
    expect(layout.views.find(v => v.areaId === 'office')!.sections[0].widgets.some(w => w.entity === 'climate.office_office_ac')).toBe(false)
  })

  it('handles a fresh empty HA without target-home entities', () => {
    expect(buildDefaultLayout({}, { areas: [], entities: [], devices: [] }).views).toEqual([{ id: 'home', title: 'Home', icon: 'mdi:home', sections: [] }, mapView()])
  })
})

it('builds a room section with explicit area precedence, visibility and deduplicated power controls', () => {
  const registries = structuredClone(fixtureRegistries)
  const original = JSON.stringify(registries)
  const section = buildRoomSection('living_room', states, registries, 'custom-section')
  expect(section).toMatchObject({ id: 'custom-section', areaId: 'living_room', title: 'Living Room' })
  expect(section.widgets.filter(w => w.type === 'power').map(w => w.entity)).toEqual(['light.living_room_christmas_tree'])
  expect(section.widgets.some(w => w.entity === 'sensor.living_room_christmas_tree_current_consumption')).toBe(false)
  expect(section.widgets.every(w => w.size === 's' && w.id.startsWith('custom-section:'))).toBe(true)
  expect(buildRoomSection('missing', states, registries).widgets).toEqual([])
  expect(JSON.stringify(registries)).toBe(original)
})

it('migrates older saved layouts once, preserving custom sections and widget settings', () => {
  const old = buildDefaultLayout(states, fixtureRegistries)
  delete old.revision
  old.views = old.views.filter(v => v.kind !== 'map')
  old.views[0].sections[0].title = 'My room'
  old.views[0].sections[0].widgets[0].size = 'l'
  old.palette = 'sand'
  const before = JSON.stringify(old)
  const migrated = migrateLayout(old)
  expect(migrated.revision).toBe(3)
  expect(migrated.views.filter(v => v.kind === 'map')).toHaveLength(1)
  expect(migrated.views.slice(0, -1)).toEqual(old.views)
  expect(migrated.palette).toBe('sand')
  expect(migrateLayout(migrated)).toBe(migrated)
  expect(JSON.stringify(old)).toBe(before)
})

it('groups legacy generated climate/power sections by room without losing widget edits or custom sections', () => {
  const layout = buildDefaultLayout(states, fixtureRegistries)
  delete layout.revision
  layout.views = layout.views.filter(v => v.kind !== 'map')
  const roomWidgets = layout.views[0].sections.flatMap(s => s.widgets)
  const climates = roomWidgets.filter(w => w.type === 'climate').map(w => ({ ...w, size: 'l' as const, accent: 'red' as const }))
  const power = roomWidgets.filter(w => w.type === 'power')
  const custom = { id: 'my-section', title: 'Good night', widgets: roomWidgets.filter(w => w.type === 'script') }
  layout.views[0].sections = [{ id: 'climate', title: 'Climate', widgets: climates }, { id: 'power', title: 'Power', widgets: power }, custom]
  const before = JSON.stringify(layout)
  const migrated = migrateLayout(layout)
  const sections = migrated.views[0].sections
  expect(sections.filter(s => s.areaId)).toHaveLength(5)
  expect(sections.flatMap(s => s.widgets).filter(w => w.type === 'climate')).toEqual(expect.arrayContaining(climates))
  expect(sections.at(-1)).toBe(custom)
  expect(sections.flatMap(s => s.widgets)).toHaveLength(climates.length + power.length + custom.widgets.length)
  expect(JSON.stringify(layout)).toBe(before)
  expect(migrateLayout(migrated)).toBe(migrated)
})
