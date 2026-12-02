import { describe, expect, it, vi } from 'vitest'
import { createHassStore } from './store'
import { createMockHass } from '../../dev/mock-hass'

const storage = { getItem: () => null, setItem: () => {} }

function setup() {
  const frames: FrameRequestCallback[] = []
  const schedule = vi.fn((callback: FrameRequestCallback) => { frames.push(callback); return frames.length })
  const store = createHassStore(schedule)
  const mock = createMockHass(storage, store.setHass)
  store.setHass(mock.hass)
  const flush = () => { frames.splice(0).forEach(frame => frame(0)) }
  return { store, mock, schedule, flush }
}

describe('entity-scoped store', () => {
  it('only notifies subscribers to changed entities, once per frame', () => {
    const { store, mock, schedule, flush } = setup()
    const power = vi.fn()
    const climate = vi.fn()
    const id = 'sensor.office_ac_energy_current'
    store.subscribe(id, power)
    store.subscribe('climate.office_office_ac', climate)
    const unchanged = store.getEntity('climate.office_office_ac')
    mock.update(id, '520')
    mock.update(id, '550')
    expect(schedule).toHaveBeenCalledTimes(1)
    expect(power).not.toHaveBeenCalled()
    flush()
    expect(power).toHaveBeenCalledTimes(1)
    expect(climate).not.toHaveBeenCalled()
    expect(store.getEntity(id)?.state).toBe('550')
    expect(store.getEntity('climate.office_office_ac')).toBe(unchanged)
    store.setHass(mock.hass)
    expect(schedule).toHaveBeenCalledTimes(1)
  })

  it('notifies every subscriber to a removed entity and cleans up subscriptions', () => {
    const { store, mock, flush } = setup()
    const id = 'light.living_room_christmas_tree'
    const first = vi.fn()
    const second = vi.fn()
    const remove = store.subscribe(id, first)
    store.subscribe(id, second)
    const states = { ...mock.hass.states }
    delete states[id]
    store.setHass({ ...mock.hass, states })
    remove()
    flush()
    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledOnce()
    expect(store.getEntity(id)).toBeUndefined()
  })

  it('does not wake readiness subscribers for ordinary state updates', () => {
    const { store, mock, flush } = setup()
    const ready = vi.fn()
    store.subscribeReady(ready)
    mock.update('sensor.office_ac_energy_current', '510')
    flush()
    expect(ready).not.toHaveBeenCalled()
    store.setHass({ ...mock.hass, user: { ...mock.hass.user, is_admin: false } })
    expect(ready).toHaveBeenCalledOnce()
  })
})
