export interface HassEntity {
  entity_id: string
  state: string
  attributes: Record<string, unknown> & { friendly_name?: string; icon?: string; unit_of_measurement?: string; device_class?: string }
  last_changed: string
  last_updated: string
}

export type States = Record<string, HassEntity>
export type WSMessage = { type: string } & Record<string, unknown>
export type Unsubscribe = () => void
export interface Hass {
  states: States
  user: { id: string; name: string; is_admin: boolean }
  config: { time_zone: string; unit_system: { temperature: string } }
  fetchWithAuth(path: string, init?: RequestInit): Promise<Response>
  callService(domain: string, service: string, data?: Record<string, unknown>, target?: Record<string, unknown>): Promise<unknown>
  callWS<T>(message: WSMessage): Promise<T>
  connection: {
    subscribeEvents<T>(callback: (event: T) => void, eventType: string): Promise<Unsubscribe>
    subscribeMessage<T>(callback: (message: T) => void, message: WSMessage): Promise<Unsubscribe>
  }
}

export interface Area { area_id: string; name: string; icon?: string | null }
export interface EntityRegistryEntry {
  entity_id: string
  area_id?: string | null
  device_id?: string | null
  entity_category?: string | null
  hidden_by?: string | null
  disabled_by?: string | null
}
export interface Device { id: string; area_id?: string | null }
export interface Registries { areas: Area[]; entities: EntityRegistryEntry[]; devices: Device[] }
