import { useCallback, useMemo, useSyncExternalStore } from 'react'
import type { Hass, HassEntity, Unsubscribe } from './types'

export function createHassStore(schedule: (callback: FrameRequestCallback) => number = callback => requestAnimationFrame(callback)) {
  let hass: Hass | undefined
  let frame: number | undefined
  let ready = 'waiting'
  const listeners = new Map<string, Set<() => void>>()
  const readyListeners = new Set<() => void>()
  const dirty = new Set<string>()

  return {
    getHass() {
      if (!hass) throw new Error('Home Assistant is not connected')
      return hass
    },
    getEntity: (id: string) => hass?.states[id],
    getReady: () => ready,
    subscribeReady(listener: () => void): Unsubscribe {
      readyListeners.add(listener)
      return () => { readyListeners.delete(listener) }
    },
    subscribe(id: string, listener: () => void): Unsubscribe {
      let group = listeners.get(id)
      if (!group) listeners.set(id, group = new Set())
      group.add(listener)
      return () => {
        group.delete(listener)
        if (!group.size) listeners.delete(id)
      }
    },
    setHass(next: Hass) {
      const previous = hass
      hass = next
      for (const id of listeners.keys()) {
        if (previous?.states[id] !== next.states[id]) dirty.add(id)
      }
      const nextReady = `${next.user.id}:${next.user.is_admin}`
      if (ready !== nextReady) {
        ready = nextReady
        readyListeners.forEach(listener => listener())
      }
      if (dirty.size && frame === undefined) {
        frame = schedule(() => {
          frame = undefined
          const ids = [...dirty]
          dirty.clear()
          ids.forEach(id => listeners.get(id)?.forEach(listener => listener()))
        })
      }
    },
  }
}

export const hassStore = createHassStore()

export function useEntity(id: string) {
  return useSyncExternalStore(
    useCallback(listener => hassStore.subscribe(id, listener), [id]),
    useCallback(() => hassStore.getEntity(id), [id]),
  )
}

export function useHassReady() {
  return useSyncExternalStore(hassStore.subscribeReady, hassStore.getReady) !== 'waiting'
}

function createEntitySubscription(key: string) {
  const keys: string[] = JSON.parse(key)
  let snapshot: (HassEntity | undefined)[] = []
  return {
    subscribe(listener: () => void) {
      const stops = keys.map(id => hassStore.subscribe(id, listener))
      return () => stops.forEach(stop => stop())
    },
    getSnapshot() {
      const next = keys.map(id => hassStore.getEntity(id))
      if (next.length !== snapshot.length || next.some((entity, i) => entity !== snapshot[i])) snapshot = next
      return snapshot
    },
  }
}

export function useEntities(ids: string[]) {
  const key = JSON.stringify(ids)
  const subscription = useMemo(() => createEntitySubscription(key), [key])
  return useSyncExternalStore(subscription.subscribe, subscription.getSnapshot)
}
