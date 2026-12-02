import { describe, expect, it } from 'vitest'
import states from '../../dev/fixtures/states.json'
import { fixtureRegistries } from '../../dev/mock-hass'
import { buildDefaultLayout } from './default'
import { isLayout } from './persistence'

describe('default layout', () => {
  it('builds the target home with four climates, deduplicated plugs, modes, and populated areas', () => {
    const layout = buildDefaultLayout(states, fixtureRegistries)
    expect(isLayout(layout)).toBe(true)
    expect(layout.views.map(v => v.title)).toEqual(['Home', 'Living Room', 'Bedroom', 'Kid’s room', 'Office', 'Balcony'])
    const sections = layout.views[0].sections
    expect(sections.find(s => s.id === 'climate')?.widgets).toHaveLength(4)
    const power = sections.find(s => s.id === 'power')!.widgets
    expect(power.filter(w => w.type === 'power').map(w => w.entity)).toEqual(['light.balcony_balcony_led_strip', 'light.living_room_christmas_tree'])
    expect(power.find(w => w.type === 'energy-summary')?.entities).toHaveLength(4)
    const actions = sections.find(s => s.id === 'actions')!.widgets
    expect(actions.filter(w => w.type === 'script')).toHaveLength(3)
    expect(actions.find(w => w.type === 'holiday')?.entities).toEqual(['input_datetime.holiday_start', 'input_datetime.holiday_end', 'input_datetime.holiday_return'])
    expect(sections.find(s => s.id === 'automations')?.widgets).toHaveLength(5)
    const ids = layout.views.flatMap(v => v.sections.flatMap(s => s.widgets.flatMap(w => [w.entity, ...(w.entities ?? [])]))).filter(Boolean)
    const hidden = fixtureRegistries.entities.filter(e => e.entity_category).map(e => e.entity_id)
    expect(ids.some(id => hidden.includes(id!))).toBe(false)
    expect(ids.some(id => id?.includes('jet_mode'))).toBe(true)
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
    expect(buildDefaultLayout({}, { areas: [], entities: [], devices: [] }).views).toEqual([{ id: 'home', title: 'Home', icon: 'mdi:home', sections: [] }])
  })
})
