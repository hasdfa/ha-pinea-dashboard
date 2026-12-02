import { callWS } from './client'
import type { Area, Device, EntityRegistryEntry, Registries } from './types'

interface DisplayEntry { ei: string; ai?: string; di?: string; ec?: number; hb?: boolean }
interface DisplayRegistry { entity_categories: Record<string, string>; entities: DisplayEntry[] }

export function normalizeDisplayRegistry(display: DisplayRegistry): EntityRegistryEntry[] {
  return display.entities.map(e => ({
    entity_id: e.ei,
    area_id: e.ai,
    device_id: e.di,
    entity_category: e.ec === undefined ? null : display.entity_categories[e.ec],
    hidden_by: e.hb ? 'user' : null,
  }))
}

let cached: Promise<Registries> | undefined
let loaded: Registries | undefined
export function getRegistries() { return loaded }
export function loadRegistries(): Promise<Registries> {
  cached ??= Promise.all([
    callWS<Area[]>({ type: 'config/area_registry/list' }),
    callWS<DisplayRegistry>({ type: 'config/entity_registry/list_for_display' })
      .then(normalizeDisplayRegistry)
      .catch(() => callWS<EntityRegistryEntry[]>({ type: 'config/entity_registry/list' })),
    callWS<Device[]>({ type: 'config/device_registry/list' }),
  ]).then(([areas, entities, devices]) => {
    loaded = { areas, entities, devices }
    return loaded
  }).catch((error: unknown) => {
    cached = undefined
    throw error
  })
  return cached
}
