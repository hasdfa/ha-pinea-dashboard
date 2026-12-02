import sampleFloorplan from './fixtures/floorplan.svg?raw'
import sampleBackground from './fixtures/background.svg?raw'
import { BACKGROUND_URL } from '@/ha/background'
import { FLOORPLAN_URL, floorplanTypes, MAX_FLOORPLAN_BYTES } from '@/ha/floorplan'
import statesFixture from './fixtures/states.json'
import areas from './fixtures/areas.json'
import entities from './fixtures/entities.json'
import devices from './fixtures/devices.json'
import type { Hass, HassEntity, States, WSMessage } from '@/ha/types'
import { LAYOUT_UPDATED, isLayout } from '@/layout/persistence'

export const DEV_LAYOUT_KEY = 'pinea-dashboard.layout.v1'
export const fixtureRegistries = { areas, entities, devices }

export interface StorageAdapter { getItem(key: string): string | null; setItem(key: string, value: string): void }

export function createMockHass(storage: StorageAdapter, onChange: (hass: Hass) => void = () => {}) {
  let floorplan = new Blob([sampleFloorplan], { type: 'image/svg+xml' })
  let background: Blob | undefined = new Blob([sampleBackground], { type: 'image/svg+xml' })
  let backgroundVersion = Date.now()
  let floorplanUrl: string | undefined
  let states: States = structuredClone(statesFixture)
  const subscribers = new Map<string, Set<(event: unknown) => void>>()
  const emit = (type: string) => subscribers.get(type)?.forEach(listener => listener({ event_type: type, data: {} }))

  function update(id: string, state: string, attributes: Record<string, unknown> = {}) {
    const previous = states[id]
    if (!previous) throw new Error(`Unknown entity: ${id}`)
    const now = new Date().toISOString()
    const entity: HassEntity = { ...previous, state, attributes: { ...previous.attributes, ...attributes }, last_changed: previous.state === state ? previous.last_changed : now, last_updated: now }
    states = { ...states, [id]: entity }
    hass = { ...hass, states }
    onChange(hass)
  }

  function handleWS(message: WSMessage): unknown {
    switch (message.type) {
      case 'config/area_registry/list': return areas
      case 'config/entity_registry/list': return entities
      case 'config/entity_registry/list_for_display': return { entity_categories: { 0: 'config', 1: 'diagnostic' }, entities: entities.map(e => ({ ei: e.entity_id, ai: e.area_id, di: e.device_id, ec: e.entity_category === 'config' ? 0 : e.entity_category === 'diagnostic' ? 1 : undefined })) }
      case 'config/device_registry/list': return devices
      case 'pinea_dashboard/layout/get': return { layout: JSON.parse(storage.getItem(DEV_LAYOUT_KEY) ?? 'null') as unknown }
      case 'pinea_dashboard/layout/set': {
        if (!hass.user.is_admin) throw new Error('Administrator access required')
        if (!isLayout(message.layout)) throw new Error('Invalid layout')
        const json = JSON.stringify(message.layout)
        if (new TextEncoder().encode(json).length > 256 * 1024) throw new Error('Layout exceeds 256 KiB')
        storage.setItem(DEV_LAYOUT_KEY, json)
        emit(LAYOUT_UPDATED)
        return { layout: JSON.parse(json) as unknown }
      }
      case 'history/history_during_period': {
        const ids = message.entity_ids as string[]
        return Object.fromEntries(ids.map(id => [id, Array.from({ length: 48 }, (_, index) => ({ s: String(Math.max(0, Number(states[id]?.state ?? 0) * (1 + Math.sin(index / 4) * .2))), lu: Date.now() / 1000 - (47 - index) * 1800 }))]))
      }
      default: throw new Error(`Unsupported mock WS command: ${message.type}`)
    }
  }

  let hass: Hass = {
    states,
    user: { id: 'dev-admin', name: 'Admin', is_admin: true },
    config: { time_zone: 'Europe/Lisbon', unit_system: { temperature: '°C' } },
    async fetchWithAuth(path, init) {
      if (path.split('?')[0] === BACKGROUND_URL) {
        if (init?.method === 'POST' || init?.method === 'DELETE') {
          if (!hass.user.is_admin) return new Response(null, { status: 403 })
          if (init.method === 'DELETE') { background = undefined; return new Response(null, { status: 204 }) }
          if (!(init.body instanceof Blob) || !floorplanTypes.has(init.body.type)) return new Response(null, { status: 415 })
          if (!init.body.size || init.body.size > MAX_FLOORPLAN_BYTES) return new Response(null, { status: 413 })
          background = init.body
          backgroundVersion = Math.max(Date.now(), backgroundVersion + 1)
          return Response.json({ version: backgroundVersion })
        }
        return background ? new Response(background, { headers: { 'Content-Type': background.type } }) : new Response(null, { status: 404 })
      }
      if (path.split('?')[0] !== FLOORPLAN_URL) return new Response(null, { status: 404 })
      if (init?.method === 'POST') {
        if (!hass.user.is_admin) return new Response(null, { status: 403 })
        if (!(init.body instanceof Blob) || !floorplanTypes.has(init.body.type)) return new Response(null, { status: 415 })
        if (!init.body.size || init.body.size > MAX_FLOORPLAN_BYTES) return new Response(null, { status: 413 })
        if (floorplanUrl) URL.revokeObjectURL(floorplanUrl)
        floorplan = init.body
        floorplanUrl = URL.createObjectURL(floorplan)
        return Response.json({ version: Date.now() })
      }
      return new Response(floorplan, { headers: { 'Content-Type': floorplan.type } })
    },
    async callService(domain, service, data = {}, target = {}) {
      const requested = target.entity_id ?? data.entity_id
      const ids = typeof requested === 'string' ? [requested] : Array.isArray(requested) ? requested.filter((id): id is string => typeof id === 'string') : []
      if (!ids.length) throw new Error('Mock service needs an entity_id')
      for (const id of ids) {
        const entity = states[id]
        if (!entity || entity.state === 'unavailable') throw new Error(`Entity is unavailable: ${id}`)
        switch (service) {
          case 'toggle': update(id, entity.state === 'on' ? 'off' : 'on'); break
          case 'turn_on': update(id, 'on', data); break
          case 'turn_off': update(id, 'off'); break
          case 'set_temperature': update(id, entity.state, { temperature: data.temperature }); break
          case 'set_hvac_mode': update(id, String(data.hvac_mode)); break
          case 'set_fan_mode': update(id, entity.state, { fan_mode: data.fan_mode }); break
          case 'set_swing_mode': update(id, entity.state, { swing_mode: data.swing_mode }); break
          case 'set_swing_horizontal_mode': update(id, entity.state, { swing_horizontal_mode: data.swing_horizontal_mode }); break
          case 'set_datetime': update(id, String(data.datetime ?? data.date)); break
          case 'trigger': if (domain !== 'automation') throw new Error('Unsupported trigger'); break
          default: throw new Error(`Unsupported mock service: ${domain}.${service}`)
        }
      }
    },
    async callWS<T>(message: WSMessage): Promise<T> { return structuredClone(handleWS(message)) as T },
    connection: {
      async subscribeMessage<T>(callback: (event: T) => void, message: WSMessage) {
        if (message.type !== 'weather/subscribe_forecast') throw new Error('Unsupported mock subscription')
        const forecast = Array.from({ length: 5 }, (_, i) => ({ datetime: new Date(Date.now() + i * 86400000).toISOString(), condition: ['sunny', 'partlycloudy', 'rainy', 'sunny', 'cloudy'][i], temperature: 16 + i, templow: 10 + i }))
        callback({ forecast } as T)
        return () => {}
      },
      async subscribeEvents<T>(callback: (event: T) => void, type: string) {
        let group = subscribers.get(type)
        if (!group) subscribers.set(type, group = new Set())
        const listener = (event: unknown) => callback(event as T)
        group.add(listener)
        return () => { group.delete(listener) }
      },
    },
  }
  return { get hass() { return hass }, update, reloadLayout: () => emit(LAYOUT_UPDATED) }
}
